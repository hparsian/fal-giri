import { PageHero } from "@/components/ui";
import { HistoryView } from "@/components/tools/history-view";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "تاریخچه فال‌های من",
  description:
    "تاریخچه فال‌های ذخیره‌شده در این مرورگر: فال تاروت، فال حافظ، فال قهوه، فال روزانه و آزمون‌ها. همه‌ی داده‌ها فقط روی دستگاه خودت ذخیره می‌شوند.",
  path: "/history",
});

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="حساب من • محلی و خصوصی"
        title="تاریخچه فال‌های من"
        description="نتیجه‌ی ابزارهای فالگیر به‌صورت خودکار در همین مرورگر ذخیره می‌شود. اینجا می‌توانی فال‌های قبلی‌ات را مرور یا حذف کنی. هیچ داده‌ای به سرور ارسال نمی‌شود."
        crumbs={[{ label: "تاریخچه من" }]}
      />
      <div className="container-x py-8 md:py-12">
        <HistoryView />
      </div>
    </>
  );
}
