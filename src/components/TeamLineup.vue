<template>
  <div class="team-lineup">
    <h2>{{ name }}</h2>
    <div v-for="i in slots" :key="'lps_' + i">
      <LineupPlayerSelect
        :suffix="suffix"
        :slotNumber="i"
        :available="available"
        :lineup="lineup"
        @lineupplayerchanged="lineupplayerchanged"
        :showspielerpass="showspielerpass"
        :disabled="disabled"
      ></LineupPlayerSelect>
    </div>
  </div>
</template>

<script lang="ts">
/**
 * Aufstellung der Spieler für einer Mannschaft
 */

import LineupPlayerSelect from '@/components/LineupPlayerSelect.vue'

import { appStore } from '@/stores/begegnungserfassung.ts'
import { mapStores } from 'pinia'
import type { Player } from '@/types/player.ts'
export default {
  name: 'TeamLineup',
  components: {
    LineupPlayerSelect,
  },
  props: {
    // Name des Teams
    name: {
      type: String,
      required: true,
    },
    // 'H' oder 'G' für Heim bzw Gast
    suffix: {
      type: String,
      required: true,
    },
    available: {
      type: Array<Player>,
      required: true,
    },
    // IDs der aufgestellten Spieler
    lineup: {
      type: Array<number>,
      required: true,
    },
    // Anzahl Spieler, die benannt (aufgestellt) werden können
    slots: {
      type: Number,
      required: true,
    },
    showspielerpass: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    lineupplayerchanged(slotnumber: number, selected: number) {
      this.appStore.lineupPlayerChanged(
        this.suffix,
        slotnumber,
        selected
      )
    },
  },
  computed: {
    ...mapStores(appStore),
  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
.team-lineup h2 {
  margin-bottom: 1rem;
}
</style>
