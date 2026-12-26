import { useEffect, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import { Lock, PlusCircle, RefreshCw, Shield } from 'lucide-react';
import { authFetch } from '../lib/firebase';
import { ENCYCLOPEDIA_CATEGORIES } from '../data/encyclopedia';
import { CelestialCanvas } from './CelestialCanvas';
import type { Lang } from '../types';

interface AdminViewProps {
  lang: Lang;
  user: User | null;
  onSignIn: () => void;
}

interface AdminOverviewData {
  role: string;
  stats: {
    users: number;
    readings: number;
    articles: number;
    aiMessages: number;
  };
  articles: Array<{
    id: number;
    slug: string;
    category: string;
    titleFa: string;
    status: string;
    authorName: string;
    updatedAt: string;
  }>;
  auditLogs: Array<{
    id: number;
    actorEmail: string;
    action: string;
    entity: string;
    entityId: string;
    createdAt: string;
  }>;
}

export function AdminView({ lang, user, onSignIn }: AdminViewProps) {
  const isFa = lang === 'fa';
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('evil-eye');
  const [titleFa, setTitleFa] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [summaryFa, setSummaryFa] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [contentFa, setContentFa] = useState('');
  const [sources, setSources] = useState('');
  const [publishNotice, setPublishNotice] = useState<string | null>(null);
  const [publishIsError, setPublishIsError] = useState(false);

  const loadOverview = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const res = await authFetch('/api/admin/overview');
      const json = (await res.json()) as AdminOverviewData & { error?: string };
      if (!res.ok) {
        setData(null);
        setError(json.error || (isFa ? 'دسترسی به داشبورد مدیریت مجاز نیست.' : 'Forbidden'));
        return;
      }
      setData(json);
    } catch {
      setError(isFa ? 'خطا در ارتباط با سرور مدیریت.' : 'Could not reach the admin API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadOverview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  const handlePublish = async (e: FormEvent) => {
    e.preventDefault();
    setPublishNotice(null);
    setPublishIsError(false);
    try {
      const res = await authFetch('/api/admin/articles', {
        method: 'POST',
        body: JSON.stringify({
          slug: slug.trim().toLowerCase(),
          category,
          titleFa: titleFa.trim(),
          titleEn: titleEn.trim(),
          summaryFa: summaryFa.trim(),
          summaryEn: summaryEn.trim(),
          contentFa: contentFa.trim(),
          sources: sources.trim(),
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setPublishIsError(true);
        setPublishNotice(json.error || (isFa ? 'ثبت مقاله ناموفق بود.' : 'Publish failed.'));
        return;
      }
      setPublishIsError(false);
      setPublishNotice(isFa ? 'مقاله با موفقیت در پایگاه داده منتشر شد.' : 'Article published.');
      setSlug('');
      setTitleFa('');
      setTitleEn('');
      setSummaryFa('');
      setSummaryEn('');
      setContentFa('');
      setSources('');
      await loadOverview();
    } catch {
      setPublishIsError(true);
      setPublishNotice(isFa ? 'خطای شبکه هنگام ثبت مقاله.' : 'Network error.');
    }
  };

  if (!user) {
    return (
      <section className="relative min-h-[78vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
        <CelestialCanvas density={40} />
        <div className="relative mx-auto max-w-[680px] px-6 py-24 text-center">
          <Lock className="mx-auto h-10 w-10 text-[#D6B36A]" />
          <h1 className="mt-4 font-poetry text-4xl font-bold text-[#F5EFE4]">
            {isFa ? 'پنل مدیریت فالگیر' : 'FALGIR Admin Console'}
          </h1>
          <p className="mt-3 text-sm leading-8 text-[#9BA5B8]">
            {isFa
              ? 'محافظت‌شده با Firebase Auth و کنترل نقش سرور (RBAC). برای بررسی دسترسی با Google وارد شوید.'
              : 'Protected by server-side RBAC. Sign in with Google to continue.'}
          </p>
          <button
            type="button"
            onClick={onSignIn}
            className="mt-7 min-h-[46px] bg-gradient-to-l from-[#D6B36A] to-[#F0DCA7] px-8 text-sm font-bold text-[#080D1A]"
          >
            {isFa ? 'ورود با Google' : 'Sign in with Google'}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={35} />
      <div className="relative mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D6B36A]/25 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#D6B36A]">
              <Shield className="h-4 w-4" />
              <span>{isFa ? 'داشبورد واقعی متصل به PostgreSQL' : 'PostgreSQL Admin Console'}</span>
            </div>
            <h1 className="mt-2 font-poetry text-4xl font-bold text-[#F5EFE4]">
              {isFa ? 'مدیریت محتوا و کاربران' : 'Content & Operations'}
            </h1>
            <p className="mt-1 text-xs text-[#9BA5B8]">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={() => void loadOverview()}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#D6B36A]/40 bg-[#0D1526] px-4 text-xs font-medium text-[#F0DCA7]"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            {isFa ? 'بروزرسانی' : 'Refresh'}
          </button>
        </div>

        {error ? (
          <div className="mt-8 border border-[#F59E0B]/40 bg-[#451A03]/45 p-6 text-sm leading-8 text-[#FDE68A]">
            <p className="font-semibold">{error}</p>
            <p className="mt-2 text-xs">
              {isFa
                ? 'برای اعطای نقش مدیر، ایمیل خود را در متغیر ADMIN_EMAILS سرور تنظیم کنید و دوباره وارد شوید.'
                : 'Add your email to server ADMIN_EMAILS to grant admin access.'}
            </p>
          </div>
        ) : null}

        {data ? (
          <div className="mt-8 space-y-10">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: isFa ? 'کاربران ثبت‌شده' : 'Users', val: data.stats.users },
                { label: isFa ? 'موارد ذخیره‌شده' : 'Saved Readings', val: data.stats.readings },
                { label: isFa ? 'مقالات دانشنامه' : 'Articles', val: data.stats.articles },
                { label: isFa ? 'پیام‌های AI' : 'AI Messages', val: data.stats.aiMessages },
              ].map((stat) => (
                <div key={stat.label} className="obsidian-panel p-6">
                  <p className="text-xs text-[#D6B36A]">{stat.label}</p>
                  <p className="mt-2 text-3xl font-bold text-[#F5EFE4]">
                    {stat.val.toLocaleString(isFa ? 'fa-IR' : 'en-US')}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <form onSubmit={handlePublish} className="obsidian-panel space-y-4 p-6 lg:col-span-6">
                <div className="flex items-center gap-2 text-[#F0DCA7]">
                  <PlusCircle className="h-4 w-4" />
                  <h2 className="text-base font-bold">
                    {isFa ? 'انتشار مقاله جدید در دانشنامه' : 'Publish Encyclopedia Article'}
                  </h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="slug-example"
                    className="min-h-[42px] border border-[#D6B36A]/25 bg-[#080D1A] px-3 text-xs text-[#F5EFE4]"
                  />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="min-h-[42px] border border-[#D6B36A]/25 bg-[#080D1A] px-3 text-xs text-[#F5EFE4]"
                  >
                    {ENCYCLOPEDIA_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {isFa ? c.labelFa : c.labelEn}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  required
                  value={titleFa}
                  onChange={(e) => setTitleFa(e.target.value)}
                  placeholder={isFa ? 'عنوان فارسی مقاله' : 'Persian title'}
                  className="min-h-[42px] w-full border border-[#D6B36A]/25 bg-[#080D1A] px-3 text-xs text-[#F5EFE4]"
                />
                <input
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="English title"
                  className="min-h-[42px] w-full border border-[#D6B36A]/25 bg-[#080D1A] px-3 text-xs text-[#F5EFE4]"
                />
                <textarea
                  required
                  rows={2}
                  value={summaryFa}
                  onChange={(e) => setSummaryFa(e.target.value)}
                  placeholder={isFa ? 'چکیده فارسی (حداقل ۱۰ کاراکتر)' : 'Persian summary'}
                  className="w-full border border-[#D6B36A]/25 bg-[#080D1A] px-3 py-2 text-xs text-[#F5EFE4]"
                />
                <textarea
                  required
                  rows={2}
                  value={summaryEn}
                  onChange={(e) => setSummaryEn(e.target.value)}
                  placeholder="English summary"
                  className="w-full border border-[#D6B36A]/25 bg-[#080D1A] px-3 py-2 text-xs text-[#F5EFE4]"
                />
                <textarea
                  required
                  rows={4}
                  value={contentFa}
                  onChange={(e) => setContentFa(e.target.value)}
                  placeholder={isFa ? 'متن کامل فارسی...' : 'Full Persian article...'}
                  className="w-full border border-[#D6B36A]/25 bg-[#080D1A] px-3 py-2 text-xs text-[#F5EFE4]"
                />
                <input
                  value={sources}
                  onChange={(e) => setSources(e.target.value)}
                  placeholder={isFa ? 'منابع (اختیاری)' : 'Sources'}
                  className="min-h-[42px] w-full border border-[#D6B36A]/25 bg-[#080D1A] px-3 text-xs text-[#F5EFE4]"
                />
                <button
                  type="submit"
                  className="min-h-[44px] w-full bg-[#D6B36A] text-xs font-bold text-[#080D1A] hover:bg-[#F0DCA7]"
                >
                  {isFa ? 'ثبت و انتشار در PostgreSQL' : 'Publish to PostgreSQL'}
                </button>
                {publishNotice ? (
                  <p className={`text-xs ${publishIsError ? 'text-[#FDE68A]' : 'text-[#6EE7B7]'}`}>
                    {publishNotice}
                  </p>
                ) : null}
              </form>

              <div className="space-y-6 lg:col-span-6">
                <div className="obsidian-panel p-6">
                  <h2 className="text-base font-bold text-[#F0DCA7]">
                    {isFa ? 'مقالات موجود' : 'Published Articles'}
                  </h2>
                  <div className="mt-4 max-h-60 divide-y divide-[#D6B36A]/15 overflow-y-auto text-xs">
                    {data.articles.map((art) => (
                      <div key={art.id} className="flex items-center justify-between gap-2 py-2.5">
                        <span className="font-medium text-[#F5EFE4]">{art.titleFa}</span>
                        <span className="shrink-0 text-[#9BA5B8]">{art.category}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="obsidian-panel p-6">
                  <h2 className="text-base font-bold text-[#F0DCA7]">
                    {isFa ? 'گزارش رویدادها (Audit Log)' : 'Audit Logs'}
                  </h2>
                  <div className="mt-4 max-h-52 divide-y divide-[#D6B36A]/15 overflow-y-auto text-xs">
                    {data.auditLogs.length === 0 ? (
                      <p className="py-3 text-[#9BA5B8]">
                        {isFa ? 'هنوز رویدادی ثبت نشده است.' : 'No logs yet.'}
                      </p>
                    ) : (
                      data.auditLogs.map((log) => (
                        <div key={log.id} className="flex items-center justify-between gap-2 py-2.5">
                          <span className="text-[#F5EFE4]">
                            {log.action}
                            {log.entity ? (
                              <span className="ms-1.5 text-[#D6B36A]">({log.entity}{log.entityId ? `#${log.entityId}` : ''})</span>
                            ) : null}
                          </span>
                          <span className="text-[#9BA5B8]">{log.actorEmail}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
