<template>
  <span class="spielstand">{{ spielstand[0] }}:{{ spielstand[1] }}</span>
</template>

<script lang="ts">
/**
 * (Anzeige des) Gesamtstands Punkte (Spielstand)
 */

import type { SpielplanDataEntry } from '@/types/spielplan'
import type { NumberTupleArray } from '@/types/misc.ts'
export default {
  name: 'SpielStand',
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
    spielstand(): number[] {
      return (
        this.spielplan.slice(0, this.index + 1).reduce(
          function (acc: NumberTupleArray, curr: SpielplanDataEntry) {
            if (curr.scores.home !== null && curr.scores.away !== null) {
              if (curr.scores.home === curr.scores.away) {
                acc[0] += 1
                acc[1] += 1
              } else {
                if (curr.scores.home > curr.scores.away) {
                  acc[0] += 1
                } else {
                  acc[1] += 1
                }
              }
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
