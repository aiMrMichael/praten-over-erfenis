// MfN: officiële documenten en pagina's (versies per 1 januari 2026). Gebruikt op Klachten, Mediation en bij het merk.
import type { Lang } from '../i18n/ui';

const DOC = 'https://mfnregister.nl/content/uploads/';
export const MFN: Record<Lang, { check: string; rules: string; code: string; complaints: string; file: string; stm: string }> = {
  nl: {
    check: 'https://mfnregister.nl/check-mediator/',
    rules: `${DOC}2.-MfN-Mediationreglement.pdf`,
    code: `${DOC}3.-Gedragsregels-MfN-registermediator.pdf`,
    complaints: `${DOC}Klachtenregeling-2026.pdf`,
    file: 'https://mfnregister.nl/consument/klacht-indienen/',
    stm: 'http://mediationtuchtrecht.nl/',
  },
  en: {
    check: 'https://mfnregister.nl/check-mediator/',
    rules: `${DOC}UK-2.-MfN-Mediation-Regulations-jan2026.pdf`,
    code: `${DOC}UK-3.-Code-of-conduct-for-the-MfN-registered-mediator-jan2026.pdf`,
    complaints: `${DOC}EN.-Complaints-procedure-2026.pdf`,
    file: 'https://mfnregister.nl/consument/klacht-indienen/',
    stm: 'http://mediationtuchtrecht.nl/',
  },
};
