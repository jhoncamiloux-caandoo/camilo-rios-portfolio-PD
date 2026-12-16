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

/* Só o português entra no pacote inicial de cada página (é o idioma do HTML do servidor).
   Inglês e espanhol ficam em ./en e ./es e baixam quando a pessoa usa o idioma. */
export const pt: Dictionary = { home, acquire, intelligence, scale, scaleLab, whatsappNext, clintSite, sharedCase, servientrega, binamik };
