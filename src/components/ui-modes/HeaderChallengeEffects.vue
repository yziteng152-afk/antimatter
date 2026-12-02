<script>
export default {
  name: "HeaderChallengeEffects",
  data() {
    return {
      isInMatterChallenge: false,
      matter: new Decimal(0),
      isChallengePowerVisible: false,
      challengePower: "",
      isInEffarig: false,
      effarigMultNerfText: "",
      effarigTickNerfText: "",
      isInLaitela: false,
      laitelaTimer: 0,
      laitelaEntropy: "",
      waitingforHint: false,
      enslavedTimer: "",
    };
  },
  computed: {
    enslavedText() {
      return this.t("hdr.challenge.enslavedHelp",
        "{0} are helping you look for cracks in their Reality - they can give you some advice in {1}",
        this.tr(Enslaved.displayName), this.enslavedTimer);
    }
  },
  methods: {
    update() {
      this.isInMatterChallenge = Player.isInMatterChallenge;
      if (this.isInMatterChallenge) {
        this.matter.copyFrom(Currency.matter);
      }
      this.updateChallengePower();

      this.isInEffarig = Effarig.isRunning;
      if (this.isInEffarig) {
        this.effarigMultNerfText = `${formatPow(0.25 + 0.25 * Effarig.nerfFactor(Currency.infinityPower.value), 0, 5)}`;
        this.effarigTickNerfText = `${formatPow(0.7 + 0.1 * Effarig.nerfFactor(Currency.timeShards.value), 0, 5)}`;
      }
      this.isInLaitela = Laitela.isRunning;
      if (this.isInLaitela) {
        if (player.celestials.laitela.entropy > 0) {
          this.laitelaEntropy = `${formatPercents(player.celestials.laitela.entropy, 2, 2)}`;
          this.laitelaTimer = Time.thisRealityRealTime.toStringShort();
        } else {
          this.laitelaEntropy = `${formatPercents(1, 2, 2)}`;
          this.laitelaTimer = TimeSpan.fromSeconds(player.celestials.laitela.thisCompletion).toStringShort();
        }
      }

      this.waitingforHint = Enslaved.canTickHintTimer;
      const rawMsUntilHints = 5 * 3600 * 1000 - player.celestials.enslaved.hintUnlockProgress;
      this.enslavedTimer = TimeSpan.fromMilliseconds(rawMsUntilHints / (Enslaved.isRunning ? 1 : 0.4))
        .toStringShort();
    },
    updateChallengePower() {
      const isC2Running = NormalChallenge(2).isRunning;
      const isC3Running = NormalChallenge(3).isRunning;
      const isIC6Running = InfinityChallenge(6).isRunning;
      const isIC8Running = InfinityChallenge(8).isRunning;
      const isChallengePowerVisible = isC2Running || isC3Running || isIC6Running || isIC8Running;
      this.isChallengePowerVisible = isChallengePowerVisible;
      if (isChallengePowerVisible) {
        const powerArray = [];
        if (isC2Running) {
          powerArray.push(this.t("hdr.challenge.production", "Production: {0}",
            formatPercents(player.chall2Pow, 2, 2)));
        }
        if (isC3Running) {
          powerArray.push(this.t("hdr.challenge.firstDimension", "First dimension: {0}",
            formatX(player.chall3Pow, 3, 4)));
        }
        if (isIC6Running) {
          powerArray.push(this.t("hdr.challenge.matterAD", "Matter: Antimatter Dimensions / {0}",
            format(new Decimal(1).timesEffectOf(InfinityChallenge(6)), 2, 2)));
        }
        if (isIC8Running) {
          powerArray.push(this.t("hdr.challenge.productionDiv", "Production: / {0}",
            format(new Decimal(1).timesEffectOf(InfinityChallenge(8)).reciprocal(), 2, 2)));
        }
        this.challengePower = powerArray.join(this.t("hdr.challenge.separator", ", "));
      }
    },
  },
};
</script>

<template>
  <div>
    <div v-if="waitingforHint">
      {{ enslavedText }}
    </div>
    <div v-if="isInEffarig">
      {{ t("hdr.challenge.dilatedMultipliers", "Game speed and multipliers are Dilated {0}", effarigMultNerfText) }}
      <br>
      {{ t("hdr.challenge.dilatedTickspeed", "Tickspeed is Dilated {0}", effarigTickNerfText) }}
    </div>
    <div v-if="isInLaitela">
      {{ t("hdr.challenge.entropy", "Entropy: {0} ({1})", laitelaEntropy, laitelaTimer) }}
    </div>
    <div v-if="isInMatterChallenge">
      {{ t("hdr.challenge.matter", "There is {0} matter.", format(matter, 2, 1)) }}
    </div>
    <div v-if="isChallengePowerVisible">
      {{ challengePower }}
    </div>
  </div>
</template>

<style scoped>

</style>
