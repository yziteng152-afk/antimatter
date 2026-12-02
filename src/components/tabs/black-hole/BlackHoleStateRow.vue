<script>
export default {
  name: "BlackHoleStateRow",
  props: {
    blackHole: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isUnlocked: false,
      isPermanent: false,
      isActive: false,
      isCharged: false,
      nextChange: "",
      state: "",
    };
  },
  computed: {
    description() {
      return this.blackHole.description(true);
    },
    id() {
      return this.blackHole.id;
    }
  },
  methods: {
    update() {
      const { blackHole } = this;
      this.isUnlocked = blackHole.isUnlocked;
      if (!this.isUnlocked) return;
      this.isPermanent = blackHole.isPermanent;
      this.isActive = blackHole.isActive;
      this.isCharged = blackHole.isCharged;
      this.nextChange = TimeSpan.fromSeconds(blackHole.timeWithPreviousActiveToNextStateChange).toStringShort();
      this.state = blackHole.displayState;
    }
  }
};
</script>

<template>
  <h3 v-if="isUnlocked">
    {{ t("hdr.bh.stateLabel", "{0} State:", description) }}
    <template v-if="isPermanent">
      {{ t("hdr.bh.permanentlyActive", "Permanently Active") }}
    </template>
    <template v-else-if="isActive">
      {{ t("hdr.bh.activeRemaining", "Active ({0} remaining)", nextChange) }}
    </template>
    <template v-else-if="id === 2 && isCharged">
      {{ t("hdr.bh.charged", "Charged (Activates with Black Hole 1, {0} remaining)", nextChange) }}
    </template>
    <template v-else>
      {{ t("hdr.bh.inactiveIn", "Inactive (Activation in {0})", nextChange) }}
    </template>
  </h3>
</template>

<style scoped>

</style>
