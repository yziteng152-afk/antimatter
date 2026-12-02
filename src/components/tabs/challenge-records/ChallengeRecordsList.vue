<script>
export default {
  name: "ChallengeRecordsList",
  props: {
    name: {
      type: String,
      required: true
    },
    start: {
      type: Number,
      required: true
    },
    times: {
      type: Array,
      required: true
    }
  },
  computed: {
    timeSum() {
      return this.times.sum();
    },
    completedAllChallenges() {
      return this.timeSum < Number.MAX_VALUE;
    }
  },
  methods: {
    timeDisplayShort,
    completionString(time) {
      return time < Number.MAX_VALUE
        ? this.t("stats.challengeRecords.recordTime", "record time: {0}", timeDisplayShort(time))
        : this.t("stats.challengeRecords.notCompleted", "has not yet been completed");
    }
  }
};
</script>

<template>
  <div>
    <br>
    <div
      v-for="(time, i) in times"
      :key="i"
    >
      <span>{{ tr(name) }} {{ start + i }} {{ completionString(time) }}</span>
    </div>
    <br>
    <div v-if="completedAllChallenges">
      {{
        t("stats.challengeRecords.sumOf", "Sum of {0} record times: {1}", tr(name), timeDisplayShort(timeSum))
      }}
    </div>
    <div v-else>
      {{ t("stats.challengeRecords.notAllCompleted", "You have not completed all {0}s yet.", tr(name)) }}
    </div>
  </div>
</template>
