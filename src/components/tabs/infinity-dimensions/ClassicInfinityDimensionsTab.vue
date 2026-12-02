<script>
import InfinityDimensionRow from "./ClassicInfinityDimensionRow";
import PrimaryButton from "@/components/PrimaryButton";

export default {
  name: "ClassicInfinityDimensionsTab",
  components: {
    PrimaryButton,
    InfinityDimensionRow
  },
  data() {
    return {
      infinityPower: new Decimal(0),
      dimMultiplier: new Decimal(0),
      powerPerSecond: new Decimal(0),
      incomeType: "",
      isEC8Running: false,
      EC8PurchasesLeft: 0,
      isEC9Running: false,
      isEnslavedRunning: false,
      isAnyAutobuyerUnlocked: false,
      conversionRate: 0,
      nextDimCapIncrease: 0,
      tesseractCost: new Decimal(0),
      totalDimCap: 0,
      canBuyTesseract: false,
      enslavedCompleted: false,
      boughtTesseracts: 0,
      extraTesseracts: 0,
      creditsClosed: false,
      showLockedDimCostNote: true,
    };
  },
  computed: {
    ec8PurchasesText() {
      return this.t("infdim.ec8PurchasesLeft", "You have {0} left within Eternity Challenge 8.",
        quantifyInt("purchase", this.EC8PurchasesLeft), formatInt(this.EC8PurchasesLeft));
    },
    tesseractCountString() {
      const extra = this.extraTesseracts > 0 ? ` + ${format(this.extraTesseracts, 2, 2)}` : "";
      return `${formatInt(this.boughtTesseracts)}${extra}`;
    },
  },
  methods: {
    update() {
      this.showLockedDimCostNote = !InfinityDimension(8).isUnlocked;
      this.isEC9Running = EternityChallenge(9).isRunning;
      this.infinityPower.copyFrom(Currency.infinityPower);
      this.conversionRate = InfinityDimensions.powerConversionRate;
      if (this.isEC9Running) {
        this.dimMultiplier.copyFrom(Decimal.pow(Math.max(this.infinityPower.log2(), 1), 4).max(1));
      } else {
        this.dimMultiplier.copyFrom(this.infinityPower.pow(this.conversionRate).max(1));
      }
      this.powerPerSecond.copyFrom(InfinityDimension(1).productionPerRealSecond);
      this.incomeType = EternityChallenge(7).isRunning
        ? this.t("infdim.income.seventhDimensions", "Seventh Dimensions")
        : this.t("infdim.income.infinityPower", "Infinity Power");
      this.isEC8Running = EternityChallenge(8).isRunning;
      if (this.isEC8Running) {
        this.EC8PurchasesLeft = player.eterc8ids;
      }
      this.isEnslavedRunning = Enslaved.isRunning;
      this.isAnyAutobuyerUnlocked = Autobuyer.infinityDimension(1).isUnlocked;
      this.nextDimCapIncrease = Tesseracts.nextTesseractIncrease;
      this.tesseractCost.copyFrom(Tesseracts.nextCost);
      this.totalDimCap = InfinityDimensions.totalDimCap;
      this.canBuyTesseract = Tesseracts.canBuyTesseract;
      this.enslavedCompleted = Enslaved.isCompleted;
      this.boughtTesseracts = Tesseracts.bought;
      this.extraTesseracts = Tesseracts.extra;
      this.creditsClosed = GameEnd.creditsEverClosed;
    },
    maxAll() {
      InfinityDimensions.buyMax();
    },
    toggleAllAutobuyers() {
      toggleAllInfDims();
    },
    buyTesseract() {
      Tesseracts.buyTesseract();
    }
  }
};
</script>

<template>
  <div class="l-infinity-dim-tab">
    <div class="c-subtab-option-container">
      <PrimaryButton
        v-if="!isEC8Running"
        class="o-primary-btn--subtab-option"
        @click="maxAll"
      >
        {{ t("infdim.maxAll", "Max all") }}
      </PrimaryButton>
      <PrimaryButton
        v-if="isAnyAutobuyerUnlocked && !isEC8Running"
        class="o-primary-btn--subtab-option"
        @click="toggleAllAutobuyers"
      >
        {{ t("infdim.toggleAllAutobuyers", "Toggle all autobuyers") }}
      </PrimaryButton>
    </div>
    <div>
      <p>
        {{ t("infdim.youHave", "You have") }}
        <span class="c-infinity-dim-description__accent">{{ format(infinityPower, 2, 1) }}</span>
        {{ t("infdim.infinityPowerComma", "Infinity Power,") }}
        <br>
        <span v-if="!isEC9Running">
          {{ t("infdim.increasedBy", "increased by") }}
          <span class="c-infinity-dim-description__accent">{{ formatPow(conversionRate, 2, 3) }}</span>
        </span>
        <span v-else>
          {{ t("infdim.translated", "translated") }}
        </span>
        {{ t("infdim.toA", "to a") }}
        <span class="c-infinity-dim-description__accent">{{ formatX(dimMultiplier, 2, 1) }}</span>
        {{ t("infdim.multiplierOnAll", "multiplier on all") }}
        <span v-if="!isEC9Running">{{ t("infdim.antimatterDimensions", "Antimatter Dimensions.") }}</span>
        <span v-else>{{ t("infdim.timeDimensionsEC9", "Time Dimensions due to Eternity Challenge 9.") }}</span>
      </p>
    </div>
    <div
      v-if="enslavedCompleted"
      class="l-infinity-dim-tab__enslaved-reward-container"
    >
      <button
        class="c-infinity-dim-tab__tesseract-button"
        :class="{
          'c-infinity-dim-tab__tesseract-button--disabled': !canBuyTesseract,
          'o-pelle-disabled-pointer': creditsClosed
        }"
        @click="buyTesseract"
      >
        <p>
          {{ t("infdim.buyTesseract", "Buy a Tesseract ({0})", tesseractCountString) }}
        </p>
        <p>
          {{ t("infdim.tesseractCapIncrease", "Increase Infinity Dimension caps by {0}",
               format(nextDimCapIncrease, 2)) }}
        </p>
        <p><b>{{ t("infdim.tesseractCost", "Costs: {0} IP", format(tesseractCost)) }}</b></p>
      </button>
    </div>
    <div v-if="isEnslavedRunning">
      {{ t("infdim.enslavedSinglePurchase", "All Infinity Dimensions are limited to a single purchase.") }}
    </div>
    <div v-else>
      {{
        t("infdim.dimCapNote",
          "All Infinity Dimensions except for the 8th are limited to a maximum of {0} purchases each.",
          format(totalDimCap, 2))
      }}
    </div>
    <div>
      {{ t("infdim.gettingPerSecond", "You are getting {0} {1} per second.",
           format(powerPerSecond, 2, 0), incomeType) }}
    </div>
    <b
      v-if="isEC8Running"
      class="l-infinity-dim-tab__ec8-purchases"
    >
      {{ ec8PurchasesText }}
    </b>
    <div class="l-dimensions-container">
      <InfinityDimensionRow
        v-for="tier in 8"
        :key="tier"
        :tier="tier"
      />
    </div>
    <div v-if="showLockedDimCostNote">
      {{ t("infdim.shiftCostNote", "Hold shift to see the Infinity Point cost for locked Infinity Dimensions.") }}
    </div>
  </div>
</template>
