<script>
import PrimaryButton from "@/components/PrimaryButton";
import TimeDimensionRow from "./ClassicTimeDimensionRow";

export default {
  name: "ClassicTimeDimensionsTab",
  components: {
    PrimaryButton,
    TimeDimensionRow
  },
  data() {
    return {
      totalUpgrades: 0,
      multPerTickspeed: 0,
      tickspeedSoftcap: 0,
      timeShards: new Decimal(0),
      upgradeThreshold: new Decimal(0),
      shardsPerSecond: new Decimal(0),
      incomeType: "",
      areAutobuyersUnlocked: false,
      showLockedDimCostNote: true,
    };
  },
  computed: {
    costIncreases: () => TimeDimension(1).costIncreaseThresholds,
    gainedText() {
      return this.t("tdim.gained",
        "You have gained <span class=\"c-time-dim-description__accent\">{0}</span> Tickspeed upgrades from " +
        "<span class=\"c-time-dim-description__accent\">{1}</span> Time Shards.",
        formatInt(this.totalUpgrades), format(this.timeShards, 2, 1));
    },
    nextUpgradeText() {
      return this.t("tdim.nextUpgrade",
        "Next Tickspeed upgrade at <span class=\"c-time-dim-description__accent\">{0}</span>, increasing by " +
        "<span class=\"c-time-dim-description__accent\">{1}</span> per Tickspeed upgrade gained.",
        format(this.upgradeThreshold, 2, 1), formatX(this.multPerTickspeed, 2, 2));
    },
  },
  methods: {
    update() {
      this.showLockedDimCostNote = !TimeDimension(8).isUnlocked && player.realities >= 1;
      this.totalUpgrades = player.totalTickGained;
      this.multPerTickspeed = FreeTickspeed.multToNext;
      this.tickspeedSoftcap = FreeTickspeed.softcap;
      this.timeShards.copyFrom(Currency.timeShards);
      this.upgradeThreshold.copyFrom(FreeTickspeed.fromShards(Currency.timeShards.value).nextShards);
      this.shardsPerSecond.copyFrom(TimeDimension(1).productionPerRealSecond);
      this.incomeType = EternityChallenge(7).isRunning
        ? this.t("tdim.incomeType.eighthID", "Eighth Infinity Dimensions")
        : this.t("tdim.incomeType.timeShards", "Time Shards");
      this.areAutobuyersUnlocked = Autobuyer.timeDimension(1).isUnlocked;
    },
    maxAll() {
      tryUnlockTimeDimensions();
      maxAllTimeDimensions();
    },
    toggleAllAutobuyers() {
      toggleAllTimeDims();
    }
  }
};
</script>

<template>
  <div class="l-time-dim-tab l-centered-vertical-tab">
    <div class="c-subtab-option-container">
      <PrimaryButton
        class="o-primary-btn--subtab-option"
        @click="maxAll"
      >
        {{ t("tdim.maxAll", "Max all") }}
      </PrimaryButton>
      <PrimaryButton
        v-if="areAutobuyersUnlocked"
        class="o-primary-btn--subtab-option"
        @click="toggleAllAutobuyers"
      >
        {{ t("tdim.toggleAutobuyers", "Toggle all autobuyers") }}
      </PrimaryButton>
    </div>
    <div>
      <p v-html="gainedText" />
      <p v-html="nextUpgradeText" />
    </div>
    <div>
      {{ t("tdim.softcap",
           "The amount each additional upgrade requires will start increasing above " +
             "{0} Tickspeed upgrades.",
           formatInt(tickspeedSoftcap)) }}
    </div>
    <div>
      {{ t("tdim.income", "You are getting {0} {1} per second.",
           format(shardsPerSecond, 2, 0), incomeType) }}
    </div>
    <div class="l-dimensions-container">
      <TimeDimensionRow
        v-for="tier in 8"
        :key="tier"
        :tier="tier"
        :are-autobuyers-unlocked="areAutobuyersUnlocked"
      />
    </div>
    <div>
      {{ t("tdim.costJumps",
           "Time Dimension costs jump at {0} and {1} Eternity Points, and costs increase much faster " +
             "after {2} Eternity Points.",
           format(costIncreases[0], 2, 2), format(costIncreases[1]), format(costIncreases[2])) }}
      <br>
      <div v-if="showLockedDimCostNote">
        {{ t("tdim.shiftHint", "Hold shift to see the Eternity Point cost for locked Time Dimensions.") }}
      </div>
      {{ t("tdim.eighthCap",
           "Any 8th Time Dimensions purchased above {0} will not further increase the multiplier.", format(1e8)) }}
    </div>
  </div>
</template>
