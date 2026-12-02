import { DC } from "../../constants";

import { t } from "../../i18n";

// I tried to make it relatively simple to add more locks; the idea is that you give it a value here
// and then it's all handled in the backend
// If you need to lock a challenge, set lockedAt to a new Decimal variable reflective of a desired number of Infinities
// They will always be unlocked post-eternity

export const normalChallenges = [
  {
    id: 1,
    legacyId: 1,
    isQuickResettable: false,
    description() {
      return PlayerProgress.eternityUnlocked()
        ? "reach Infinity for the first time outside of a challenge."
        : "reach Infinity for the first time.";
    },
    name: "1st Antimatter Dimension Autobuyer",
    reward: "Upgradeable 1st Antimatter Dimension Autobuyer",
    lockedAt: DC.D0,
  },
  {
    id: 2,
    legacyId: 2,
    isQuickResettable: false,
    description: () => t("nc.desc.2",
      "Buying Antimatter Dimensions or Tickspeed upgrades halts production of all Antimatter Dimensions. " +
      "Production gradually returns to normal over {0} minutes.", formatInt(3)),
    name: "2nd Antimatter Dimension Autobuyer",
    reward: "Upgradeable 2nd Antimatter Dimension Autobuyer",
    lockedAt: DC.D0,
  },
  {
    id: 3,
    legacyId: 3,
    isQuickResettable: false,
    description:
      `the 1st Antimatter Dimension is heavily weakened, but gets an uncapped exponentially increasing multiplier.
        This multiplier resets after Dimension Boosts and Antimatter Galaxies.`,
    name: "3rd Antimatter Dimension",
    reward: "Upgradeable 3rd Antimatter Dimension Autobuyer",
    lockedAt: DC.D0,
  },
  {
    id: 4,
    legacyId: 8,
    isQuickResettable: false,
    description: "buying an Antimatter Dimension automatically erases all lower tier Antimatter Dimensions, " +
      "like a sacrifice without the boost.",
    name: "4th Antimatter Dimension Autobuyer",
    reward: "Upgradeable 4th Antimatter Dimension Autobuyer",
    lockedAt: DC.D0,
  },
  {
    id: 5,
    legacyId: 6,
    isQuickResettable: false,
    description: () => t("nc.desc.5",
      "The Tickspeed purchase multiplier starts at {0} instead of {1}.",
      formatX(1.080, 0, 3), formatX(1.1245, 0, 3)),
    name: "5th Antimatter Dimension Autobuyer",
    reward: "Upgradeable 5th Antimatter Dimension Autobuyer",
    lockedAt: DC.D0,
  },
  {
    id: 6,
    legacyId: 10,
    isQuickResettable: false,
    description: () => t("nc.desc.6",
      "Upgrading each Antimatter Dimension costs the Antimatter Dimension {0} tiers below it instead of antimatter. " +
      "Antimatter Dimension prices are modified.", formatInt(2)),
    name: "6th Antimatter Dimension Autobuyer",
    reward: "Upgradeable 6th Antimatter Dimension Autobuyer",
    lockedAt: DC.D0,
  },
  {
    id: 7,
    legacyId: 9,
    isQuickResettable: false,
    description: () => t("nc.desc.7",
      "The multiplier from buying {0} Antimatter Dimensions is reduced to {1}. This increases by {2} per Dimension " +
      "Boost, to a maximum of {3}, and is unaffected by any upgrades.",
      formatInt(10), formatX(1), formatX(0.2, 1, 1), formatX(2)),
    name: "7th Antimatter Dimension Autobuyer",
    reward: "Upgradeable 7th Antimatter Dimension Autobuyer",
    lockedAt: DC.D0,
  },
  {
    id: 8,
    legacyId: 11,
    isQuickResettable: false,
    description: `Dimension Boosts provide no multiplier and Antimatter Galaxies cannot be bought. Dimensional
      Sacrifice resets antimatter and all Antimatter Dimensions, but also gives a significantly stronger multiplier.`,
    name: "8th Antimatter Dimension Autobuyer",
    reward: "Upgradeable 8th Antimatter Dimension Autobuyer",
    lockedAt: DC.D0,
  },
  {
    id: 9,
    legacyId: 5,
    isQuickResettable: true,
    description: () => t("nc.desc.9",
      "Whenever you buy Tickspeed upgrades or {0} of an Antimatter Dimension, everything else of equal cost will " +
      "increase to its next cost step.", formatInt(10)),
    name: "Tickspeed Autobuyer",
    reward: "Upgradeable Tickspeed Autobuyer",
    lockedAt: DC.D0,
  },
  {
    id: 10,
    legacyId: 4,
    isQuickResettable: false,
    description: () => t("nc.desc.10",
      "There are only {0} Antimatter Dimensions. Dimension Boost and Antimatter Galaxy costs are modified.",
      formatInt(6)),
    name: "Automated Dimension Boosts",
    reward: "Dimension Boosts Autobuyer",
    lockedAt: DC.D16,
  },
  {
    id: 11,
    legacyId: 12,
    isQuickResettable: true,
    description: () => t("nc.desc.11",
      "There is normal matter which rises once you have at least {0} 2nd Antimatter Dimension. If it exceeds your " +
      "antimatter, it will Dimension Boost without giving the bonus.", formatInt(1)),
    name: "Automated Antimatter Galaxies",
    reward: "Antimatter Galaxies Autobuyer",
    lockedAt: DC.D16,
  },
  {
    id: 12,
    legacyId: 7,
    isQuickResettable: false,
    description: () => t("nc.desc.12",
      "Each Antimatter Dimension produces the Dimension {0} tiers below it instead of {1}. Both 1st and 2nd " +
      "Dimensions produce antimatter. The 2nd, 4th, and 6th Dimensions are made stronger to compensate.",
      formatInt(2), formatInt(1)),
    name: "Automated Big Crunches",
    reward: "Big Crunches Autobuyer",
    lockedAt: DC.D16,
  }
];
