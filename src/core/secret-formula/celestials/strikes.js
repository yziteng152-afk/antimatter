import { DC } from "../../constants";
import { t } from "../../i18n";
import wordShift from "../../word-shift";

export const pelleStrikes = {
  infinity: {
    id: 1,
    requirementDescription: "Reach Infinity",
    penaltyDescription: () => t("cel3.strikePenalty.adPow",
      "Antimatter Dimensions are raised to {0}", formatPow(0.5, 1, 1)),
    rewardDescription: () => t("cel3.strikeReward.infinity",
      "Unlock {0} and get a permanent Infinity Autobuyer", wordShift.wordCycle(PelleRifts.vacuum.name)),
    rift: () => PelleRifts.vacuum
  },
  powerGalaxies: {
    id: 2,
    requirementDescription: "Power-up Galaxies",
    penaltyDescription: () => t("cel3.strikePenalty.idPow",
      "Infinity Dimensions are raised to {0}", formatPow(0.5, 1, 1)),
    rewardDescription: () => t("cel3.strikeReward.unlock", "Unlock {0}",
      wordShift.wordCycle(PelleRifts.decay.name)),
    rift: () => PelleRifts.decay
  },
  eternity: {
    id: 3,
    requirementDescription: "Reach Eternity",
    penaltyDescription: () => t("cel3.strikePenalty.replicantiSlow",
      "Replicanti speed slows down even more above {0}", format(DC.E2000)),
    rewardDescription: () => t("cel3.strikeReward.unlock", "Unlock {0}",
      wordShift.wordCycle(PelleRifts.chaos.name)),
    rift: () => PelleRifts.chaos
  },
  ECs: {
    id: 4,
    requirementDescription: () => t("cel3.strikeRequirement.ecTT", "Reach {0} TT", formatInt(115)),
    penaltyDescription: () => t("cel3.strikePenalty.ecVacuum",
      "In Eternity Challenges, {0} IP multiplier is only {1} as strong and capped at {2} of the goal",
      wordShift.wordCycle(PelleRifts.vacuum.name), formatPercents(0.3), formatPercents(0.15)),
    rewardDescription: () => t("cel3.strikeReward.unlock", "Unlock {0}",
      wordShift.wordCycle(PelleRifts.recursion.name)),
    rift: () => PelleRifts.recursion
  },
  dilation: {
    id: 5,
    requirementDescription: "Dilate Time",
    penaltyDescription: "Time Dilation is permanently active",
    rewardDescription: () => t("cel3.strikeReward.dilation",
      "Keep the Time Dilation study across Armageddon, boost Remnant gain, and unlock {0}",
      wordShift.wordCycle(PelleRifts.paradox.name)),
    rift: () => PelleRifts.paradox
  }
};
