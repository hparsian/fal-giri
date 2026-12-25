"use client";

import { useState } from "react";
import { Check, Copy, History, Share2 } from "lucide-react";
import Link from "next/link";
import { copyText } from "@/lib/history";
import { absoluteUrl } from "@/lib/utils";

export function ResultActions({
  text,
  path,
  saved,
}: {
  text: string;
  path?: string;
  saved?: boolean;
}) {
  const [copied, setCopied] = useState<"text" | "link" | null>(null);
  const [shared, setShared] = useState(false);

  async function copy(kind: "text" | "link") {
    const value = kind === "link" ? absoluteUrl(path ?? "/") : text;
    const ok = await copyText(value);
    if (ok) {
      setCopied(kind);
      setTimeout(() => setCopied(null), 1800);
    }
  }

  async function share() {
    const url = absoluteUrl(path ?? "/");
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: "فالگیر FALGIR", text, url });
        setShared(true);
        setTimeout(() => setShared(false), 1800);
        return;
      }
    } catch {
      /* user cancelled share */
      return;
    }
    await copy("link");
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={() => copy("text")} className="btn-outline !py-2 !px-3.5 text-xs">
        {copied === "text" ? <Check size={15} /> : <Copy size={15} />}
        {copied === "text" ? "کپی شد" : "کپی نتیجه"}
      </button>
      <button type="button" onClick={share} className="btn-outline !py-2 !px-3.5 text-xs">
        {shared || copied === "link" ? <Check size={15} /> : <Share2 size={15} />}
        {shared || copied === "link" ? "آماده شد" : "اشتراک‌گذاری"}
      </button>
      {path && (
        <button type="button" onClick={() => copy("link")} className="inline-flex items-center gap-1 text-xs text-muted hover:text-gold transition px-1">
          کپی لینک
        </button>
      )}
      {saved && (
        <Link href="/history" className="inline-flex items-center gap-1 text-xs text-gold hover:text-navy transition px-1">
          <History size={14} />
          در تاریخچه‌ی من ذخیره شد
        </Link>
      )}
    </div>
  );
}
