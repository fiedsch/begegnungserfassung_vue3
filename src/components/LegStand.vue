<template>
  <span class="legsstand">{{ legsstand[0] }}:{{ legsstand[1] }}</span>
</template>

<script lang="ts">
/**
 * (Anzeige des) Gesamtstands Legs
 */

import type { SpielplanDataEntry } from '@/types/spielplan'
import type { NumberTupleArray } from '@/types/misc.ts'

export default {
  name: 'LegStand',
  props: {
    index: {
      type: Number,
      required: true,
    },
    spielplan: {
      type: Array<SpielplanDataEntry>,
      required: true,
    },
  },
  computed: {
    legsstand(): number[] {
      return (
        this.spielplan.slice(0, this.index + 1).reduce(
          function (acc: NumberTupleArray, curr: SpielplanDataEntry) {
            if (curr.scores.home !== null && curr.scores.away !== null) {
              acc[0] += curr.scores.home ?? 0
              acc[1] += curr.scores.away ?? 0
            }
            return acc
          },
          [0, 0],
        ) || [0, 0]
      )
    },
  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style></style>
