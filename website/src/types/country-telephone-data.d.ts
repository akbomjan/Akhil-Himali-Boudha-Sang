declare module "country-telephone-data" {
  export interface TelephoneCountry {
    name: string;
    iso2: string;
    dialCode: string;
    priority?: number;
    format?: string;
  }

  export const allCountries: TelephoneCountry[];
  export const iso2Lookup: Record<string, string>;
  export const allCountryCodes: Record<string, string>;
}
