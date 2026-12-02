<script>
export default {
  name: "DilationButton",
  data() {
    return {
      isUnlocked: false,
      isRunning: false,
      hasGain: false,
      requiredForGain: new Decimal(),
      canEternity: false,
      eternityGoal: new Decimal(),
      tachyonGain: new Decimal(),
      remnantRequirement: 0,
      showRequirement: false,
      creditsClosed: false
    };
  },
  computed: {
    disableText() {
      // Doesn't need to be reactive or check strike status; it's always permanent once entered in Doomed
      return Pelle.isDoomed
        ? this.t("et.dilation.disablePermanent", "Dilation is permanent.")
        : this.t("et.dilation.disable", "Disable Dilation.");
    }
  },
  methods: {
    update() {
      this.isUnlocked = PlayerProgress.dilationUnlocked();
      this.isRunning = player.dilation.active;
      this.remnantRequirement = Pelle.remnantRequirementForDilation;
      this.showRequirement = Pelle.isDoomed && !Pelle.canDilateInPelle;
      if (!this.isRunning) return;
      this.canEternity = Player.canEternity;
      // This lets this.hasGain be true even before eternity.
      this.hasGain = getTachyonGain(false).gt(0);
      if (this.canEternity && this.hasGain) {
        this.tachyonGain.copyFrom(getTachyonGain(true));
      } else if (this.hasGain) {
        this.eternityGoal.copyFrom(Player.eternityGoal);
      } else {
        this.requiredForGain.copyFrom(getTachyonReq());
      }
      this.creditsClosed = GameEnd.creditsEverClosed;
    },
    dilate() {
      if (this.creditsClosed) return;
      startDilatedEternityRequest();
    }
  }
};
</script>

<template>
  <button
    class="o-dilation-btn"
    :class="isUnlocked ? 'o-dilation-btn--unlocked' : 'o-dilation-btn--locked'"
    @click="dilate()"
  >
    <span v-if="!isUnlocked">{{ t("et.dilation.unlock", "Purchase the Dilation Study to unlock.") }}</span>
    <span v-else-if="!isRunning">
      {{ t("et.dilation.dilate", "Dilate time.") }}
      <div v-if="showRequirement">
        {{ t("et.dilation.requiresRemnants", "Requires {0} Remnants", format(remnantRequirement, 2)) }}
      </div>
    </span>
    <span v-else-if="canEternity && hasGain">
      {{ disableText }}
      <br>
      {{ t("et.dilation.gain", "Gain {0}.", quantify("Tachyon Particle", tachyonGain, 2, 1)) }}
    </span>
    <span v-else-if="hasGain">
      {{ disableText }}
      <br>
      {{ t("et.dilation.reachEternity",
           "Reach {0} to Eternity and gain Tachyon Particles.",
           quantify("Infinity Point", eternityGoal, 1, 0)) }}
    </span>
    <span v-else>
      {{ disableText }}
      <br>
      {{ t("et.dilation.reachAntimatter",
           "Reach {0} antimatter to gain more Tachyon Particles.", format(requiredForGain, 2, 1)) }}
    </span>
  </button>
</template>

<style scoped>

</style>
