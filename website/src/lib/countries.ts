import { allCountries } from "country-telephone-data";

export type Country = {
  code: string;
  name: string;
  dialCode: string;
};

export const DEFAULT_COUNTRY_CODE = "NP";

const NAME_OVERRIDES: Record<string, string> = {
  cd: "DR Congo",
  cg: "Republic of the Congo",
  mf: "Saint Martin",
  mk: "North Macedonia",
  mm: "Myanmar",
};

function cleanCountryName(rawName: string) {
  return rawName
    .replace(/[\u200e\u200f\u202a-\u202e]/g, "")
    .replace(/\s*\([^()]*\)\s*$/, "")
    .trim();
}

export const COUNTRIES: Country[] = allCountries
  .map((country) => ({
    code: country.iso2.toUpperCase(),
    name: NAME_OVERRIDES[country.iso2] ?? cleanCountryName(country.name),
    dialCode: country.dialCode,
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

const countryByCode = new Map(COUNTRIES.map((country) => [country.code, country]));
const defaultCountry = countryByCode.get(DEFAULT_COUNTRY_CODE);

if (!defaultCountry) {
  throw new Error("Default country data is unavailable.");
}

const fallbackCountry: Country = defaultCountry;

export function isKnownCountryCode(code: string) {
  return countryByCode.has(code.toUpperCase());
}

export function getCountry(code: string): Country {
  return countryByCode.get(code.toUpperCase()) ?? fallbackCountry;
}
