<script>
import GlyphSetPreview from "@/components/GlyphSetPreview";

export default {
  name: "GlyphSetRecordsTab",
  components: {
    GlyphSetPreview
  },
  data() {
    return {
      recordGlyphInfo: [],
    };
  },
  methods: {
    update() {
      const bestReality = player.records.bestReality;
      const laitelaDim = 8 - Laitela.difficultyTier;
      const laitelaValue = [
        TimeSpan.fromSeconds(player.celestials.laitela.fastestCompletion).toStringShort(),
        this.t("stats.glyphSets.laitelaDims", "{0} {1} ({2} DM)", laitelaDim,
          this.tr(pluralize("Dimension", laitelaDim)), formatX(Laitela.realityReward, 2, 2)),
      ].join(", ");
      this.recordGlyphInfo = [
        [true, Glyphs.copyForRecords(bestReality.RMSet), this.tr("Best Reality Machines gained"),
          `${format(bestReality.RM, 2, 2)} RM`],
        [true, Glyphs.copyForRecords(bestReality.RMminSet), this.tr("Best Reality Machines per minute"),
          `${format(bestReality.RMmin, 2, 2)} RM/min`],
        [true, Glyphs.copyForRecords(bestReality.glyphLevelSet), this.tr("Best Glyph Level"),
          this.t("stats.glyphSets.level", "Level {0}", formatInt(bestReality.glyphLevel))],
        [true, Glyphs.copyForRecords(bestReality.bestEPSet), this.tr("Highest Eternity Points"),
          `${format(bestReality.bestEP, 2, 2)} EP`],
        [true, Glyphs.copyForRecords(bestReality.speedSet), this.tr("Fastest Reality (real time)"),
          `${TimeSpan.fromMilliseconds(bestReality.realTime).toStringShort()}`],
        [player.celestials.teresa.bestRunAM.gt(1), Glyphs.copyForRecords(player.celestials.teresa.bestAMSet),
          this.t("stats.glyphSets.highestAMTeresa", "Highest Antimatter in {0}'s Reality",
            this.tr(Teresa.displayName)),
          this.t("stats.glyphSets.antimatter", "{0} Antimatter",
            format(player.celestials.teresa.bestRunAM, 2, 2))],
        [Currency.imaginaryMachines.gt(0), Glyphs.copyForRecords(bestReality.iMCapSet),
          this.tr("Highest Imaginary Machine cap"),
          `${format(MachineHandler.currentIMCap, 2, 2)} iM`],
        [Laitela.isUnlocked, Glyphs.copyForRecords(bestReality.laitelaSet),
          this.t("stats.glyphSets.bestLaitelaDestab", "Best {0} Destabilization", this.tr(Laitela.displayName)),
          laitelaValue],
      ];
    },
  }
};
</script>

<template>
  <div class="l-glyph-set-tab">
    <div
      v-for="(set, idx) in recordGlyphInfo"
      :key="idx"
    >
      <div
        v-if="set[0]"
        class="l-glyph-set-entry"
      >
        {{ set[2] }}:
        <GlyphSetPreview
          v-if="set[0]"
          :key="idx"
          :glyphs="set[1]"
          :text="set[2]"
          :text-hidden="true"
        />
        {{ set[3] }}
        <br>
      </div>
    </div>
  </div>
</template>
