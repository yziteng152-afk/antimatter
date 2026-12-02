<script>
export default {
  name: "RealityReminder",
  data() {
    return {
      canReality: false,
      isVisible: false,
      isExpanded: false,
      ecCount: 0,
      missingAchievements: 0,
      unpurchasedDilationUpgrades: 0,
      currLog10EP: 0,
      cheapestLog10TD: 0,
      multEPLog10Cost: 0,
      purchasableTS: 0,
      hasDilated: 0,
      availableCharges: 0,
    };
  },
  computed: {
    suggestions() {
      const arr = [];
      if (this.purchasableTS > 0) {
        arr.push(this.t("real.reminder.moreTS",
          "Purchase more Time Studies ({0} available)", formatInt(this.purchasableTS)));
      }
      if (this.missingAchievements > 0) {
        arr.push(this.t("real.reminder.achievements",
          "Complete the rest of your Achievements ({0} left)", formatInt(this.missingAchievements)));
      }
      if (this.unpurchasedDilationUpgrades > 0) {
        arr.push(this.t("real.reminder.dilationUpgrades",
          "Purchase the remaining Dilation Upgrades ({0} left)", formatInt(this.unpurchasedDilationUpgrades)));
      }
      if (this.currLog10EP > 1.3 * this.cheapestLog10TD) {
        arr.push(this.t("real.reminder.moreTD",
          "Purchase more TDs (cheapest: {0} EP)", format(Decimal.pow10(this.cheapestLog10TD))));
      }
      if (this.currLog10EP > 1.3 * this.multEPLog10Cost) {
        arr.push(this.t("real.reminder.moreEP",
          "Purchase more {0} EP (cost: {1} EP)", formatX(5), format(Decimal.pow10(this.multEPLog10Cost))));
      }
      if (this.ecCount < 60) {
        arr.push(this.t("real.reminder.ecs",
          "Finish the rest of your ECs (Done: {0}/{1})", formatInt(this.ecCount), formatInt(60)));
      }
      if (!this.hasDilated) {
        arr.push(this.t("real.reminder.dilatedEternity", "Perform a Dilated Eternity"));
      }
      if (this.availableCharges > 0) {
        arr.push(this.t("real.reminder.charges",
          "Charge more Infinity Upgrades ({0} available)", formatInt(this.availableCharges)));
      }
      return arr;
    },
    canBeExpanded() {
      return this.canReality && this.suggestions.length !== 0;
    },
    styleObject() {
      const color = (!this.canReality || this.canBeExpanded) ? "var(--color-bad)" : "var(--color-good)";
      // Has both is and canBe in order to force the height back to its minimum size when all suggestions are done
      const height = (this.canBeExpanded && this.isExpanded) ? `${6.5 + 1.5 * this.suggestions.length}rem` : "5rem";
      return {
        color,
        height,
      };
    },
    clickText() {
      return this.isExpanded
        ? this.t("real.reminder.clickCollapse", "(click to collapse)")
        : this.t("real.reminder.clickExpand", "(click to expand)");
    },
    suggestionCountText() {
      return this.suggestions.length === 1
        ? this.t("real.reminder.thingOne", "1 thing")
        : this.t("real.reminder.thingMany", "{0} things", formatInt(this.suggestions.length));
    },
    realityReminderClass() {
      return {
        "c-reality-reminder": true,
        "c-reality-reminder-pointer": this.canBeExpanded,
      };
    },
    dropDownIconClass() {
      return this.isExpanded ? "far fa-minus-square" : "far fa-plus-square";
    }
  },
  created() {
    // Collapsing it after every reality resets the height to its fixed minimum value, stopping screen jitter
    this.on$(GAME_EVENT.REALITY_RESET_AFTER, () => this.isExpanded = false);
  },
  methods: {
    update() {
      this.canReality = TimeStudy.reality.isBought;
      this.isVisible = !isInCelestialReality();
      this.ecCount = EternityChallenges.completions;
      this.missingAchievements = Achievements.preReality.countWhere(a => !a.isUnlocked);
      // Repeatable dilation upgrades don't have isBought, but do have boughtAmount
      this.unpurchasedDilationUpgrades = DilationUpgrade.all
        .countWhere(u => (u.isBought === undefined ? u.boughtAmount === 0 : !u.isBought) && !u.config.pelleOnly);
      this.currLog10EP = player.eternityPoints.log10();
      this.cheapestLog10TD = Math.min(...TimeDimensions.all.map(x => x.cost.log10()));
      this.multEPLog10Cost = EternityUpgrade.epMult.cost.log10();
      this.purchasableTS = NormalTimeStudyState.studies.countWhere(s => s && s.canBeBought && !s.isBought);
      this.hasDilated = Perk.startTP.canBeApplied ? player.dilation.lastEP.gt(0)
        : player.dilation.tachyonParticles.gt(0);
      this.availableCharges = Ra.chargesLeft;
    },
    clicked() {
      if (!this.canBeExpanded) return;
      this.isExpanded = !this.isExpanded;
    },
  }
};
</script>

<template>
  <div
    v-if="isVisible"
    :class="realityReminderClass"
    :style="styleObject"
    @click="clicked"
  >
    <span v-if="!canReality">
      {{ t("real.reminder.needReality", "You still need to unlock Reality in the Time Study Tree.") }}
    </span>
    <span v-else-if="suggestions.length === 0">
      {{ t("real.reminder.ready",
           "Ready to Reality! You have unlocked every available upgrade within this Reality.") }}
    </span>
    <span v-else>
      <i :class="dropDownIconClass" />
      {{ t("real.reminder.havePrefix", "You have {0} you may want to do before Reality.", suggestionCountText) }}
      {{ clickText }}
      <div
        v-if="isExpanded"
        class="l-suggestions"
      >
        <br>
        <div
          v-for="suggestion in suggestions"
          :key="suggestion"
        >
          {{ suggestion }}
        </div>
      </div>
    </span>
  </div>
</template>

<style scoped>
.l-suggestions {
  font-size: 1rem;
}

.c-reality-reminder-pointer {
  cursor: pointer;
}
</style>
