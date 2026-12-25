import type { CountryEntry } from "./types";
import { countriesA } from "./countries-a";
import { countriesB } from "./countries-b";

export const countries: CountryEntry[] = [...countriesA, ...countriesB];

export function getCountry(slug: string): CountryEntry | undefined {
  return countries.find((c) => c.slug === slug);
}
