<script>
import EffectDisplay from "@/components/EffectDisplay";

export default {
  name: "AlchemyResourceInfo",
  components: {
    EffectDisplay
  },
  props: {
    resource: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      amount: 0,
      cap: 0,
      capped: false,
      flow: 0,
      isReactionActive: false,
      reactionProduction: 0,
      isUnlocked: false,
      unlockRequirement: ""
    };
  },
  computed: {
    classObject() {
      return {
        "c-alchemy-resource-info": true,
        "c-alchemy-resource-info--locked": !this.isUnlocked
      };
    },
    reaction() {
      return this.resource.reaction;
    },
    isBaseResource() {
      return this.resource.isBaseResource;
    },
    reactionText() {
      if (this.resource === AlchemyResource.reality) return this.realityReactionText;
      const reagents = this.reaction.reagents
        .map(r => `${format(r.cost)}${r.resource.symbol}`)
        .join(" + ");
      return `${reagents} ➜ ${format(this.reactionProduction, 2, 2)}${this.resource.symbol}`;
    },
    realityReactionText() {
      const reagents = this.reaction.reagents
        .map(r => r.resource.symbol)
        .join(" + ");
      return `${reagents} ➜ ${this.resource.symbol}`;
    },
    effectConfig() {
      const resource = this.resource;
      return {
        effect: () => resource.effectValue,
        formatEffect: resource.config.formatEffect
      };
    },
    resourceAmount() {
      return formatFloat(this.amount, 1);
    },
    resourceCap() {
      return formatFloat(this.cap, 1);
    },
    amountDisplay() {
      return this.t("cel2.alchemy.amount", "{0}: {1}/{2}",
        this.capped
          ? this.t("cel2.alchemy.capped", "Capped")
          : this.t("cel2.alchemy.current", "Current"),
        this.resourceAmount, this.resourceCap);
    },
    recentChangeText() {
      return this.t("cel2.alchemy.recentChange", "(Recent change: {0})", this.formattedFlow);
    },
    reactionLine() {
      const state = this.isReactionActive
        ? this.t("cel2.alchemy.active", "Active")
        : this.t("cel2.alchemy.inactive", "Inactive");
      return this.t("cel2.alchemy.reaction", "Reaction: {0} ({1})", state, this.reactionText);
    },
    unlockText() {
      const resource = this.resource;
      return this.t("cel2.alchemy.unlockRequirement", "Unlock requirement: {0}",
        this.t("cel2.alchemy.lockLevel", "{0} Level {1}",
          this.tr(resource.unlockedWith.name), formatInt(resource.unlockedAt)));
    },
    formattedFlow() {
      const sign = this.flow >= 0 ? "+" : "-";
      if (Math.abs(this.flow) < 0.01) return this.t("cel2.alchemy.none", "None");
      const resourceText = this.t("cel2.alchemy.perSecond", "{0}/sec",
        `${sign}${format(Math.abs(this.flow), 2, 2)}`);
      const color = this.flow > 0 ? "9CCC65" : "CC6666";
      return `<span style="color:#${color}">${resourceText}</span>`;
    },
    isDoomed: () => Pelle.isDoomed,
  },
  methods: {
    update() {
      const resource = this.resource;
      this.amount = resource.amount;
      this.cap = resource.cap;
      this.capped = resource.capped;
      this.flow = resource.flow;
      this.isUnlocked = resource.isUnlocked;
      this.unlockRequirement = resource.lockText;
      if (!this.isBaseResource) {
        this.isReactionActive = !this.isDoomed && this.reaction.isActive;
        this.reactionProduction = this.reaction.reactionProduction;
      }
    }
  }
};
</script>

<template>
  <div
    v-if="isUnlocked"
    :class="classObject"
  >
    <span class="c-alchemy-resource-info__title">
      {{ resource.symbol }} {{ tr(resource.name) }} {{ resource.symbol }}
    </span>
    <span v-if="isDoomed">
      {{ t("cel2.alchemy.destroyedByPelle", "Destroyed by Pelle") }}
    </span>
    <span v-else>
      {{ amountDisplay }}
      <span v-html="recentChangeText" />
    </span>
    <span v-if="isBaseResource">{{ t("cel2.alchemy.baseResource", "Base Resource") }}</span>
    <span v-else>{{ reactionLine }}</span>
    <span :class="{ 'o-pelle-disabled': isDoomed }">
      <EffectDisplay
        label="Effect"
        :config="effectConfig"
      />
    </span>
  </div>
  <div
    v-else
    :class="classObject"
  >
    {{ unlockText }}
  </div>
</template>

<style scoped>

</style>
