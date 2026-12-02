<script>
export default {
  name: "AnnihilationButton",
  data() {
    return {
      darkMatter: new Decimal(0),
      darkMatterMult: 0,
      darkMatterMultGain: 0,
      autobuyerUnlocked: false,
      annihilationButtonVisible: false,
      matterRequirement: 0,
      darkMatterMultRatio: 0,
      autoAnnihilationInput: player.auto.annihilation.multiplier,
      isEnabled: true,
    };
  },
  computed: {
    annihilationInputStyle() {
      return { "background-color": this.isEnabled ? "" : "var(--color-bad)" };
    },
    annihilationResetAddText() {
      return this.t("cel2.laitela.annihilationResetAdd",
        "Annihilation will reset your Dark Matter and Dark Matter Dimension amounts, but also add " +
        "<b>{0}</b> to your Annihilation multiplier.", `+${format(this.darkMatterMultGain, 2, 2)}`);
    },
    annihilationResetPermanentText() {
      return this.t("cel2.laitela.annihilationResetPermanent",
        "Annihilation will reset your Dark Matter and Dark Matter Dimension amounts, but will give a permanent " +
        "multiplier of <b>{0}</b> to all Dark Matter Dimensions.",
        formatX(1 + this.darkMatterMultGain, 2, 2));
    },
    currentMultText() {
      return this.t("cel2.laitela.currentMult",
        "Current multiplier to all Dark Matter Dimensions: <b>{0}</b>", formatX(this.darkMatterMult, 2, 2));
    },
    prevMultText() {
      return this.t("cel2.laitela.prevMult",
        "(<b>{0}</b> from previous multiplier)", formatX(this.darkMatterMultRatio, 2, 2));
    },
  },
  methods: {
    update() {
      this.darkMatter.copyFrom(Currency.darkMatter);
      this.darkMatterMult = Laitela.darkMatterMult;
      this.darkMatterMultGain = Laitela.darkMatterMultGain;
      this.autobuyerUnlocked = Autobuyer.annihilation.isUnlocked;
      this.annihilationButtonVisible = Laitela.canAnnihilate || this.autobuyerUnlocked;
      this.matterRequirement = Laitela.annihilationDMRequirement;
      this.darkMatterMultRatio = Laitela.darkMatterMultRatio;
      this.isEnabled = player.auto.annihilation.isActive;
    },
    annihilate() {
      Laitela.annihilate();
    },
    handleAutoAnnihilationInputChange() {
      const float = parseFloat(this.autoAnnihilationInput);
      if (isNaN(float)) {
        this.autoAnnihilationInput = player.auto.annihilation.multiplier;
      } else {
        player.auto.annihilation.multiplier = float;
      }
    }
  }
};
</script>

<template>
  <div class="l-laitela-annihilation-container">
    <button
      v-if="darkMatter.lt(matterRequirement)"
      class="l-laitela-annihilation-button"
    >
      {{ t("cel2.laitela.annihilationRequires", "Annihilation requires {0} Dark Matter",
           format(matterRequirement, 2)) }}
    </button>
    <button
      v-else
      class="l-laitela-annihilation-button c-laitela-annihilation-button"
      @click="annihilate"
    >
      <b>{{ t("cel2.laitela.annihilate", "Annihilate your Dark Matter Dimensions") }}</b>
    </button>
    <br>
    <br>
    <span v-if="darkMatterMult > 1">
      <span v-html="currentMultText" />
      <br>
      <br>
      <span v-html="annihilationResetAddText" />
      <br>
      <span v-html="prevMultText" />
      <span v-if="autobuyerUnlocked">
        <br>
        <br>
        {{ t("cel2.laitela.autoAnnihilate1", "Auto-Annihilate when adding") }}
        <input
          v-model="autoAnnihilationInput"
          type="text"
          :style="annihilationInputStyle"
          class="c-small-autobuyer-input c-laitela-annihilation-input"
          @change="handleAutoAnnihilationInputChange()"
        >
        {{ t("cel2.laitela.autoAnnihilate2", "to the multiplier.") }}
      </span>
    </span>
    <span v-else>
      <span v-html="annihilationResetPermanentText" />
    </span>
  </div>
</template>
