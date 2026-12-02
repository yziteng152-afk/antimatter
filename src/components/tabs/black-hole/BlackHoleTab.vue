<script>
import { BlackHoleAnimation } from "./black-hole-animation";
import BlackHoleChargingSliders from "./BlackHoleChargingSliders";
import BlackHoleStateRow from "./BlackHoleStateRow";
import BlackHoleUnlockButton from "./BlackHoleUnlockButton";
import BlackHoleUpgradeRow from "./BlackHoleUpgradeRow";

export default {
  name: "BlackHoleTab",
  components: {
    BlackHoleUpgradeRow,
    BlackHoleStateRow,
    BlackHoleChargingSliders,
    BlackHoleUnlockButton
  },
  data() {
    return {
      isDoomed: false,
      isUnlocked: false,
      isPaused: false,
      isEnslaved: false,
      isLaitela: false,
      pauseMode: 0,
      detailedBH2: "",
      isPermanent: false,
      hasBH2: false,
      blackHoleUptime: [],
      stateChange: "",
    };
  },
  computed: {
    blackHoles: () => BlackHoles.list,
    pauseModeString() {
      switch (this.pauseMode) {
        case BLACK_HOLE_PAUSE_MODE.NO_PAUSE:
          return this.t("hdr.bh.noPause", "Do not pause");
        case BLACK_HOLE_PAUSE_MODE.PAUSE_BEFORE_BH1:
          return this.hasBH2
            ? this.t("hdr.bh.beforeBH1", "Before BH1")
            : this.t("hdr.bh.beforeActivation", "Before activation");
        case BLACK_HOLE_PAUSE_MODE.PAUSE_BEFORE_BH2:
          return this.t("hdr.bh.beforeBH2", "Before BH2");
        default:
          throw new Error("Unrecognized BH offline pausing mode");
      }
    },
  },
  mounted() {
    this.startAnimation();
  },
  destroyed() {
    if (this.animation) this.animation.unmount();
  },
  methods: {
    update() {
      this.isDoomed = Pelle.isDoomed;
      this.isUnlocked = BlackHoles.areUnlocked;
      this.isPaused = BlackHoles.arePaused;
      // If stop running enslaved, re-mount the black hole animation as it reappears
      if (this.isEnslaved && !Enslaved.isRunning) {
        if (this.animation) this.animation.unmount();
        this.startAnimation();
      }
      this.isEnslaved = Enslaved.isRunning;
      this.isLaitela = Laitela.isRunning;
      this.isPermanent = BlackHoles.arePermanent;
      this.pauseMode = player.blackHoleAutoPauseMode;
      this.hasBH2 = BlackHole(2).isUnlocked;
      this.blackHoleUptime = [BlackHole(1).duration / BlackHole(1).cycleLength,
        BlackHole(2).duration / BlackHole(2).cycleLength];
      this.detailedBH2 = this.bh2Status();

      if (player.blackHoleNegative < 1 && !this.isLaitela) {
        this.stateChange = this.isPaused
          ? this.t("hdr.bh.uninvert", "Uninvert Black Hole")
          : this.t("hdr.bh.invert", "Invert Black Hole");
      } else {
        this.stateChange = this.isPaused
          ? this.t("hdr.bh.unpause", "Unpause Black Hole")
          : this.t("hdr.bh.pause", "Pause Black Hole");
      }
    },
    bh2Status() {
      const bh1Remaining = BlackHole(1).timeWithPreviousActiveToNextStateChange;
      const bh2Remaining = BlackHole(2).timeWithPreviousActiveToNextStateChange;

      // Both BH active
      if (BlackHole(1).isActive && BlackHole(2).isActive) {
        const bh2Duration = Math.min(bh1Remaining, bh2Remaining);
        return this.t("hdr.bh.bh2ActiveNext", "Black Hole 2 is active for the next {0}!",
          TimeSpan.fromSeconds(bh2Duration).toStringShort());
      }

      // BH1 active, BH2 will trigger before BH1 runs out
      if (BlackHole(1).isActive && (bh2Remaining < bh1Remaining)) {
        const bh2Duration = Math.min(bh1Remaining - bh2Remaining, BlackHole(2).duration);
        return this.t("hdr.bh.bh2Before",
          "Black Hole 2 will activate before Black Hole 1 deactivates, for {0}",
          TimeSpan.fromSeconds(bh2Duration).toStringShort());
      }

      // BH2 won't start yet next cycle
      if (BlackHole(1).isActive || (bh2Remaining > BlackHole(1).duration)) {
        const cycleCount = BlackHole(1).isActive
          ? Math.floor((bh2Remaining - bh1Remaining) / BlackHole(1).duration) + 1
          : Math.floor(bh2Remaining / BlackHole(1).duration);
        return this.t("hdr.bh.bh2AfterCycles",
          "Black Hole 2 will activate after {0} of Black Hole 1.",
          quantifyInt("more active cycle", cycleCount));
      }

      // BH1 inactive, BH2 ready to go when BH1 activates
      if (BlackHole(2).isCharged) {
        const bh2Duration = Math.min(BlackHole(1).duration, bh2Remaining);
        return this.t("hdr.bh.bh2With", "Black Hole 2 will activate with Black Hole 1, for {0}.",
          TimeSpan.fromSeconds(bh2Duration).toStringShort());
      }

      // BH1 inactive, BH2 starts at some point after BH1 activates
      const bh2Duration = Math.min(BlackHole(1).duration - bh2Remaining, BlackHole(2).duration);
      return this.t("hdr.bh.bh2Delay",
        "Black Hole 2 will activate {0} after Black Hole 1, for {1}.",
        TimeSpan.fromSeconds(bh2Remaining).toStringShort(),
        TimeSpan.fromSeconds(bh2Duration).toStringShort());
    },
    togglePause() {
      BlackHoles.togglePause();
      if (BlackHoles.arePaused) {
        player.celestials.enslaved.isAutoReleasing = false;
      }
      this.update();
    },
    changePauseMode() {
      let steps;
      switch (this.pauseMode) {
        case BLACK_HOLE_PAUSE_MODE.NO_PAUSE:
          // Note: We don't need to check for permanent BH2 because the button disappears at that point
          steps = BlackHole(1).isPermanent ? 2 : 1;
          break;
        case BLACK_HOLE_PAUSE_MODE.PAUSE_BEFORE_BH1:
          steps = this.hasBH2 ? 1 : 2;
          break;
        case BLACK_HOLE_PAUSE_MODE.PAUSE_BEFORE_BH2:
          steps = 1;
          break;
        default:
          throw new Error("Unrecognized BH offline pausing mode");
      }
      player.blackHoleAutoPauseMode = (this.pauseMode + steps) % Object.values(BLACK_HOLE_PAUSE_MODE).length;
    },
    startAnimation() {
      setTimeout(() => {
        if (this.$refs.canvas) {
          this.animation = new BlackHoleAnimation(this.$refs.canvas.getContext("2d"));
        }
      }, 1);
    },
    gridStyle() {
      return this.isPermanent ? "l-black-hole-upgrade-permanent" : "l-black-hole-upgrade-grid";
    },
  },
};
</script>

<template>
  <div class="l-black-hole-tab">
    <div
      v-if="isEnslaved || isDoomed"
      class="c-black-hole-disabled-description"
    >
      <i v-if="isEnslaved">
        {{ t("hdr.bh.enslavedFlavor", "You must... seek... other methods...") }}
        <br>
      </i>
      {{ t("hdr.bh.noPhysics", "The physics of this Reality do not allow the existence of Black Holes.") }}
    </div>
    <div
      v-else-if="!isUnlocked"
      class="l-pre-unlock-text"
    >
      <BlackHoleUnlockButton @blackholeunlock="startAnimation" />
      {{ t("hdr.bh.tabDescription",
           "The Black Hole makes the entire game run significantly faster for a short period of time.") }}
      <br>
      {{ t("hdr.bh.startDesc", "Starts at {0} faster for {1} seconds, once per hour.",
           formatX(180), formatInt(10)) }}
      <br>
      <br>
      {{ t("hdr.bh.automatorPoints", "Unlocking the Black Hole also gives {0} Automator Points.",
           formatInt(10)) }}
    </div>
    <template v-else>
      <div class="c-subtab-option-container">
        <button
          class="o-primary-btn o-primary-btn--subtab-option"
          @click="togglePause"
        >
          {{ stateChange }}
        </button>
        <button
          v-if="!isPermanent"
          class="o-primary-btn o-primary-btn--subtab-option l-auto-pause-button"
          @click="changePauseMode"
        >
          {{ t("hdr.bh.autoPause", "Auto-pause: {0}", pauseModeString) }}
        </button>
      </div>
      <canvas
        ref="canvas"
        class="c-black-hole-canvas"
        width="400"
        height="400"
      />
      <div class="l-black-hole-upgrade-grid">
        <BlackHoleStateRow
          v-for="(blackHole, i) in blackHoles"
          :key="'state' + i"
          :black-hole="blackHole"
        />
        <span v-if="hasBH2 && !isPermanent">
          <b>{{ detailedBH2 }}</b>
          <br>
          {{ t("hdr.bh.bh2Timer",
               "The timer for Black Hole 2 only advances while Black Hole 1 is active.") }}
          <br>
          {{ t("hdr.bh.bh2Upgrades",
               "Upgrades affect the internal timer; the header shows real time until next activation.") }}
        </span>
        <br>
        <div v-if="!isPermanent">
          {{ t("hdr.bh.permanentExpl",
               "Black holes become permanently active when they are active for more than {0} of the time.",
               formatPercents(0.9999, 2)) }}
          <br>
          {{ t("hdr.bh.activePercent", "Active time percent: {0}", formatPercents(blackHoleUptime[0], 3)) }}
          <span v-if="hasBH2">
            {{ t("hdr.bh.andUptime", "and {0}", formatPercents(blackHoleUptime[1], 3)) }}
          </span>
        </div>
        <BlackHoleChargingSliders
          v-if="!isLaitela"
          class="l-enslaved-shop-container"
        />
      </div>
      <div :class="gridStyle()">
        <BlackHoleUpgradeRow
          v-for="(blackHole, i) in blackHoles"
          :key="'upgrades' + i"
          :black-hole="blackHole"
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.l-auto-pause-button {
  width: 30rem;
}

.l-pre-unlock-text {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.c-black-hole-disabled-description {
  font-size: 2.5rem;
  line-height: 1.5;
}
</style>
