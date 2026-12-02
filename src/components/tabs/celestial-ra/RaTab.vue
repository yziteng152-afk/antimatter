<script>
import CelestialQuoteHistory from "@/components/CelestialQuoteHistory";
import RaPet from "./RaPet";
import RaPetRemembranceButton from "./RaPetRemembranceButton";

export default {
  name: "RaTab",
  components: {
    RaPet,
    RaPetRemembranceButton,
    CelestialQuoteHistory
  },
  data() {
    return {
      memoriesPerChunk: 0,
      showReality: false,
      isRaCapped: false,
      totalLevels: 0,
      showRemembrance: false,
      hasRemembrance: false,
      remembranceReq: 0,
      remembranceMult: 1,
      remembranceNerf: 1,
      petWithRemembrance: "",
      isRunning: false,
      memoryBoosts: "",
    };
  },
  computed: {
    laitelaUnlock: () => Laitela.isUnlocked,
    pets() {
      return [
        {
          pet: Ra.pets.teresa,
          scalingUpgradeVisible: () => Ra.unlocks.chargedInfinityUpgrades.isUnlocked,
          scalingUpgradeText: () => this.t("cel2.ra.scaling.teresa",
            "You can Charge {0}.", quantifyInt("Infinity Upgrade", Ra.totalCharges)),
        },
        {
          pet: Ra.pets.effarig,
          scalingUpgradeVisible: () => AlchemyResources.all.filter(r => r.isUnlocked).length > 0,
          scalingUpgradeText: () => {
            const resources = AlchemyResources.all.filter(r => r.isUnlocked).length;
            return this.t("cel2.ra.scaling.unlocked",
              "You have unlocked {0}.", quantifyInt("Alchemy Resource", resources));
          },
        },
        {
          pet: Ra.pets.enslaved,
          scalingUpgradeVisible: () => Ra.unlocks.improvedStoredTime.isUnlocked,
          scalingUpgradeText: () => this.t("cel2.ra.scaling.enslaved",
            "Stored game time {0} and real time +{1} hours",
            formatX(Ra.unlocks.improvedStoredTime.effects.gameTimeAmplification.effectOrDefault(1), 2),
            formatInt(Ra.unlocks.improvedStoredTime.effects.realTimeCap.effectOrDefault(0) / (1000 * 3600))),
        },
        {
          pet: Ra.pets.v,
          scalingUpgradeVisible: () => Ra.unlocks.unlockHardV.isUnlocked,
          scalingUpgradeText: () => {
            const triadCount = Ra.unlocks.unlockHardV.effectOrDefault(0);
            return this.t("cel2.ra.scaling.unlocked",
              "You have unlocked {0}.", quantifyInt("Triad Study", triadCount));
          },
        }
      ];
    },
    petStyle() {
      return {
        color: (this.petWithRemembrance === "")
          ? "white"
          : this.pets.find(pet => pet.pet.name === this.petWithRemembrance).pet.color,
      };
    },
    runButtonClassObject() {
      return {
        "c-ra-run-button__icon": true,
        "c-ra-run-button__icon--running": this.isRunning,
        "c-celestial-run-button--clickable": !this.isDoomed,
        "o-pelle-disabled-pointer": this.isDoomed
      };
    },
    runDescription() {
      return GameDatabase.celestials.descriptions[4].effects().replace(/^\w/u, c => c.toUpperCase()).split("\n");
    },
    memoryDescription() {
      return this.t("cel2.ra.memoryDescription",
        "Within Ra's Reality, Memory Chunks for Celestial Memories " +
        "will be generated based on certain resource amounts.");
    },
    memoryChunkDescription() {
      return this.memoriesPerChunk > 1
        ? this.t("cel2.ra.chunkBaseBoosted",
          "Each Memory Chunk generates a base of one Memory per second, " +
          "which has been increased to {0} per second.",
          quantify("Memory", this.memoriesPerChunk, 2, 3))
        : this.t("cel2.ra.chunkBase",
          "Each Memory Chunk generates a base of one Memory per second.");
    },
    isDoomed: () => Pelle.isDoomed,
  },
  methods: {
    update() {
      this.memoriesPerChunk = Ra.productionPerMemoryChunk;
      this.isRaCapped = Ra.totalPetLevel === 100;
      this.totalLevels = Ra.totalPetLevel;
      this.showRemembrance = Ra.unlocks.effarigUnlock.canBeApplied;
      this.hasRemembrance = Ra.remembrance.isUnlocked;
      this.remembranceReq = Ra.remembrance.requiredLevels;
      this.remembranceMult = Ra.remembrance.multiplier;
      this.remembranceNerf = Ra.remembrance.nerf;
      this.petWithRemembrance = Ra.petWithRemembrance;
      this.isRunning = Ra.isRunning;
      this.memoryBoosts = Ra.memoryBoostResources;
    },
    startRun() {
      if (this.isDoomed) return;
      Modal.celestials.show({ name: this.t("cel2.ra.possessive", "Ra's"), number: 4 });
    },
    toggleMode() {
      Ra.toggleMode();
    }
  },
};
</script>

<template>
  <div class="l-ra-celestial-tab">
    <div class="c-ra-memory-header">
      <CelestialQuoteHistory celestial="ra" />
      <div v-if="!isRaCapped">
        {{ memoryChunkDescription }}
        <br>
        {{ t("cel2.ra.storingNote",
             "Storing real time prevents Memory Chunk generation, but Memories will still be gained normally.") }}
        <span v-if="memoriesPerChunk > 1">
          <br>
          {{ t("cel2.ra.boostedDueTo", "This is being increased due to {0}.", memoryBoosts) }}
        </span>
      </div>
      <div v-else>
        {{ t("cel2.ra.memoriesReturned", "All Memories have been returned.") }}
      </div>
    </div>
    <div>
      {{ t("cel2.ra.hoverHint1", "Mouse-over the icons below the bar to see descriptions of upgrades,") }}
      <br>
      {{ t("cel2.ra.hoverHint2", "and mouse-over") }} <i class="fas fa-question-circle" />
      {{ t("cel2.ra.hoverHint3", "icons for specific resource information.") }}
    </div>
    <div class="l-ra-all-pets-container">
      <RaPet
        v-for="(pet, i) in pets"
        :key="i"
        :pet-config="pet"
      />
    </div>
    <div class="l-ra-non-pets">
      <button class="c-ra-run-button">
        <h2 :class="{ 'o-pelle-disabled': isDoomed }">
          <span v-if="isRunning">{{ t("cel2.ra.inReality", "You are in Ra's Reality") }}</span>
          <span v-else>{{ t("cel2.ra.startReality", "Start Ra's Reality") }}</span>
        </h2>
        <div
          :class="runButtonClassObject"
          @click="startRun"
        >
          <span class="c-ra-run-button__icon__sigil fas fa-sun" />
        </div>
        <span
          v-for="(line, lineId) in runDescription"
          :key="lineId + '-ra-run-desc'"
        >
          {{ line }}
        </span>
        <br>
        <span>
          {{ memoryDescription }}
        </span>
      </button>
      <div
        v-if="showRemembrance && !isRaCapped"
        class="c-ra-remembrance-unlock"
      >
        <h1 :style="petStyle">
          {{ t("cel2.ra.remembrance", "Remembrance") }}
        </h1>
        <span :style="petStyle">
          {{ t("cel2.ra.remembranceDesc",
               "Whichever Celestial has Remembrance will get {0} Memory Chunk gain. The other " +
                 "Celestials will get {1} Memory Chunk gain.",
               formatX(remembranceMult), formatX(remembranceNerf, 1, 1)) }}
        </span>
        <div
          v-if="hasRemembrance"
          class="c-ra-remembrance-unlock-inner"
        >
          <RaPetRemembranceButton
            v-for="(pet, i) in pets"
            :key="i"
            :pet-config="pet"
          />
        </div>
        <div
          v-else
          class="c-ra-remembrance-unlock-inner"
        >
          {{ t("cel2.ra.remembranceUnlock",
               "Unlocked by getting {0} total Celestial Memory levels (you need {1} more)",
               formatInt(remembranceReq), formatInt(remembranceReq - totalLevels)) }}
        </div>
      </div>
    </div>
  </div>
</template>
