import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { desc, eq, sql } from 'drizzle-orm';
import { db } from './src/db/index.ts';
import {
  aiMessages,
  articles,
  auditLogs,
  countries,
  dreamSymbols,
  subscriptionPlans,
  userReadings,
  users,
} from './src/db/schema.ts';
import {
  deleteUserReading,
  ensureCatalogSeeded,
  getOrCreateUser,
  getUserReadings,
  logAudit,
  recordAiExchange,
  saveUserReading,
  updateUserReading,
} from './src/db/queries.ts';
import { optionalAuth, requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import { FALGIR_SYSTEM_INSTRUCTION_FA, getGeminiClient } from './src/lib/gemini.ts';
import { DREAM_CATEGORIES } from './src/data/dreams.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DREAM_CATEGORY_FA = new Map(DREAM_CATEGORIES.map((c) => [c.id, c.labelFa]));

// Lightweight in-memory rate limiter for AI routes (20 requests / 10 minutes per IP)
const aiRateBuckets = new Map<string, { count: number; resetAt: number }>();
const AI_RATE_LIMIT = 20;
const AI_RATE_WINDOW_MS = 10 * 60 * 1000;

function checkAiRateLimit(req: Request, res: Response): boolean {
  const now = Date.now();
  if (aiRateBuckets.size > 500) {
    for (const [key, bucket] of aiRateBuckets.entries()) {
      if (bucket.resetAt <= now) aiRateBuckets.delete(key);
    }
  }
  const forwarded = req.headers['x-forwarded-for'];
  const ip =
    (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '') ||
    req.socket.remoteAddress ||
    'unknown';
  const bucket = aiRateBuckets.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    aiRateBuckets.set(ip, { count: 1, resetAt: now + AI_RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= AI_RATE_LIMIT) {
    res.status(429).json({
      error: 'تعداد درخواست‌های هوش مصنوعی در بازه کوتاه زیاد است. لطفاً چند دقیقه بعد دوباره تلاش کنید.',
    });
    return false;
  }
  bucket.count += 1;
  return true;
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});
app.use(express.json({ limit: '8mb' }));

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'falgir-api' });
});

// Auth profile sync
app.get('/api/auth/me', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const uid = req.user!.uid;
    const email = req.user!.email ?? '';
    const name = typeof req.user!.name === 'string' ? req.user!.name : '';
    const user = await getOrCreateUser(uid, email, name);
    res.json({ user });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'خطا در بررسی حساب کاربری',
    });
  }
});

// Readings sync (Authenticated PostgreSQL storage)
const readingBodySchema = z.object({
  contentKey: z.string().min(1).max(200),
  type: z.enum([
    'hafez',
    'rumi',
    'coffee',
    'tarot',
    'dream',
    'astrology',
    'numerology',
    'palm',
    'istikhara',
    'quiz',
  ]),
  title: z.string().min(1).max(250),
  excerpt: z.string().max(1000).optional(),
  interpretation: z.string().min(1).max(4000),
  guidance: z.string().max(1500).optional(),
  intention: z.string().max(500).optional(),
  category: z.string().max(50).optional(),
  omen: z.string().max(100).optional(),
  rulingGroup: z.enum(['good', 'moderate', 'bad']).nullable().optional(),
  reference: z.string().max(150).optional(),
  payload: z.record(z.string(), z.unknown()).optional(),
});

app.get('/api/readings', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    await getOrCreateUser(req.user!.uid, req.user!.email ?? '');
    const rows = await getUserReadings(req.user!.uid);
    res.json({ readings: rows });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'خطا در خواندن تاریخچه',
    });
  }
});

app.post('/api/readings', requireAuth, async (req: AuthRequest, res: Response) => {
  const parsed = readingBodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'اطلاعات ارسالی نامعتبر است.' });
    return;
  }
  try {
    const saved = await saveUserReading(
      req.user!.uid,
      req.user!.email ?? '',
      parsed.data,
    );
    res.status(saved ? 201 : 200).json({ reading: saved, duplicate: !saved });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'خطا در ذخیره نتیجه',
    });
  }
});

const patchReadingSchema = z.object({
  favorite: z.boolean().optional(),
  note: z.string().max(1000).optional(),
});

app.patch('/api/readings/:id', requireAuth, async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'شناسه نامعتبر است.' });
    return;
  }
  const parsed = patchReadingSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'مقادیر ویرایش نامعتبر است.' });
    return;
  }
  try {
    const updated = await updateUserReading(req.user!.uid, id, parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'موردی یافت نشد.' });
      return;
    }
    res.json({ reading: updated });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'خطا در ویرایش',
    });
  }
});

app.delete('/api/readings/:id', requireAuth, async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'شناسه نامعتبر است.' });
    return;
  }
  try {
    const ok = await deleteUserReading(req.user!.uid, id);
    res.json({ deleted: ok });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'خطا در حذف',
    });
  }
});

// Public Encyclopedia, Countries, Dreams & Plans backed by PostgreSQL
app.get('/api/articles', async (_req: Request, res: Response) => {
  try {
    await ensureCatalogSeeded();
    const rows = await db
      .select()
      .from(articles)
      .where(eq(articles.status, 'published'))
      .orderBy(desc(articles.updatedAt));
    res.json({ articles: rows });
  } catch (error) {
    console.error('Articles fetch error:', error);
    res.status(500).json({ error: 'خطا در دریافت مقالات دانشنامه' });
  }
});

app.get('/api/countries', async (_req: Request, res: Response) => {
  try {
    await ensureCatalogSeeded();
    const rows = await db.select().from(countries);
    res.json({
      countries: rows.map((row) => ({
        slug: row.slug,
        nameFa: row.nameFa,
        nameEn: row.nameEn,
        regionFa: row.regionFa,
        regionEn: row.regionEn,
        summaryFa: row.summaryFa,
        famousBeliefs: row.famousBeliefsFa ?? [],
        traditions: row.traditionsFa ?? [],
        luckySymbols: row.luckySymbolsFa ?? [],
        unluckyBeliefs: row.unluckyBeliefsFa ?? [],
        legendFa: row.legendFa,
        sources: row.sources,
      })),
    });
  } catch (error) {
    console.error('Countries fetch error:', error);
    res.status(500).json({ error: 'خطا در دریافت فهرست کشورها' });
  }
});

app.get('/api/dream-symbols', async (_req: Request, res: Response) => {
  try {
    await ensureCatalogSeeded();
    const rows = await db.select().from(dreamSymbols);
    res.json({
      symbols: rows.map((row) => ({
        slug: row.slug,
        category: row.category,
        categoryFa: DREAM_CATEGORY_FA.get(row.category) ?? row.category,
        nameFa: row.nameFa,
        nameEn: row.nameEn,
        keywords: row.keywords
          ? row.keywords
              .split(',')
              .map((k) => k.trim())
              .filter(Boolean)
          : [row.nameFa, row.nameEn.toLowerCase()],
        shortMeaningFa: row.shortMeaningFa,
        traditionalFa: row.traditionalFa,
        psychologicalFa: row.psychologicalPerspectiveFa,
        culturalComparisonFa: row.culturalComparisonFa,
      })),
    });
  } catch (error) {
    console.error('Dream symbols fetch error:', error);
    res.status(500).json({ error: 'خطا در دریافت نمادهای خواب' });
  }
});

app.get('/api/plans', async (_req: Request, res: Response) => {
  try {
    await ensureCatalogSeeded();
    const rows = await db.select().from(subscriptionPlans);
    res.json({ plans: rows });
  } catch (error) {
    console.error('Plans fetch error:', error);
    res.status(500).json({ error: 'خطا در دریافت پلن‌ها' });
  }
});

// FALGIR AI Chat via server-side @google/genai Interactions API
const aiChatSchema = z.object({
  message: z.string().min(2).max(1500),
  sessionKey: z.string().min(3).max(100).default('default'),
  lang: z.enum(['fa', 'en']).default('fa'),
});

app.post('/api/ai/chat', optionalAuth, async (req: AuthRequest, res: Response) => {
  if (!checkAiRateLimit(req, res)) return;
  const parsed = aiChatSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'لطفاً پرسش کوتاه و روشنی وارد کنید.' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'سرویس هوش مصنوعی در این محیط پیکربندی نشده است (کلید GEMINI_API_KEY موجود نیست).',
    });
    return;
  }

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: parsed.data.message,
      system_instruction: FALGIR_SYSTEM_INSTRUCTION_FA,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const reply =
      interaction.output_text?.trim() ||
      'پاسخی از سرویس هوشمند دریافت نشد. لطفاً دوباره تلاش کنید.';

    let userId: number | null = null;
    if (req.user) {
      const user = await getOrCreateUser(req.user.uid, req.user.email ?? '');
      userId = user.id;
    }
    await recordAiExchange(userId, parsed.data.sessionKey, parsed.data.message, reply);

    res.json({ reply });
  } catch (error) {
    console.error('Gemini chat error:', error);
    res.status(502).json({
      error: 'در ارتباط با سرویس FALGIR AI خطایی رخ داد. لطفاً کمی بعد دوباره امتحان کنید.',
    });
  }
});

// Experimental Coffee Cup Image Analysis via server-side @google/genai
const coffeeVisionSchema = z.object({
  imageBase64: z.string().min(100).max(6_500_000),
  mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
});

const coffeeVisionResultSchema = z.object({
  isCoffeeCup: z.boolean(),
  confidence: z.number().int().min(0).max(100),
  detectedSymbols: z.array(z.string().max(100)).max(5),
  note: z.string().max(1500),
});

app.post('/api/ai/coffee-vision', optionalAuth, async (req: AuthRequest, res: Response) => {
  if (!checkAiRateLimit(req, res)) return;
  const parsed = coffeeVisionSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'فرمت یا اندازه تصویر معتبر نیست.' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'تحلیل تصویری هوش مصنوعی نیازمند کلید GEMINI_API_KEY در تنظیمات سرور است.',
    });
    return;
  }

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: [
        {
          type: 'image',
          mime_type: parsed.data.mimeType,
          data: parsed.data.imageBase64,
        },
        {
          type: 'text',
          text: 'این تصویر را به عنوان یک فنجان قهوه برای سرگرمی بررسی کن. اگر فنجان قهوه نیست صادقانه بگو. در صورت وجود تفاله، حداکثر ۳ شکل احتمالی که کاربر می‌تواند با نمادهای سنتی فال قهوه تطبیق دهد نام ببر، میزان اطمینان بصری را با عدد تقریبی ۰ تا ۱۰۰ اعلام کن و یادآوری کن که این تحلیل آزمایشی و سرگرمی است.',
        },
      ],
      system_instruction: FALGIR_SYSTEM_INSTRUCTION_FA,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            isCoffeeCup: { type: 'boolean' },
            confidence: { type: 'integer' },
            detectedSymbols: { type: 'array', items: { type: 'string' } },
            note: { type: 'string' },
          },
          required: ['isCoffeeCup', 'confidence', 'detectedSymbols', 'note'],
        },
      },
      store: false,
    });

    const raw = interaction.output_text?.trim() || '{}';
    const parsedJson = coffeeVisionResultSchema.safeParse(JSON.parse(raw));
    if (!parsedJson.success) {
      res.status(502).json({
        error: 'پاسخ تحلیل تصویری ساختار معتبری نداشت. لطفاً نمادها را به‌صورت دستی انتخاب کنید.',
      });
      return;
    }
    res.json({ analysis: parsedJson.data, experimental: true });
  } catch (error) {
    console.error('Coffee vision error:', error);
    res.status(502).json({
      error: 'تحلیل تصویری در دسترس نبود. لطفاً نمادها را به‌صورت دستی انتخاب کنید.',
    });
  }
});

// Admin RBAC helper & endpoints
app.get('/api/admin/overview', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await getOrCreateUser(req.user!.uid, req.user!.email ?? '');
    if (user.role !== 'admin' && user.role !== 'editor') {
      res.status(403).json({
        error: 'دسترسی به پنل مدیریت تنها برای مدیران و ویراستاران مجاز است.',
        currentRole: user.role,
      });
      return;
    }

    await ensureCatalogSeeded();
    const [usersCount] = await db.select({ count: sql<number>`count(*)` }).from(users);
    const [readingsCount] = await db.select({ count: sql<number>`count(*)` }).from(userReadings);
    const [articlesCount] = await db.select({ count: sql<number>`count(*)` }).from(articles);
    const [aiCount] = await db.select({ count: sql<number>`count(*)` }).from(aiMessages);
    const recentLogs = await db
      .select()
      .from(auditLogs)
      .orderBy(desc(auditLogs.createdAt))
      .limit(12);
    const allArticles = await db
      .select({
        id: articles.id,
        slug: articles.slug,
        category: articles.category,
        titleFa: articles.titleFa,
        status: articles.status,
        authorName: articles.authorName,
        updatedAt: articles.updatedAt,
      })
      .from(articles)
      .orderBy(desc(articles.updatedAt));

    res.json({
      role: user.role,
      stats: {
        users: Number(usersCount?.count ?? 0),
        readings: Number(readingsCount?.count ?? 0),
        articles: Number(articlesCount?.count ?? 0),
        aiMessages: Number(aiCount?.count ?? 0),
      },
      articles: allArticles,
      auditLogs: recentLogs,
    });
  } catch (error) {
    console.error('Admin overview failed:', error);
    res.status(500).json({ error: 'خطا در بارگذاری داشبورد مدیریت' });
  }
});

const createArticleSchema = z.object({
  slug: z.string().min(3).max(120).regex(/^[a-z0-9-]+$/),
  category: z.string().min(2).max(40),
  titleFa: z.string().min(4).max(200),
  titleEn: z.string().min(4).max(200),
  summaryFa: z.string().min(10).max(500),
  summaryEn: z.string().min(10).max(500),
  contentFa: z.string().min(20).max(8000),
  contentEn: z.string().min(10).max(8000).optional(),
  sources: z.string().max(400).optional(),
});

app.post('/api/admin/articles', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await getOrCreateUser(req.user!.uid, req.user!.email ?? '');
    if (user.role !== 'admin' && user.role !== 'editor') {
      res.status(403).json({ error: 'مجوز ایجاد مقاله ندارید.' });
      return;
    }

    const parsed = createArticleSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'مقادیر مقاله نامعتبر است.' });
      return;
    }

    const [created] = await db
      .insert(articles)
      .values({
        slug: parsed.data.slug,
        category: parsed.data.category,
        titleFa: parsed.data.titleFa,
        titleEn: parsed.data.titleEn,
        summaryFa: parsed.data.summaryFa,
        summaryEn: parsed.data.summaryEn,
        contentFa: parsed.data.contentFa,
        contentEn: parsed.data.contentEn ?? parsed.data.summaryEn,
        sources: parsed.data.sources ?? '',
        authorName: user.displayName || user.email,
        status: 'published',
      })
      .returning();

    await logAudit(user.email, 'CREATE_ARTICLE', 'articles', String(created.id), {
      slug: created.slug,
    });
    res.status(201).json({ article: created });
  } catch (error) {
    console.error('Admin article create error:', error);
    res.status(500).json({ error: 'خطا در ثبت مقاله جدید (ممکن است slug تکراری باشد).' });
  }
});

// Dynamic SEO files
app.get('/robots.txt', (_req: Request, res: Response) => {
  res.type('text/plain');
  res.send(
    `User-agent: *\nAllow: /\nDisallow: /api/admin/\nSitemap: /sitemap.xml\n`,
  );
});

app.get('/sitemap.xml', (_req: Request, res: Response) => {
  const routes = [
    '',
    '#/tarot',
    '#/coffee',
    '#/hafez',
    '#/rumi',
    '#/dreams',
    '#/astrology',
    '#/encyclopedia',
    '#/countries',
    '#/istikhara',
    '#/ai',
    '#/plans',
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>/${r}</loc><changefreq>weekly</changefreq></url>`)
    .join('\n')}\n</urlset>`;
  res.type('application/xml').send(xml);
});

// Static assets / Vite dev middleware
const isProd = process.env['NODE_ENV'] === 'production';

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get(/.*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(3000, '0.0.0.0', () => {
    console.log('FALGIR server running on http://0.0.0.0:3000');
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
