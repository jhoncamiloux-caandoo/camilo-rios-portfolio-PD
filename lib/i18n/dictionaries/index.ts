import type { Locale } from "@/lib/i18n/types";
import { home, type HomeDictionary } from "./home";
import { acquire, type AcquireDictionary } from "./acquire";
import { intelligence, type IntelligenceDictionary } from "./intelligence";
import { scale, type ScaleDictionary } from "./scale";
import { scaleLab, type ScaleLabDictionary } from "./scale-lab";
import { whatsappNext, type WhatsappNextDictionary } from "./whatsapp-next";
import { servientrega, type ServientregaDictionary } from "./servientrega";
import { binamik, type BinamikDictionary } from "./binamik";
import { clintSite, type ClintSiteDictionary } from "./clint-site";
import { sharedCase, type SharedCaseDictionary } from "./shared-case";

export type Dictionary = {
  home: HomeDictionary;
  acquire: AcquireDictionary;
  intelligence: IntelligenceDictionary;
  scale: ScaleDictionary;
  scaleLab: ScaleLabDictionary;
  whatsappNext: WhatsappNextDictionary;
  servientrega: ServientregaDictionary;
  binamik: BinamikDictionary;
  clintSite: ClintSiteDictionary;
  sharedCase: SharedCaseDictionary;
};

export const dictionaries: Record<Locale, Dictionary> = {
  pt: { home: home.pt, acquire: acquire.pt, intelligence: intelligence.pt, scale: scale.pt, scaleLab: scaleLab.pt, whatsappNext: whatsappNext.pt, servientrega: servientrega.pt, binamik: binamik.pt, clintSite: clintSite.pt, sharedCase: sharedCase.pt },
  en: { home: home.en, acquire: acquire.en, intelligence: intelligence.en, scale: scale.en, scaleLab: scaleLab.en, whatsappNext: whatsappNext.en, servientrega: servientrega.en, binamik: binamik.en, clintSite: clintSite.en, sharedCase: sharedCase.en },
  es: { home: home.es, acquire: acquire.es, intelligence: intelligence.es, scale: scale.es, scaleLab: scaleLab.es, whatsappNext: whatsappNext.es, servientrega: servientrega.es, binamik: binamik.es, clintSite: clintSite.es, sharedCase: sharedCase.es },
};
