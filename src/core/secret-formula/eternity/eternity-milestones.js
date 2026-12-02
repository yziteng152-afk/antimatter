import { t, tr } from "../../i18n";

export const eternityMilestones = {
  autobuyerIPMult: {
    eternities: 1,
    reward: () => tr("Unlock the Infinity Point multiplier autobuyer"),
    pelleUseless: true
  },
  keepAutobuyers: {
    eternities: 2,
    reward: () => tr(
      "You start Eternity with all Normal Challenges complete, all normal autobuyers, and infinity broken")
  },
  autobuyerReplicantiGalaxy: {
    eternities: 3,
    reward: () => tr("Unlock the Replicanti Galaxy Autobuyer")
  },
  keepInfinityUpgrades: {
    eternities: 4,
    reward: () => tr("You start Eternity with all Infinity Upgrades"),
    givenByPelle: () => PelleUpgrade.keepInfinityUpgrades.isBought,
    pelleUseless: true
  },
  bigCrunchModes: {
    eternities: 5,
    reward: () => tr("Unlock more Big Crunch Autobuyer options")
  },
  autoEP: {
    eternities: 6,
    reward: () => {
      const EPmin = getOfflineEPGain(TimeSpan.fromMinutes(1).totalMilliseconds);
      const em200 = getEternitiedMilestoneReward(TimeSpan.fromHours(1).totalMilliseconds,
        EternityMilestone.autoEternities.isReached).gt(0);
      const em1000 = getInfinitiedMilestoneReward(TimeSpan.fromHours(1).totalMilliseconds,
        EternityMilestone.autoInfinities.isReached).gt(0);
      if (!player.options.offlineProgress) {
        return t("et.milestone.autoEP.disabled",
          "This milestone would give offline EP generation, but offline progress is currently disabled");
      }
      const effectText = (em200 || em1000)
        ? t("et.milestone.inactive", "Inactive")
        : t("et.milestone.currentEPPerMinute", "Currently {0} EP/min", format(EPmin, 2, 2));
      return t("et.milestone.autoEP.reward",
        "While offline, gain {0} of your best Eternity Points per minute from previous Eternities ({1})",
        formatPercents(0.25), effectText);
    },
    activeCondition: () => (player.options.offlineProgress
      ? t("et.milestone.autoEP.condition",
        "Active as long as neither of the other offline milestones ({0} or {1}) are also active",
        formatInt(200), formatInt(1000))
      : ""),
  },
  autoIC: {
    eternities: 7,
    // eslint-disable-next-line max-len
    reward: () => tr("You complete Infinity Challenges as soon as you unlock them, and keep the Dimensional Sacrifice Autobuyer"),
    pelleUseless: true
  },
  keepBreakUpgrades: {
    eternities: 8,
    reward: () => tr("You start Eternity with all Break Infinity Upgrades"),
    givenByPelle: () => PelleUpgrade.keepBreakInfinityUpgrades.isBought,
    pelleUseless: true
  },
  autobuyMaxGalaxies: {
    eternities: 9,
    reward: () => tr("Unlock the buy max Antimatter Galaxies Autobuyer mode")
  },
  unlockReplicanti: {
    eternities: 10,
    reward: () => tr("You start with Replicanti unlocked"),
    givenByPelle: () => PelleUpgrade.replicantiStayUnlocked.isBought,
    pelleUseless: true
  },
  autobuyerID1: {
    eternities: 11,
    reward: () => tr("Unlock the 1st Infinity Dimension Autobuyer"),
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID2: {
    eternities: 12,
    reward: () => tr("Unlock the 2nd Infinity Dimension Autobuyer"),
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID3: {
    eternities: 13,
    reward: () => tr("Unlock the 3rd Infinity Dimension Autobuyer"),
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID4: {
    eternities: 14,
    reward: () => tr("Unlock the 4th Infinity Dimension Autobuyer"),
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID5: {
    eternities: 15,
    reward: () => tr("Unlock the 5th Infinity Dimension Autobuyer"),
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID6: {
    eternities: 16,
    reward: () => tr("Unlock the 6th Infinity Dimension Autobuyer"),
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID7: {
    eternities: 17,
    reward: () => tr("Unlock the 7th Infinity Dimension Autobuyer"),
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID8: {
    eternities: 18,
    reward: () => tr("Unlock the 8th Infinity Dimension Autobuyer"),
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autoUnlockID: {
    eternities: 25,
    reward: () => tr("You automatically unlock Infinity Dimensions upon reaching them")
  },
  unlockAllND: {
    eternities: 30,
    reward: () => tr("Start with all Antimatter Dimensions available for purchase")
  },
  replicantiNoReset: {
    eternities: 40,
    // eslint-disable-next-line max-len
    reward: () => tr("Replicanti Galaxies no longer reset Antimatter, Antimatter Dimensions, Tickspeed, Dimensional Sacrifice, or Dimension Boosts"),
    pelleUseless: true
  },
  autobuyerReplicantiChance: {
    eternities: 50,
    reward: () => tr("Unlock the Replicanti Chance Upgrade Autobuyer"),
    givenByPelle: () => PelleUpgrade.replicantiAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerReplicantiInterval: {
    eternities: 60,
    reward: () => tr("Unlock the Replicanti Interval Upgrade Autobuyer"),
    givenByPelle: () => PelleUpgrade.replicantiAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerReplicantiMaxGalaxies: {
    eternities: 80,
    reward: () => tr("Unlock the Max Replicanti Galaxy Upgrade Autobuyer"),
    givenByPelle: () => PelleUpgrade.replicantiAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerEternity: {
    eternities: 100,
    reward: () => tr("Unlock autobuyer for Eternities")
  },
  autoEternities: {
    eternities: 200,
    reward: () => {
      if (!player.options.offlineProgress) {
        return t("et.milestone.autoEternities.disabled",
          "This milestone would generate eternities offline, but offline progress is currently disabled");
      }
      const eternities = getEternitiedMilestoneReward(TimeSpan.fromHours(1).totalMilliseconds,
        player.eternities.gte(200));
      const realTime = PlayerProgress.seenAlteredSpeed()
        ? t("et.milestone.autoEternities.realTime", " real-time")
        : "";
      const status = eternities.gt(0)
        ? t("et.milestone.currentPerHour", "Currently {0}/hour", format(eternities, 2, 2))
        : t("et.milestone.inactive", "Inactive");
      return t("et.milestone.autoEternities.reward",
        "While offline, gain Eternities at {0} the rate of your fastest{1} Eternity ({2})",
        formatPercents(0.5), realTime, status);
    },
    activeCondition: () => (player.options.offlineProgress
      ? t("et.milestone.autoEternities.condition",
        // eslint-disable-next-line max-len
        "Must be outside of all Challenges and Dilation, and the Eternity Autobuyer must be set to Eternity at zero EP. This milestone's effect is capped at {0}ms.", formatInt(33))
      : ""),
    pelleUseless: true
  },
  autoInfinities: {
    eternities: 1000,
    reward: () => {
      if (!player.options.offlineProgress) {
        return t("et.milestone.autoInfinities.disabled",
          "This milestone would generate infinities offline, but offline progress is currently disabled");
      }
      const infinities = getInfinitiedMilestoneReward(TimeSpan.fromHours(1).totalMilliseconds,
        player.eternities.gte(1000));
      const status = infinities.gt(0)
        ? t("et.milestone.currentPerHour", "Currently {0}/hour", format(infinities, 2, 2))
        : t("et.milestone.inactive", "Inactive");
      return t("et.milestone.autoInfinities.reward",
        "While offline, gain Infinities equal to {0} your best Infinities/hour this Eternity ({1})",
        formatPercents(0.5), status);
    },
    activeCondition: () => (player.options.offlineProgress
      ? t("et.milestone.autoInfinities.condition",
        // eslint-disable-next-line max-len
        "Must be outside of Normal/Infinity Challenges and outside of EC4 and EC12, the Big Crunch Autobuyer must be turned on and set to time mode with {0} seconds or less, and the Eternity Autobuyer must be turned off.", formatInt(5))
      : ""),
    pelleUseless: true
  }
};
