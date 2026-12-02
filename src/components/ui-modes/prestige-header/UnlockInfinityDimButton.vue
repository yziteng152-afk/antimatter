<script>
export default {
  name: "UnlockInfinityDimButton",
  data() {
    return {
      isVisible: false,
      canUnlock: false,
      hasIPUnlock: true,
      amRequirement: new Decimal(0),
      ipRequirement: 0,
    };
  },
  computed: {
    text() {
      const dimensionText = this.t("hdr.idUnlock.dimension", "a new {0}.",
        this.hasIPUnlock
          ? this.t("hdr.idUnlock.type", "type of Dimension")
          : this.t("hdr.idUnlock.infinityDimension", "Infinity Dimension"));
      if (this.canUnlock) {
        return this.t("hdr.idUnlock.unlock", "Unlock {0}", dimensionText);
      }
      const amDisplay = format(this.amRequirement);
      const ipDisplay = format(this.ipRequirement);
      if (this.hasIPUnlock) {
        return this.t("hdr.idUnlock.reachBoth",
          "Reach {0} Infinity Points and {1} antimatter to unlock {2}",
          ipDisplay, amDisplay, dimensionText);
      }
      return this.t("hdr.idUnlock.reachAM", "Reach {0} antimatter to unlock {1}", amDisplay, dimensionText);
    },
    buttonClassObject() {
      return {
        "o-prestige-button": true,
        "o-infinity-button": true,
        "o-infinity-button--unavailable": !this.canUnlock
      };
    },
  },
  methods: {
    update() {
      this.isVisible = player.break && !InfinityDimension(8).isUnlocked && !Player.canEternity &&
        !EternityMilestone.autoUnlockID.isReached;
      if (!this.isVisible) return;
      const nextDimension = InfinityDimensions.next();
      this.canUnlock = nextDimension.canUnlock;
      this.hasIPUnlock = nextDimension.hasIPUnlock;
      this.amRequirement = nextDimension.amRequirement;
      this.ipRequirement = nextDimension.ipRequirement;
    },
    tryUnlockNextInfinityDimension() {
      InfinityDimensions.unlockNext();
    }
  },
};
</script>

<template>
  <button
    v-if="isVisible"
    :class="buttonClassObject"
    @click="tryUnlockNextInfinityDimension"
  >
    {{ text }}
  </button>
</template>

<style scoped>

</style>
