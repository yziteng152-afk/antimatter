<script>
export default {
  name: "EternityPointsHeader",
  data() {
    return {
      eternityPoints: new Decimal()
    };
  },
  methods: {
    update() {
      this.eternityPoints.copyFrom(Currency.eternityPoints.value.floor());
    }
  }
};
</script>

<template>
  <div class="c-eternity-tab__header">
    {{ t("header.youHave", "You have") }}
    <span class="c-eternity-tab__eternity-points">{{ format(eternityPoints, 2) }}</span>
    {{ t("hdr.eternityPointsUnit", "{0}.", pluralize("Eternity Point", eternityPoints)) }}
  </div>
</template>

<style scoped>

</style>
