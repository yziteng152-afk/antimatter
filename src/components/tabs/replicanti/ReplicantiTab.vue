<script>
import wordShift from "@/core/word-shift";

import ReplicantiUpgradeButton, { ReplicantiUpgradeButtonSetup } from "./ReplicantiUpgradeButton";
import PrimaryButton from "@/components/PrimaryButton";
import ReplicantiGainText from "./ReplicantiGainText";
import ReplicantiGalaxyButton from "./ReplicantiGalaxyButton";

export default {
  name: "ReplicantiTab",
  components: {
    PrimaryButton,
    ReplicantiGainText,
    ReplicantiUpgradeButton,
    ReplicantiGalaxyButton,
  },
  data() {
    return {
      isUnlocked: false,
      isUnlockAffordable: false,
      isInEC8: false,
      ec8Purchases: 0,
      amount: new Decimal(),
      mult: new Decimal(),
      hasTDMult: false,
      multTD: new Decimal(),
      hasDTMult: false,
      multDT: new Decimal(),
      hasIPMult: false,
      multIP: new Decimal(),
      hasRaisedCap: false,
      replicantiCap: new Decimal(),
      capMultText: "",
      distantRG: 0,
      remoteRG: 0,
      effarigInfinityBonusRG: 0,
      isUncapped: false,
      nextEffarigRGThreshold: 0,
      canSeeGalaxyButton: false,
      unlockCost: new Decimal(),
      scrambledText: "",
      maxReplicanti: new Decimal(),
      estimateToMax: 0,
    };
  },
  computed: {
    isDoomed: () => Pelle.isDoomed,
    replicantiChanceSetup() {
      return new ReplicantiUpgradeButtonSetup(
        ReplicantiUpgrade.chance,
        value => this.t("rep.chanceDescription", "Replicate chance: {0}", formatPercents(value)),
        cost => this.t("rep.upgradeCost", "+{0} Costs: {1} IP", formatPercents(0.01), format(cost))
      );
    },
    replicantiIntervalSetup() {
      const upgrade = ReplicantiUpgrade.interval;
      const formatInterval = interval => {
        const actualInterval = upgrade.applyModifiers(interval);
        const intervalNum = actualInterval.toNumber();
        if (
          Number.isFinite(intervalNum) &&
          intervalNum > 1 &&
          upgrade.isCapped
        ) {
          // Checking isCapped() prevents text overflow when formatted as "__ ➜ __"
          return TimeSpan.fromMilliseconds(intervalNum).toStringShort(false);
        }
        if (actualInterval.lt(0.01)) {
          return this.t("rep.intervalUnderMs", "< {0}ms", format(0.01, 2, 2));
        }
        if (actualInterval.gt(1000)) {
          return this.t("rep.intervalSeconds", "{0}s", format(actualInterval.div(1000), 2, 2));
        }
        return this.t("rep.intervalMilliseconds", "{0}ms", format(actualInterval, 2, 2));
      };
      return new ReplicantiUpgradeButtonSetup(
        upgrade,
        value => this.t("rep.intervalDescription", "Interval: {0}", formatInterval(value)),
        cost => this.t("rep.upgradeCostArrow", "➜ {0} Costs: {1} IP",
          formatInterval(upgrade.nextValue), format(cost))
      );
    },
    maxGalaxySetup() {
      const upgrade = ReplicantiUpgrade.galaxies;
      return new ReplicantiUpgradeButtonSetup(
        upgrade,
        value => {
          let description = this.t("rep.maxGalaxiesLabel", "Max Replicanti Galaxies: ");
          const extra = upgrade.extra;
          if (extra > 0) {
            const total = value + extra;
            description += `<br>${formatInt(value)} + ${formatInt(extra)} = ${formatInt(total)}`;
          } else {
            description += formatInt(value);
          }
          return description;
        },
        cost => this.t("rep.upgradeCost", "+{0} Costs: {1} IP", formatInt(1), format(cost))
      );
    },
    boostText() {
      const boostList = [];
      boostList.push(this.t("rep.boostID", "a {0} multiplier on all Infinity Dimensions",
        `<span class="c-replicanti-description__accent">${formatX(this.mult, 2, 2)}</span>`));
      if (this.hasTDMult) {
        boostList.push(this.t("rep.boostTD", "a {0} multiplier on all Time Dimensions from a Dilation Upgrade",
          `<span class="c-replicanti-description__accent">${formatX(this.multTD, 2, 2)}</span>`));
      }
      if (this.hasDTMult) {
        const hasAlteration = GlyphAlteration.isAdded("replication");
        const key = hasAlteration ? "rep.boostDTReplication" : "rep.boostDT";
        const fallback = hasAlteration
          ? "a {0} multiplier to Dilated Time and Replicanti speed from Glyphs"
          : "a {0} multiplier to Dilated Time from Glyphs";
        boostList.push(this.t(key, fallback,
          `<span class="c-replicanti-description__accent">${formatX(this.multDT, 2, 2)}</span>`));
      }
      if (this.hasIPMult) {
        boostList.push(this.t("rep.boostIP", "a {0} multiplier to Infinity Points from Glyph Alchemy",
          `<span class="c-replicanti-description__accent">${formatX(this.multIP)}</span>`));
      }
      if (boostList.length === 1) return this.t("rep.boostSingle", "{0}.", boostList[0]);
      if (boostList.length === 2) {
        return this.t("rep.boostDouble", "{0}<br> and {1}.", boostList[0], boostList[1]);
      }
      const listText = boostList.slice(0, -1).join(this.t("rep.boostListSeparator", ",<br>"));
      return this.t("rep.boostMany", "{0},<br> and {1}.", listText, boostList[boostList.length - 1]);
    },
    hasMaxText: () => PlayerProgress.realityUnlocked() && !Pelle.isDoomed,
    toMaxTooltip() {
      if (this.amount.lte(this.replicantiCap)) return null;
      return this.estimateToMax.lt(0.01)
        ? this.t("rep.currentlyIncreasing", "Currently Increasing")
        : TimeSpan.fromSeconds(this.estimateToMax.toNumber()).toStringShort();
    },
    capRemovedText() {
      return this.t("rep.capRemoved",
        "Your Replicanti cap has been removed due to the second {0} milestone.",
        this.scrambledText);
    },
    effarigRewardsText() {
      return this.t("rep.effarigRewards",
        "Completion of Effarig's Infinity is giving you the following rewards:");
    },
    raisedCapText() {
      return this.t("rep.capWithoutTS192", "Your Replicanti cap without TS192 is now {0}",
        format(this.replicantiCap, 2));
    },
    capMultDisplay() {
      return this.t("rep.parenthesized", " ({0})", this.capMultText);
    },
    nextEffarigRGText() {
      return this.t("rep.nextRGAtCap", " (Next Replicanti Galaxy at {0} cap)",
        format(this.nextEffarigRGThreshold, 2));
    },
    ec8PurchasesLeftText() {
      return this.t("rep.ec8PurchasesLeft", "You have {0} left within Eternity Challenge 8.",
        quantifyInt("purchase", this.ec8Purchases));
    },
    maxGalaxyNoteBeforeText() {
      return this.t("rep.maxGalaxyNoteBefore",
        "The Max Replicanti Galaxy upgrade can be purchased endlessly, but costs increase");
    },
    maxGalaxyNoteAfterText() {
      return this.t("rep.maxGalaxyNoteAfter",
        "more rapidly above {0} Replicanti Galaxies and even more so above {1} Replicanti Galaxies.",
        formatInt(this.distantRG), formatInt(this.remoteRG));
    }
  },
  methods: {
    update() {
      this.isUnlocked = Replicanti.areUnlocked;
      this.unlockCost = new Decimal(1e140).dividedByEffectOf(PelleRifts.vacuum.milestones[1]);
      if (this.isDoomed) this.scrambledText = this.vacuumText();
      if (!this.isUnlocked) {
        this.isUnlockAffordable = Currency.infinityPoints.gte(this.unlockCost);
        return;
      }
      this.isInEC8 = EternityChallenge(8).isRunning;
      if (this.isInEC8) {
        this.ec8Purchases = player.eterc8repl;
      }
      this.amount.copyFrom(Replicanti.amount);
      this.mult.copyFrom(replicantiMult());
      this.hasTDMult = DilationUpgrade.tdMultReplicanti.isBought;
      this.multTD.copyFrom(DilationUpgrade.tdMultReplicanti.effectValue);
      this.hasDTMult = getAdjustedGlyphEffect("replicationdtgain") !== 0 && !Pelle.isDoomed;
      this.multDT = Math.clampMin(
        Decimal.log10(Replicanti.amount) *
          getAdjustedGlyphEffect("replicationdtgain"),
        1
      );
      this.hasIPMult = AlchemyResource.exponential.amount > 0 && !this.isDoomed;
      this.multIP = Replicanti.amount.powEffectOf(AlchemyResource.exponential);
      this.isUncapped = PelleRifts.vacuum.milestones[1].canBeApplied;
      this.hasRaisedCap = EffarigUnlock.infinity.isUnlocked && !this.isUncapped;
      this.replicantiCap.copyFrom(replicantiCap());
      if (this.hasRaisedCap) {
        const mult = this.replicantiCap.div(Decimal.NUMBER_MAX_VALUE);
        this.capMultText = TimeStudy(31).canBeApplied
          ? this.t("rep.capMultWithTS31", "Base: {0}; after TS31: {1}",
            formatX(mult.pow(1 / TimeStudy(31).effectValue), 2), formatX(mult, 2))
          : formatX(mult, 2);
      }
      this.distantRG = ReplicantiUpgrade.galaxies.distantRGStart;
      this.remoteRG = ReplicantiUpgrade.galaxies.remoteRGStart;
      this.effarigInfinityBonusRG = Effarig.bonusRG;
      this.nextEffarigRGThreshold = Decimal.NUMBER_MAX_VALUE.pow(
        Effarig.bonusRG + 2
      );
      this.canSeeGalaxyButton =
        Replicanti.galaxies.max >= 1 || PlayerProgress.eternityUnlocked();
      this.maxReplicanti.copyFrom(player.records.thisReality.maxReplicanti);
      this.estimateToMax = this.calculateEstimate();
    },
    vacuumText() {
      return wordShift.wordCycle(PelleRifts.vacuum.name.map(name => this.tr(name)));
    },
    // This is copied out of a short segment of ReplicantiGainText with comments and unneeded variables stripped
    calculateEstimate() {
      const updateRateMs = player.options.updateRate;
      const logGainFactorPerTick = Decimal.divide(getGameSpeedupForDisplay() * updateRateMs *
        (Math.log(player.replicanti.chance + 1)), getReplicantiInterval());
      const postScale = Math.log10(ReplicantiGrowth.scaleFactor) / ReplicantiGrowth.scaleLog10;
      const nextMilestone = this.maxReplicanti;
      const coeff = Decimal.divide(updateRateMs / 1000, logGainFactorPerTick.times(postScale));
      return coeff.times(nextMilestone.divide(this.amount).pow(postScale).minus(1));
    }
  },
};
</script>

<template>
  <div class="l-replicanti-tab">
    <br>
    <PrimaryButton
      v-if="!isUnlocked"
      :enabled="isUnlockAffordable"
      class="o-primary-btn--replicanti-unlock"
      onclick="Replicanti.unlock();"
    >
      {{ t("rep.unlock", "Unlock Replicanti") }}
      <br>
      {{ t("rep.unlockCost", "Cost: {0} IP", format(unlockCost)) }}
    </PrimaryButton>
    <template v-else>
      <div
        v-if="isDoomed"
        class="modified-cap"
      >
        {{ capRemovedText }}
      </div>
      <div
        v-else-if="hasRaisedCap"
        class="modified-cap"
      >
        {{ effarigRewardsText }}
        <br>
        {{ raisedCapText }}{{ capMultDisplay }}
        <br>
        {{ quantifyInt("extra Replicanti Galaxy", effarigInfinityBonusRG) }}{{ nextEffarigRGText }}
      </div>
      <p class="c-replicanti-description">
        {{ t("rep.youHave", "You have") }}
        <span class="c-replicanti-description__accent">{{ format(amount, 2, 0) }}</span>
        {{ t("rep.replicantiTranslated", "Replicanti, translated to") }}
        <br>
        <span v-html="boostText" />
      </p>
      <div
        v-if="hasMaxText"
        class="c-replicanti-description"
      >
        {{ t("rep.maxThisRealityPrefix", "Your maximum Replicanti reached this Reality is") }}
        <span
          v-tooltip="toMaxTooltip"
          class="max-accent"
        >{{ format(maxReplicanti, 2) }}</span>{{ t("rep.maxThisRealitySuffix", ".") }}
      </div>
      <br>
      <div v-if="isInEC8">
        {{ ec8PurchasesLeftText }}
      </div>
      <div class="l-replicanti-upgrade-row">
        <ReplicantiUpgradeButton :setup="replicantiChanceSetup" />
        <ReplicantiUpgradeButton :setup="replicantiIntervalSetup" />
        <ReplicantiUpgradeButton :setup="maxGalaxySetup" />
      </div>
      <div>
        {{ maxGalaxyNoteBeforeText }}
        <br>
        {{ maxGalaxyNoteAfterText }}
      </div>
      <br><br>
      <ReplicantiGainText />
      <br>
      <ReplicantiGalaxyButton v-if="canSeeGalaxyButton" />
    </template>
  </div>
</template>

<style scoped>
.max-accent {
  color: var(--color-accent);
  text-shadow: 0 0 0.2rem var(--color-reality-dark);
  cursor: default;
}

.modified-cap {
  margin: -0.8rem 0 0.8rem;
  font-weight: bold;
}
</style>
