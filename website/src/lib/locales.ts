export type SiteLocale = "en" | "ne";

export const defaultLocale: SiteLocale = "en";
export const supportedLocales: readonly SiteLocale[] = ["en", "ne"];

export type LocalizedText = Record<SiteLocale, string>;
