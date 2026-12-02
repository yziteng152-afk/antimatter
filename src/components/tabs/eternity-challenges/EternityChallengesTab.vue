<script>
import ChallengeGrid from "@/components/ChallengeGrid";
import ChallengeTabHeader from "@/components/ChallengeTabHeader";
import EternityChallengeBox from "./EternityChallengeBox";

export default {
  name: "EternityChallengesTab",
  components: {
    ChallengeTabHeader,
    ChallengeGrid,
    EternityChallengeBox
  },
  data() {
    return {
      unlockedCount: 0,
      showAllChallenges: false,
      autoEC: false,
      isAutoECVisible: false,
      hasUpgradeLock: false,
      remainingECTiers: 0,
      untilNextEC: TimeSpan.zero,
      untilAllEC: TimeSpan.zero,
      hasECR: false,
    };
  },
  computed: {
    challenges() {
      return EternityChallenges.all;
    },
    upgradeLockNameText() {
      return RealityUpgrade(12).isLockingMechanics
        ? RealityUpgrade(12).name
        : ImaginaryUpgrade(15).name;
    },
    nextECText() {
      return this.untilNextEC.totalMilliseconds === 0 && !this.autoEC
        ? this.t("ts.ecTab.immediately", "Immediately upon unpausing")
        : this.t("ts.ecTab.realTime", "{0} (real time)", this.untilNextEC);
    },
    allECText() {
      return this.untilAllEC.totalMilliseconds === 0 && !this.autoEC
        ? this.t("ts.ecTab.immediately", "Immediately upon unpausing")
        : this.t("ts.ecTab.after", "After {0} (real time)", this.untilAllEC);
    }
  },
  methods: {
    update() {
      this.showAllChallenges = player.options.showAllChallenges;
      this.unlockedCount = EternityChallenges.all
        .filter(this.isChallengeVisible)
        .length;
      this.isAutoECVisible = Perk.autocompleteEC1.canBeApplied;
      this.autoEC = player.reality.autoEC;
      const shouldPreventEC7 = TimeDimension(1).amount.gt(0);
      this.hasUpgradeLock = RealityUpgrade(12).isLockingMechanics ||
        (ImaginaryUpgrade(15).isLockingMechanics && shouldPreventEC7 &&
          !Array.range(1, 6).some(ec => !EternityChallenge(ec).isFullyCompleted));
      const remainingCompletions = EternityChallenges.remainingCompletions;
      this.remainingECTiers = remainingCompletions;
      if (remainingCompletions !== 0) {
        const autoECInterval = EternityChallenges.autoComplete.interval;
        const untilNextEC = Math.max(autoECInterval - player.reality.lastAutoEC, 0);
        this.untilNextEC.setFrom(untilNextEC);
        this.untilAllEC.setFrom(untilNextEC + (autoECInterval * (remainingCompletions - 1)));
      }
      this.hasECR = Perk.studyECRequirement.isBought;
    },
    isChallengeVisible(challenge) {
      return challenge.completions > 0 || challenge.isUnlocked || challenge.hasUnlocked ||
        (this.showAllChallenges && PlayerProgress.realityUnlocked());
    }
  }
};
</script>

<template>
  <div class="l-challenges-tab">
    <ChallengeTabHeader />
    <div v-if="isAutoECVisible">
      {{
        t("ts.ecTab.autoInfo",
          "Eternity Challenges are automatically completed sequentially, requiring all previous " +
            "Eternity Challenges to be fully completed before any progress is made.")
      }}
    </div>
    <div
      v-if="isAutoECVisible && remainingECTiers > 0"
      class="c-challenges-tab__auto-ec-info l-challenges-tab__auto-ec-info"
    >
      <div class="l-challenges-tab__auto-ec-timers">
        <span
          v-if="hasUpgradeLock"
          class="l-emphasis"
        >
          {{
            t("ts.ecTab.lock",
              'Auto EC is currently disabled because of the "{0}" upgrade requirement lock.',
              tr(upgradeLockNameText))
          }}
        </span>
        <span v-if="remainingECTiers > 0">
          {{ t("ts.ecTab.nextAuto", "Next Auto Eternity Challenge completion: {0}", nextECText) }}
        </span>
        <span>
          {{ t("ts.ecTab.allAuto", "All Auto Eternity Challenge completions: {0}", allECText) }}
        </span>
        <br>
      </div>
    </div>
    <div>
      {{
        t("ts.ecTab.repeat1",
          "Complete Eternity Challenges again for a bigger reward, maximum of {0} times.", formatInt(5))
      }}<br>
      {{
        t("ts.ecTab.repeat2",
          "The rewards are applied permanently with no need to have the respective Eternity Challenge " +
            "Time Study purchased.")
      }}
    </div>
    <div v-if="!hasECR">
      {{
        t("ts.ecTab.respecNote1",
          "When you respec out of an unlocked Eternity Challenge, you don't need to redo the " +
            "secondary requirement")
      }}<br>
      {{
        t("ts.ecTab.respecNote2",
          "in order to unlock it again until you complete it; only the Time Theorems are required.")
      }}
    </div>
    <div v-if="unlockedCount !== 12">
      {{
        t("ts.ecTab.seenSome", "You have seen {0} out of {1} Eternity Challenges.",
          formatInt(unlockedCount), formatInt(12))
      }}
    </div>
    <div v-else>
      {{ t("ts.ecTab.seenAll", "You have seen all {0} Eternity Challenges.", formatInt(12)) }}
    </div>
    <ChallengeGrid
      v-slot="{ challenge }"
      :challenges="challenges"
      :is-challenge-visible="isChallengeVisible"
    >
      <EternityChallengeBox :challenge="challenge" />
    </ChallengeGrid>
  </div>
</template>

<style scoped>
.l-emphasis {
  font-weight: bold;
  color: var(--color-bad);
}
</style>
