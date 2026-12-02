import { t } from "../i18n";

import { Effarig } from "./effarig";
import { Enslaved } from "./enslaved";
import { Laitela } from "./laitela/laitela";
import { Pelle } from "./pelle/pelle";
import { Ra } from "./ra/ra";
import { Teresa } from "./teresa";
import { V } from "./V";

export const Celestials = {
  teresa: Teresa,
  effarig: Effarig,
  enslaved: Enslaved,
  v: V,
  ra: Ra,
  laitela: Laitela,
  pelle: Pelle
};

GameDatabase.celestials.descriptions = [
  {
    name: "Teresa",
    effects() {
      return t("cel1.celestial.teresa.effects",
        `Glyph Time Theorem generation is disabled.
      You gain less Infinity Points and Eternity Points (x^{0}).`, format(0.55, 2, 2));
    },
  },
  {
    name: "Effarig",
    effects() {
      return t("cel1.celestial.effarig.effects",
        `All Dimension multipliers, game speed, and tickspeed are severely lowered, like Dilation.
      Infinity Power reduces the production and game speed penalties and Time Shards reduce the tickspeed penalty.
      Glyph levels are temporarily capped to {0}, rarity is unaffected.`, formatInt(Effarig.glyphLevelCap));
    },
    description() {
      return t("cel1.celestial.effarig.description",
        `You will exit Effarig's Reality when you complete a Layer of it for the first time.`);
    }
  },
  {
    name: "The Nameless Ones",
    effects() {
      return t("cel1.celestial.enslaved.effects",
        `Glyph levels are boosted to a minimum of {0}.
      Infinity, Time, and 8th Antimatter Dimension purchases are limited to {1} each.
      Antimatter Dimension multipliers are always Dilated (the Glyph effect still only applies in actual Dilation).
      Time Study 192 (uncapped Replicanti) is locked.
      The Black Hole is disabled.
      Tachyon Particle production and Dilated Time production are severely reduced.
      Time Theorem generation from Dilation Glyphs is disabled.
      Certain challenge goals are increased.
      Stored game time is discharged at a reduced effectiveness (exponent^{2}).`,
        formatInt(5000), formatInt(1), format(0.55, 2, 2));
    }
  },
  {
    name: "V",
    effects() {
      const vEffect = t("cel1.celestial.v.effects",
        `All Dimension multipliers, Eternity Point gain, Infinity Point gain, and Dilated Time gain\
      per second are square-rooted. 
      The Replicanti interval is squared.`);
      const vEffectAdditional = t("cel1.celestial.v.effectsAdditional",
        `
      The Exponential Glyph Alchemy effect is disabled.`);

      return Ra.unlocks.unlockGlyphAlchemy.canBeApplied
        ? vEffect + vEffectAdditional
        : vEffect;
    }
  },
  {
    name: "Ra",
    effects() {
      return t("cel2.celestial.ra.effects",
        `You only have {0} Dimension Boosts and can not gain any more.
      The Tickspeed purchase multiplier is fixed at {1}.`,
        formatInt(4), formatX(1.1245, 0, 3));
    },
  },
  {
    name: "Lai'tela",
    effects() {
      let disabledDims;
      const highestActive = 8 - Laitela.difficultyTier;
      switch (highestActive) {
        case 0:
          disabledDims = t("cel2.celestial.laitela.dimsAll", "all Dimensions");
          break;
        case 1:
          disabledDims = t("cel2.celestial.laitela.dimsSecondPlus", "2nd and higher Dimensions");
          break;
        case 2:
          disabledDims = t("cel2.celestial.laitela.dimsThirdPlus", "3rd and higher Dimensions");
          break;
        case 7:
          disabledDims = t("cel2.celestial.laitela.dimsEighth", "8th Dimensions");
          break;
        default:
          disabledDims = t("cel2.celestial.laitela.dimsNthPlus", "{0}th and higher Dimensions", highestActive + 1);
          break;
      }
      const disabledText = highestActive === 8
        ? ""
        : t("cel2.celestial.laitela.disabledDims", "Production from {0} is disabled.", disabledDims);

      return t("cel2.celestial.laitela.effects",
        `Infinity Point and Eternity Point gain are Dilated.
      Game speed is reduced to {0} and gradually comes back over {1} minutes.
      Black Hole storing, discharging, pulsing, and inversion are all disabled.
      {2}`,
        formatInt(1), formatInt(10), disabledText);
    },
    description() {
      return t("cel2.celestial.laitela.description",
        `Antimatter generates entropy inside of this Reality.\
      At {0} entropy, the Reality becomes destabilized\
      and you gain a reward based on how quickly you reached {0}.
      Destabilizing the Reality in less than {1} seconds makes it become significantly more difficult,\
      in exchange for giving a much stronger reward.\
      Doing this {2} times will also give a {3} to Dark Energy gain.`,
        formatPercents(1), formatInt(30), formatInt(8), formatX(8));
    }
  },

];
