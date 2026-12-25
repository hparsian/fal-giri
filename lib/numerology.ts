import { PERSIAN_ALPHABET, NUMBER_MEANINGS } from "@/lib/data/numerology";

const DIGIT_MAP: Record<string, string> = {
  "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

export function normalizeDigits(input: string): string {
  return input.replace(/[۰-۹٠-٩]/g, (d) => DIGIT_MAP[d] ?? d);
}

export function normalizeLetters(input: string): string[] {
  return input
    .replace(/[\u064B-\u065F\u0670\u200c]/g, "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ی")
    .split("")
    .filter((ch) => ch.trim().length > 0);
}

export function reduceNumber(n: number, keepMaster = true): number {
  let value = n;
  while (value > 9) {
    if (keepMaster && (value === 11 || value === 22 || value === 33)) return value;
    value = String(value)
      .split("")
      .reduce((sum, d) => sum + Number(d), 0);
  }
  return value;
}

export function nameNumerology(name: string): {
  letters: { letter: string; value: number }[];
  total: number;
  reduced: number;
  unknown: string[];
} {
  const letters = normalizeLetters(name);
  const table = new Map(PERSIAN_ALPHABET.map((l) => [l.letter, l.ordinal]));
  const unknown: string[] = [];
  const mapped: { letter: string; value: number }[] = [];
  for (const ch of letters) {
    const v = table.get(ch);
    if (v === undefined) {
      unknown.push(ch);
      continue;
    }
    mapped.push({ letter: ch, value: v });
  }
  const total = mapped.reduce((s, m) => s + m.value, 0);
  return { letters: mapped, total, reduced: reduceNumber(total), unknown };
}

export function abjadNumerology(name: string): {
  letters: { letter: string; value: number }[];
  total: number;
  reduced: number;
  unknown: string[];
} {
  const letters = normalizeLetters(name);
  const table = new Map(PERSIAN_ALPHABET.map((l) => [l.letter, l.abjad]));
  const unknown: string[] = [];
  const mapped: { letter: string; value: number }[] = [];
  for (const ch of letters) {
    const v = table.get(ch);
    if (v === undefined) {
      unknown.push(ch);
      continue;
    }
    mapped.push({ letter: ch, value: v });
  }
  const total = mapped.reduce((s, m) => s + m.value, 0);
  return { letters: mapped, total, reduced: reduceNumber(total), unknown };
}

export function birthDateNumerology(isoDate: string): {
  digits: number[];
  total: number;
  reduced: number;
} {
  const digits = normalizeDigits(isoDate)
    .replace(/[^0-9]/g, "")
    .split("")
    .map((d) => Number(d));
  const total = digits.reduce((s, d) => s + d, 0);
  return { digits, total, reduced: reduceNumber(total) };
}

export function numberMeaning(n: number) {
  return NUMBER_MEANINGS[n] ?? NUMBER_MEANINGS[reduceNumber(n, false)];
}
