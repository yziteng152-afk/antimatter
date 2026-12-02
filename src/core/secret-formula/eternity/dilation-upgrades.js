import { DC } from "../../constants";

import { t, tr } from "../../i18n";

function rebuyableCost(initialCost, increment, id) {
  return Decimal.multiply(initialCost, Decimal.pow(increment, player.dilation.rebuyables[id]));
}
function rebuyable(config) {
  return {
    id: config.id,
    cost: () => rebuyableCost(config.initialCost, config.increment, config.id),
    initialCost: config.initialCost,
    increment: config.increment,
    description: config.description,
    effect: () => config.effect(player.dilation.rebuyables[config.id]),
    formatEffect: config.formatEffect,
    formatCost: config.formatCost,
    purchaseCap: config.purchaseCap,
    reachedCap: () => player.dilation.rebuyables[config.id] >= config.purchaseCap,
    pelleOnly: Boolean(config.pelleOnly),
    rebuyable: true
  };
}

export const dilationUpgrades = {
  dtGain: rebuyable({
    id: 1,
    initialCost: 1e4,
    increment: 10,
    description: () =>
      ((SingularityMilestone.dilatedTimeFromSingularities.canBeApplied || Achievement(187).canBeApplied)
        ? t("et.upgrade.dtGainMult",
          "{0} Dilated Time gain",
          formatX(2 * Effects.product(
            SingularityMilestone.dilatedTimeFromSingularities,
            Achievement(187)
          ), 2, 2))
        : tr("Double Dilated Time gain")),
    effect: bought => {
      const base = 2 * Effects.product(
        SingularityMilestone.dilatedTimeFromSingularities,
        Achievement(187)
      );
      return Decimal.pow(base, bought);
    },
    formatEffect: value => {
      const nonInteger = SingularityMilestone.dilatedTimeFromSingularities.canBeApplied ||
        Achievement(187).canBeApplied;
      return formatX(value, 2, nonInteger ? 2 : 0);
    },
    formatCost: value => format(value, 2),
    purchaseCap: Number.MAX_VALUE
  }),
  galaxyThreshold: rebuyable({
    id: 2,
    initialCost: 1e6,
    increment: 100,
    description: () =>
      (Perk.bypassTGReset.isBought && !Pelle.isDoomed
        ? tr("Reset Tachyon Galaxies, but lower their threshold")
        : tr("Reset Dilated Time and Tachyon Galaxies, but lower their threshold")),
    // The 38th purchase is at 1e80, and is the last purchase.
    effect: bought => (bought < 38 ? Math.pow(0.8, bought) : 0),
    formatEffect: effect => {
      if (effect === 0) return `${formatX(getTachyonGalaxyMult(effect), 4, 4)}`;
      const nextEffect = effect === Math.pow(0.8, 37) ? 0 : 0.8 * effect;
      return t("et.upgrade.galaxyThresholdEffect",
        "{0} ➜ Next: {1}",
        formatX(getTachyonGalaxyMult(effect), 4, 4),
        formatX(getTachyonGalaxyMult(nextEffect), 4, 4));
    },
    formatCost: value => format(value, 2),
    purchaseCap: 38
  }),
  tachyonGain: rebuyable({
    id: 3,
    initialCost: 1e7,
    increment: 20,
    description: () => {
      if (Pelle.isDoomed) {
        return t("et.upgrade.tachyonGainMult",
          "Multiply the amount of Tachyon Particles gained by {0}", formatInt(1));
      }
      if (Enslaved.isRunning) {
        return t("et.upgrade.tachyonGainMult",
          "Multiply the amount of Tachyon Particles gained by {0}",
          Math.pow(3, Enslaved.tachyonNerf).toFixed(2));
      }
      return tr("Triple the amount of Tachyon Particles gained");
    },
    effect: bought => {
      if (Pelle.isDoomed) return DC.D1.pow(bought);
      return DC.D3.pow(bought);
    },
    formatEffect: value => formatX(value, 2),
    formatCost: value => format(value, 2),
    purchaseCap: Number.MAX_VALUE
  }),
  doubleGalaxies: {
    id: 4,
    cost: 5e6,
    description: () => t("et.upgrade.doubleGalaxies",
      "Gain twice as many Tachyon Galaxies, up to {0} base Galaxies", formatInt(500)),
    effect: 2
  },
  tdMultReplicanti: {
    id: 5,
    cost: 1e9,
    description: () => {
      const rep10 = replicantiMult().pLog10();
      let multiplier = "0.1";
      if (rep10 > 9000) {
        const ratio = DilationUpgrade.tdMultReplicanti.effectValue.pLog10() / rep10;
        if (ratio < 0.095) {
          multiplier = ratio.toFixed(2);
        }
      }
      return t("et.upgrade.tdMultReplicanti",
        "Time Dimensions are affected by Replicanti multiplier {0}, reduced effect above {1}",
        formatPow(multiplier, 1, 3), formatX(DC.E9000));
    },
    effect: () => {
      let rep10 = replicantiMult().pLog10() * 0.1;
      rep10 = rep10 > 9000 ? 9000 + 0.5 * (rep10 - 9000) : rep10;
      return Decimal.pow10(rep10);
    },
    formatEffect: value => formatX(value, 2, 1)
  },
  ndMultDT: {
    id: 6,
    cost: 5e7,
    description: () => tr("Antimatter Dimension multiplier based on Dilated Time, unaffected by Time Dilation"),
    effect: () => Currency.dilatedTime.value.pow(308).clampMin(1),
    formatEffect: value => formatX(value, 2, 1)
  },
  ipMultDT: {
    id: 7,
    cost: 2e12,
    description: () => tr("Gain a multiplier to Infinity Points based on Dilated Time"),
    effect: () => Currency.dilatedTime.value.pow(1000).clampMin(1),
    formatEffect: value => formatX(value, 2, 1),
    cap: () => Effarig.eternityCap
  },
  timeStudySplit: {
    id: 8,
    cost: 1e10,
    description: () => tr("You can buy all three Time Study paths from the Dimension Split")
  },
  dilationPenalty: {
    id: 9,
    cost: 1e11,
    description: () => t("et.upgrade.dilationPenalty",
      "Reduce the Dilation penalty ({0} after reduction)", formatPow(1.05, 2, 2)),
    effect: 1.05,
  },
  ttGenerator: {
    id: 10,
    cost: 1e15,
    description: () => tr("Generate Time Theorems based on Tachyon Particles"),
    effect: () => Currency.tachyonParticles.value.div(20000),
    formatEffect: value => t("et.upgrade.ttGeneratorEffect", "{0}/sec", format(value, 2, 1))
  },
  dtGainPelle: rebuyable({
    id: 11,
    initialCost: 1e14,
    increment: 100,
    pelleOnly: true,
    description: () => t("et.upgrade.dtGainMult", "{0} Dilated Time gain", formatX(5)),
    effect: bought => Decimal.pow(5, bought),
    formatEffect: value => formatX(value, 2),
    formatCost: value => format(value, 2),
    purchaseCap: Number.MAX_VALUE
  }),
  galaxyMultiplier: rebuyable({
    id: 12,
    initialCost: 1e15,
    increment: 1000,
    pelleOnly: true,
    description: () => tr("Multiply Tachyon Galaxies gained, applies after TG doubling upgrade"),
    effect: bought => bought + 1,
    formatEffect: value => `${formatX(value, 2)} ➜ ${formatX(value + 1, 2)}`,
    formatCost: value => format(value, 2),
    purchaseCap: Number.MAX_VALUE
  }),
  tickspeedPower: rebuyable({
    id: 13,
    initialCost: 1e16,
    increment: 1e4,
    pelleOnly: true,
    description: () => tr("Gain a power to Tickspeed"),
    effect: bought => 1 + bought * 0.03,
    formatEffect: value => `${formatPow(value, 2, 2)} ➜ ${formatPow(value + 0.03, 2, 2)}`,
    formatCost: value => format(value, 2),
    purchaseCap: Number.MAX_VALUE
  }),
  galaxyThresholdPelle: {
    id: 14,
    cost: 1e45,
    pelleOnly: true,
    description: () => tr("Apply a cube root to the Tachyon Galaxy threshold"),
    effect: 1 / 3
  },
  flatDilationMult: {
    id: 15,
    cost: 1e55,
    pelleOnly: true,
    description: () => tr("Gain more Dilated Time based on current EP"),
    effect: () => 1e9 ** Math.min((Math.max(player.eternityPoints.log10() - 1500, 0) / 2500) ** 1.2, 1),
    formatEffect: value => formatX(value, 2, 2)
  },
};
