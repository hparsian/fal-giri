import { and, desc, eq } from 'drizzle-orm';
import { db } from './index.ts';
import {
  aiConversations,
  aiMessages,
  articles,
  auditLogs,
  countries,
  dreamSymbols,
  subscriptionPlans,
  userReadings,
  users,
} from './schema.ts';
import { ENCYCLOPEDIA_ARTICLES } from '../data/encyclopedia.ts';
import { WORLD_COUNTRIES } from '../data/countries.ts';
import { DREAM_SYMBOLS } from '../data/dreams.ts';

function isAdminEmail(email: string): boolean {
  const configured = (process.env['ADMIN_EMAILS'] ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return configured.includes(email.toLowerCase());
}

export async function getOrCreateUser(uid: string, email: string, displayName = '') {
  try {
    const admin = isAdminEmail(email);
    const trimmedName = displayName.trim();
    const updateSet: Partial<typeof users.$inferInsert> = {
      email,
      updatedAt: new Date(),
    };
    if (trimmedName) {
      updateSet.displayName = trimmedName;
    }
    if (admin) {
      updateSet.role = 'admin';
    }
    const result = await db
      .insert(users)
      .values({ uid, email, displayName: trimmedName, role: admin ? 'admin' : 'user' })
      .onConflictDoUpdate({
        target: users.uid,
        set: updateSet,
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('خطا در همگام‌سازی حساب کاربری.', { cause: error });
  }
}

export async function getUserReadings(uid: string) {
  try {
    return await db
      .select({
        id: userReadings.id,
        contentKey: userReadings.contentKey,
        type: userReadings.type,
        title: userReadings.title,
        excerpt: userReadings.excerpt,
        interpretation: userReadings.interpretation,
        guidance: userReadings.guidance,
        intention: userReadings.intention,
        category: userReadings.category,
        note: userReadings.note,
        omen: userReadings.omen,
        rulingGroup: userReadings.rulingGroup,
        reference: userReadings.reference,
        favorite: userReadings.favorite,
        payload: userReadings.payload,
        createdAt: userReadings.createdAt,
      })
      .from(userReadings)
      .innerJoin(users, eq(userReadings.userId, users.id))
      .where(eq(users.uid, uid))
      .orderBy(desc(userReadings.createdAt));
  } catch (error) {
    console.error('Failed to fetch user readings:', error);
    throw new Error('خطا در دریافت تاریخچه از پایگاه داده.', { cause: error });
  }
}

export async function saveUserReading(
  uid: string,
  email: string,
  data: {
    contentKey: string;
    type: string;
    title: string;
    excerpt?: string;
    interpretation: string;
    guidance?: string;
    intention?: string;
    category?: string;
    omen?: string;
    rulingGroup?: string | null;
    reference?: string;
    payload?: Record<string, unknown>;
  },
) {
  try {
    const user = await getOrCreateUser(uid, email);
    const result = await db
      .insert(userReadings)
      .values({
        userId: user.id,
        contentKey: data.contentKey,
        type: data.type,
        title: data.title,
        excerpt: data.excerpt ?? '',
        interpretation: data.interpretation,
        guidance: data.guidance ?? '',
        intention: data.intention ?? '',
        category: data.category ?? 'general',
        omen: data.omen ?? '',
        rulingGroup: data.rulingGroup ?? null,
        reference: data.reference ?? '',
        payload: data.payload ?? {},
      })
      .onConflictDoNothing({
        target: [userReadings.userId, userReadings.contentKey],
      })
      .returning();
    return result[0] ?? null;
  } catch (error) {
    console.error('Failed to save reading:', error);
    throw new Error('خطا در ذخیره نتیجه در پایگاه داده.', { cause: error });
  }
}

export async function updateUserReading(
  uid: string,
  readingId: number,
  updates: { favorite?: boolean; note?: string },
) {
  try {
    const [user] = await db.select().from(users).where(eq(users.uid, uid));
    if (!user) return null;

    const patch: Partial<typeof userReadings.$inferInsert> = {};
    if (typeof updates.favorite === 'boolean') patch.favorite = updates.favorite;
    if (typeof updates.note === 'string') patch.note = updates.note;

    const result = await db
      .update(userReadings)
      .set(patch)
      .where(and(eq(userReadings.id, readingId), eq(userReadings.userId, user.id)))
      .returning();
    return result[0] ?? null;
  } catch (error) {
    console.error('Failed to update reading:', error);
    throw new Error('خطا در به‌روزرسانی مورد ذخیره‌شده.', { cause: error });
  }
}

export async function deleteUserReading(uid: string, readingId: number) {
  try {
    const [user] = await db.select().from(users).where(eq(users.uid, uid));
    if (!user) return false;

    const deleted = await db
      .delete(userReadings)
      .where(and(eq(userReadings.id, readingId), eq(userReadings.userId, user.id)))
      .returning({ id: userReadings.id });
    return deleted.length > 0;
  } catch (error) {
    console.error('Failed to delete reading:', error);
    throw new Error('خطا در حذف مورد از پایگاه داده.', { cause: error });
  }
}

let catalogSeedPromise: Promise<void> | null = null;

export async function ensureCatalogSeeded() {
  if (!catalogSeedPromise) {
    catalogSeedPromise = runCatalogSeed().catch((err) => {
      catalogSeedPromise = null;
      throw err;
    });
  }
  return catalogSeedPromise;
}

async function runCatalogSeed() {
  try {
    await db
      .insert(articles)
      .values(
        ENCYCLOPEDIA_ARTICLES.map((a) => ({
          slug: a.slug,
          category: a.category,
          lang: 'fa',
          titleFa: a.titleFa,
          titleEn: a.titleEn,
          summaryFa: a.summaryFa,
          summaryEn: a.summaryEn,
          contentFa: a.contentFa,
          contentEn: a.contentEn,
          culturalNoteFa: a.culturalNoteFa,
          sources: a.sources,
          authorName: a.authorName,
          status: 'published',
        })),
      )
      .onConflictDoNothing();

    await db
      .insert(countries)
      .values(
        WORLD_COUNTRIES.map((c) => ({
          slug: c.slug,
          nameFa: c.nameFa,
          nameEn: c.nameEn,
          regionFa: c.regionFa,
          regionEn: c.regionFa,
          summaryFa: c.summaryFa,
          famousBeliefsFa: c.famousBeliefs,
          traditionsFa: c.traditions,
          luckySymbolsFa: c.luckySymbols,
          unluckyBeliefsFa: c.unluckyBeliefs,
          legendFa: c.legendFa,
          sources: c.sources,
        })),
      )
      .onConflictDoNothing();

    await db
      .insert(dreamSymbols)
      .values(
        DREAM_SYMBOLS.map((d) => ({
          slug: d.slug,
          category: d.category,
          nameFa: d.nameFa,
          nameEn: d.nameEn,
          keywords: d.keywords.join(','),
          shortMeaningFa: d.shortMeaningFa,
          traditionalFa: d.traditionalFa,
          psychologicalPerspectiveFa: d.psychologicalFa,
          culturalComparisonFa: d.culturalComparisonFa,
        })),
      )
      .onConflictDoNothing();

    const freeFeaturesFa = [
      'فال حافظ (۳۶ غزل)، مولانا، قهوه و تاروت کامل ۷۸ کارتی',
      'دانشنامه ۲۴ مقاله‌ای و اطلس ۲۰ کشور جهان',
      '۶۴ نماد تعبیر خواب سنتی، روان‌شناختی و فرهنگی',
      '۳۱ آیه استخاره با صوت، تسبیح دستی و همگام‌سازی ابری',
    ];
    const freeFeaturesEn = [
      'Hafez (36 ghazals), Rumi, Coffee & full 78-card Tarot',
      '24-article encyclopedia & 20-country folklore archive',
      '64 traditional, psychological & cultural dream symbols',
      '31 Istikhara verses with audio & cloud sync',
    ];

    await db
      .insert(subscriptionPlans)
      .values([
        {
          code: 'free',
          nameFa: 'پایه (رایگان)',
          nameEn: 'Free',
          priceLabelFa: 'رایگان — بدون ثبت‌نام اجباری',
          priceLabelEn: 'Free — No sign-up required',
          featuresFa: freeFeaturesFa,
          featuresEn: freeFeaturesEn,
        },
        {
          code: 'premium',
          nameFa: 'پریمیوم (در حال آماده‌سازی)',
          nameEn: 'Premium (Coming Soon)',
          priceLabelFa: 'درگاه پرداخت هنوز متصل نشده',
          priceLabelEn: 'Payment gateway not yet connected',
          featuresFa: [
            'همگام‌سازی کامل تاریخچه میان دستگاه‌ها',
            'گزارش‌های تحلیلی گسترده‌تر FALGIR AI',
            'آرشیو کامل خواب‌ها و یادداشت‌های شخصی',
            'تجربه بدون تبلیغات',
          ],
          featuresEn: [
            'Cross-device reading sync',
            'Expanded FALGIR AI cultural guides',
            'Unlimited dream journal & notes',
            'Ad-free experience',
          ],
        },
        {
          code: 'pro',
          nameFa: 'حرفه‌ای (در حال آماده‌سازی)',
          nameEn: 'Pro (Coming Soon)',
          priceLabelFa: 'درگاه پرداخت هنوز متصل نشده',
          priceLabelEn: 'Payment gateway not yet connected',
          featuresFa: [
            'دسترسی ویژه به کتابچه و دوره‌های تاریخ نمادها',
            'سقف بالاتر تحلیل تصویری آزمایشی فنجان قهوه',
            'خروجی‌های چاپی و کارت‌های اختصاصی',
            'پشتیبانی اولویت‌دار',
          ],
          featuresEn: [
            'Access to curated symbol history guides',
            'Higher AI coffee-cup image analysis quota',
            'Print-ready share cards',
            'Priority support',
          ],
        },
      ])
      .onConflictDoNothing();

    await db
      .update(subscriptionPlans)
      .set({ featuresFa: freeFeaturesFa, featuresEn: freeFeaturesEn })
      .where(eq(subscriptionPlans.code, 'free'));
  } catch (error) {
    console.error('Seed failed:', error);
    throw new Error('خطا در مقداردهی اولیه دانشنامه.', { cause: error });
  }
}

export async function recordAiExchange(
  userId: number | null,
  sessionKey: string,
  userPrompt: string,
  assistantReply: string,
) {
  try {
    const scopedKey = userId === null ? `guest:${sessionKey}` : `user:${userId}:${sessionKey}`;
    const [existing] = await db
      .select()
      .from(aiConversations)
      .where(eq(aiConversations.sessionKey, scopedKey))
      .limit(1);

    let conv = existing;
    if (!conv) {
      const inserted = await db
        .insert(aiConversations)
        .values({
          userId,
          sessionKey: scopedKey,
          title: userPrompt.slice(0, 60),
        })
        .returning();
      conv = inserted[0];
    }

    await db.insert(aiMessages).values([
      { conversationId: conv.id, role: 'user', content: userPrompt },
      { conversationId: conv.id, role: 'assistant', content: assistantReply },
    ]);
  } catch (error) {
    console.error('Failed to persist AI exchange:', error);
  }
}

export async function logAudit(
  actorEmail: string,
  action: string,
  entity: string,
  entityId = '',
  metadata: Record<string, unknown> = {},
) {
  try {
    await db.insert(auditLogs).values({
      actorEmail,
      action,
      entity,
      entityId,
      metadata,
    });
  } catch (error) {
    console.error('Failed to write audit log:', error);
  }
}
