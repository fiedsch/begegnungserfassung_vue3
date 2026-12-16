<template>
  <input
    class="form-control spieler-score"
    :name="inputname"
    v-model.number="score"
    type="number"
    min="0"
    max="3"
    autocomplete="off"
    title="Spieler Score"
    @keyup="focusNextInput"
  />
</template>

<script lang="ts">
/**
 *
 */

import { appStore } from '@/stores/begegnungserfassung.ts'
import { mapStores } from 'pinia'
import type { TeamData } from '@/types/team.ts'
import type { SpielplanDataEntry } from '@/types/spielplan.ts'
import type { PropType } from 'vue'

export default {
  name: 'SpielerScore',
  props: {
    team: {
      type: Object as PropType<TeamData>,
      required: true,
    },
    index: {
      type: Number,
      required: true,
    },
    automove: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    // when entering a digit (we assume scores to be <= 3 -- see the template where we have max="3") jump to the next input field
    focusNextInput(event: KeyboardEvent): void {
      if (!this.automove) {
        return
      }
      if (event.target === null) {
        return
      }

      const targetinput: HTMLInputElement = event.target as HTMLInputElement
      if (event.code.match(/^Digit/)) {
        const inputs: HTMLInputElement[] = Array.from(
          document.querySelectorAll('input[class*="spieler-score"]'),
        )
        const index = inputs.indexOf(targetinput)
        if (index < inputs.length - 1) {
          inputs[index + 1]?.focus()
        }
      }
    },
  },
  computed: {
    ...mapStores(appStore),
    inputname(): string {
      return 'score_' + this.team.key + '_' + this.index
    },
    score: {
      get(): number | null {
        if (this.index >= 0 && this.index < this.appStore.spielplan.length) {
          const entry = this.appStore.spielplan[this.index] as SpielplanDataEntry

          return entry.scores[this.team.key]
        }
        return null
      },
      set(newValue: number | null): void {
        let result = null
        if (this.index < 0 || this.index > this.appStore.spielplan.length - 1) {
          return
        }
        const entry = this.appStore.spielplan[this.index] as SpielplanDataEntry
        entry.scores[this.team.key] = newValue
        // Wenn beide Ergebnisse vorliegen gibt es das Gesamtergebnis (Seiteneffekt: result setzen)
        if (entry.scores['home'] != null && entry.scores['away'] != null) {
          if (entry.scores['home'] === entry.scores['away']) {
            result = '1:1'
          } else if (entry.scores['home'] < entry.scores['away']) {
            result = '0:1'
          } else if (entry.scores['home'] > entry.scores['away']) {
            result = '1:0'
          }
        }
        entry.result = result
        // .splice to trigger Vue's view updates,
        // see https://vuejs.org/v2/guide/list.html#Caveats
        // FIXME: use .set()
        this.appStore.spielplan.splice(this.index, 1, entry)
      },
    },
  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
input[type='number'].spieler-score::-webkit-inner-spin-button,
input[type='number'].spieler-score::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
input[type='number'] {
  -moz-appearance: textfield;
  width: 2em;
}
</style>
