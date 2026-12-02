// Exact-text translations (English display string -> Chinese).
//
// Unlike the keyed dictionary in i18n-zh.js, these entries are matched against the *rendered*
// English text, which is how large data-driven catalogues get translated without editing every
// config entry. Anything not listed here simply renders in English.
//
// Lookup is done by tr() in i18n.js; the game only calls tr() on display text, never on
// identifiers, so a hit or miss can only ever change what the player reads.
import { zhAchievements } from "./i18n-zh-achievements";
import { zhAutomatorDocs } from "./i18n-zh-automator-docs";
import { zhCatchup } from "./i18n-zh-catchup";
import { zhCatchup2 } from "./i18n-zh-catchup2";
import { zhCel1Text } from "./i18n-zh-cel1-text";
import { zhCel2Text } from "./i18n-zh-cel2-text";
import { zhCel3Text } from "./i18n-zh-cel3-text";
import { zhChallenges } from "./i18n-zh-challenges";
import { zhEtText } from "./i18n-zh-et-text";
import { zhHdrText } from "./i18n-zh-hdr-text";
import { zhInf1Text } from "./i18n-zh-inf1-text";
import { zhInf2Text } from "./i18n-zh-inf2-text";
import { zhInf3Text } from "./i18n-zh-inf3-text";
import { zhLate } from "./i18n-zh-late";
import { zhQuotes } from "./i18n-zh-quotes";
import { zhReal2Text } from "./i18n-zh-real2-text";
import { zhRealText } from "./i18n-zh-real-text";
import { zhSt2Text } from "./i18n-zh-st2-text";
import { zhTsText } from "./i18n-zh-ts-text";
import { zhUpgrades } from "./i18n-zh-upgrades";

export const zhText = {
  ...zhAchievements,
  ...zhChallenges,
  ...zhCatchup,
  ...zhCatchup2,
  ...zhAutomatorDocs,
  ...zhQuotes,
  ...zhInf1Text,
  ...zhInf2Text,
  ...zhInf3Text,
  ...zhCel1Text,
  ...zhCel2Text,
  ...zhCel3Text,
  ...zhEtText,
  ...zhHdrText,
  ...zhRealText,
  ...zhReal2Text,
  ...zhSt2Text,
  ...zhTsText,
  ...zhUpgrades,
  ...zhLate,
};
