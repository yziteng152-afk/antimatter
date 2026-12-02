<script>
export default {
  name: "SingularityPane",
  data() {
    return {
      darkEnergy: 0,
      darkEnergyGainPerSecond: 0,
      singularities: 0,
      singularityCapIncreases: 0,
      canPerformSingularity: false,
      unlockedBulkSingularity: false,
      singularityCap: 0,
      baseTimeToSingularity: 0,
      currentTimeToSingularity: 0,
      extraTimeAfterSingularity: 0,
      singularitiesGained: 0,
      autoSingularityFactor: 0,
      perStepFactor: 0,
      isAutoEnabled: false,
      hasAutoSingularity: false,
      nextLowerStep: 0,
      willCondenseOnDecrease: false,
    };
  },
  computed: {
    isDoomed: () => Pelle.isDoomed,
    singularityFormText() {
      if (this.canPerformSingularity) {
        return this.singularitiesGained === 1
          ? this.t("cel2.laitela.sing.condenseOne", "Condense all Dark Energy into a Singularity")
          : this.t("cel2.laitela.sing.condenseMany", "Condense all Dark Energy into {0}",
            quantify("Singularity", this.singularitiesGained, 2));
      }
      return this.singularitiesGained === 1
        ? this.t("cel2.laitela.sing.reachOne",
          "Reach {0} Dark Energy to condense all Dark Energy into a Singularity", format(this.singularityCap))
        : this.t("cel2.laitela.sing.reachMany",
          "Reach {0} Dark Energy to condense all Dark Energy into {1}",
          format(this.singularityCap), quantify("Singularity", this.singularitiesGained, 2));
    },
    singularityWaitText() {
      let singularityTime = this.currentTimeToSingularity;
      if (this.canPerformSingularity) {
        singularityTime += this.extraTimeAfterSingularity;
        if (!this.isAutoEnabled) return "";
        return singularityTime > 0
          ? this.t("cel2.laitela.sing.autoCondensing", "(Auto-condensing in {0})",
            TimeSpan.fromSeconds(singularityTime).toStringShort())
          : this.t("cel2.laitela.sing.immediateAuto", "(Will immediately auto-condense)");
      }
      return this.t("cel2.laitela.sing.enough", "(Enough Dark Energy in {0})",
        TimeSpan.fromSeconds(singularityTime).toStringShort());
    },
    baseSingularityTime() {
      return TimeSpan.fromSeconds(this.baseTimeToSingularity).toStringShort();
    },
    additionalSingularityTime() {
      return TimeSpan.fromSeconds(this.extraTimeAfterSingularity).toStringShort();
    },
    totalCondenseTime() {
      return this.hasAutoSingularity
        ? this.t("cel2.laitela.sing.totalTimeAuto", "Total time to (auto-)condense: {0}", this.baseSingularityTime)
        : this.t("cel2.laitela.sing.totalTimeManual", "Total time to condense: {0}", this.baseSingularityTime);
    },
    manualRateText() {
      return this.hasAutoSingularity && this.autoSingularityFactor !== 1
        ? this.t("cel2.laitela.sing.manualGainRate", "Manual Singularity gain rate: {0}", this.manualSingularityRate)
        : this.t("cel2.laitela.sing.gainRate", "Singularity gain rate: {0}", this.manualSingularityRate);
    },
    manualSingularityRate() {
      const totalTime = this.baseTimeToSingularity;
      return this.formatRate(this.singularitiesGained / totalTime);
    },
    autoSingularityRate() {
      if (this.hasAutoSingularity && !this.isAutoEnabled) {
        return this.t("cel2.laitela.autoSingOff", "Auto-Singularity is OFF");
      }
      const totalTime = this.baseTimeToSingularity + this.extraTimeAfterSingularity;
      return this.formatRate(this.singularitiesGained / totalTime);
    },
    decreaseTooltip() {
      if (this.singularityCapIncreases === 0) {
        return this.t("cel2.laitela.sing.cantDecrease", "You cannot decrease the cap any further!");
      }
      const singularities = this.singularitiesGained / this.perStepFactor;
      return this.willCondenseOnDecrease
        ? this.t("cel2.laitela.sing.autoDecrease",
          "Decreasing the cap will immediately auto-condense for {0}!",
          quantify("Singularity", singularities, 2))
        : null;
    },
    increaseTooltip() {
      return this.singularityCapIncreases >= 50
        ? this.t("cel2.laitela.sing.cantIncrease", "You cannot increase the cap any further!")
        : null;
    }
  },
  methods: {
    update() {
      const laitela = player.celestials.laitela;
      this.darkEnergy = Currency.darkEnergy.value;
      this.darkEnergyGainPerSecond = Currency.darkEnergy.productionPerSecond;
      this.singularities = Currency.singularities.value;
      this.singularityCapIncreases = laitela.singularityCapIncreases;
      this.canPerformSingularity = Singularity.capIsReached;
      this.unlockedBulkSingularity = Currency.singularities.gte(10);
      this.singularityCap = Singularity.cap;
      this.baseTimeToSingularity = Singularity.timePerCondense;
      this.currentTimeToSingularity = Singularity.timeUntilCap;
      this.extraTimeAfterSingularity = Singularity.timeDelayFromAuto;
      this.singularitiesGained = Singularity.singularitiesGained;
      this.autoSingularityFactor = SingularityMilestone.autoCondense.effectOrDefault(Infinity);
      this.perStepFactor = Singularity.gainPerCapIncrease;
      this.isAutoEnabled = player.auto.singularity.isActive && SingularityMilestone.autoCondense.canBeApplied;
      this.hasAutoSingularity = Number.isFinite(this.autoSingularityFactor);
      this.nextLowerStep = this.singularityCap * this.autoSingularityFactor / 10;
      this.willCondenseOnDecrease = this.isAutoEnabled && this.darkEnergy > this.nextLowerStep;
    },
    doSingularity() {
      Singularity.perform();
    },
    increaseCap() {
      Singularity.increaseCap();
    },
    decreaseCap() {
      Singularity.decreaseCap();
    },
    formatRate(rate) {
      if (rate < 1 / 60) return this.t("cel2.laitela.rate.hour", "{0} per hour", format(3600 * rate, 2, 3));
      if (rate < 1) return this.t("cel2.laitela.rate.minute", "{0} per minute", format(60 * rate, 2, 3));
      return this.t("cel2.laitela.rate.second", "{0} per second", format(rate, 2, 3));
    },
    condenseClassObject() {
      return {
        "c-laitela-singularity": true,
        "c-laitela-singularity--active": this.canPerformSingularity && !this.isDoomed,
        "o-pelle-disabled": this.isDoomed,
        "o-pelle-disabled-pointer": this.isDoomed,
      };
    }
  }
};
</script>

<template>
  <div class="c-laitela-singularity-container">
    <div>
      <h2>
        {{ t("cel2.laitela.sing.youHave", "You have {0}", quantify("Singularity", singularities, 2)) }}
      </h2>
      <button
        :class="condenseClassObject()"
        @click="doSingularity"
      >
        <h2>
          {{ singularityFormText }}
        </h2>
        <br v-if="singularityWaitText !== ''">
        <h2>
          {{ singularityWaitText }}
        </h2>
      </button>
    </div>
    <div v-if="singularities !== 0">
      <div class="o-laitela-matter-amount">
        {{ t("cel2.laitela.sing.darkEnergyLine", "You have {0} Dark Energy. (+{1}/s)",
             format(darkEnergy, 2, 4), format(darkEnergyGainPerSecond, 2, 4)) }}
      </div>
      <div v-if="unlockedBulkSingularity">
        <button
          class="c-laitela-singularity__cap-control"
          :class="{ 'c-laitela-singularity__cap-control--available' : singularityCapIncreases > 0 }"
          :ach-tooltip="decreaseTooltip"
          @click="decreaseCap"
        >
          {{ t("cel2.laitela.sing.decreaseCap", "Decrease Singularity cap.") }}
        </button>
        <button
          class="c-laitela-singularity__cap-control"
          :class="{ 'c-laitela-singularity__cap-control--available' : singularityCapIncreases < 50 }"
          :ach-tooltip="increaseTooltip"
          @click="increaseCap"
        >
          {{ t("cel2.laitela.sing.increaseCap", "Increase Singularity cap.") }}
        </button>
        <br>
        {{ t("cel2.laitela.sing.stepCost", "Each step increases the required Dark Energy by {0},", formatX(10)) }}
        <br>
        {{ t("cel2.laitela.sing.stepGain", "but also increases gained Singularities by {0}.", formatX(perStepFactor)) }}
      </div>
      <div v-else>
        <br>
        {{ t("cel2.laitela.sing.reachBulk", "Reach {0} Singularities", format(10)) }}
        <br>
        {{ t("cel2.laitela.sing.unlockBulk", "to unlock Bulk Singularities.") }}
        <br>
      </div>
      <br>
      {{ totalCondenseTime }}
      <span v-if="hasAutoSingularity && autoSingularityFactor !== 1">
        (+{{ additionalSingularityTime }})
      </span>
      <br>
      {{ manualRateText }}
      <br>
      <span v-if="hasAutoSingularity && autoSingularityFactor !== 1">
        {{ t("cel2.laitela.sing.autoGainRate", "Automatic Singularity gain rate: {0}", autoSingularityRate) }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.c-laitela-singularity__cap-control {
  margin: 0 0.3rem 1rem;
}
</style>
