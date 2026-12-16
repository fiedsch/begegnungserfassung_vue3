<template>
  <span>
    <select
      class="tl_select unsetwidth"
      title="SpielerSelect"
      v-model="selected"
      v-bind:class="{ double: isDouble, winner: isWinner, loser: isLoser }"
      :name="selectname"
      tabindex="-1"
      :disabled="disabled"
    >
      <option
        v-for="lineupindex in team.lineup.length"
        :key="'pl1_' + (lineupindex - 1)"
        :value="lineupindex - 1"
      >
        {{ spielername(lineupindex - 1) }}
      </option>
    </select>
    <select
      class="tl_select unsetwidth"
      title="SpleierSelect2"
      v-if="isDouble"
      v-model="selected2"
      v-bind:class="{ double: isDouble, winner: isWinner, loser: isLoser }"
      :name="selectname2"
      tabindex="-1"
      :disabled="disabled"
    >
      <option
        v-for="lineupindex in team.lineup.length"
        :key="'pl2_' + (lineupindex - 1)"
        :value="lineupindex - 1"
      >
        {{ spielername(lineupindex - 1) }}
      </option>
    </select>
  </span>
</template>

<script lang="ts">
/**
 *
 */
import type { PropType } from 'vue'
import { appStore } from '@/stores/begegnungserfassung.ts'
import { mapStores } from 'pinia'
import type { Player } from '@/types/player.ts'
import type { Scores, SpielplanDataEntry } from '@/types/spielplan.ts'
import type { TeamData } from '@/types/team.ts'
export default {
  name: 'SpielerSelect',
  props: {
    // Alle Daten zum Team
    team: {
      type: Object as PropType<TeamData>,
      required: true,
    },
    // Index (oder Indices bei Doppeln) der Spieler-ID im Array lineup
    position: {
      type: Array,
      required: true,
    },
    // (nullbasierter) Zeilenindex (Nummer des Spiels -1)
    index: {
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
    spielername: function (index: number | undefined) {
      if (typeof index === 'undefined') {
        index = 0
      }
      let spielerid = this.team.lineup[index]
      if (typeof spielerid === 'undefined') {
        spielerid = 0
      }
      const players = this.team.available.filter(function (v: Player) {
        return v.id === spielerid
      })
      if (players.length === 0 || !players[0]) {
        return 'Kein Name für Pos. ' + index
      }
      const suffix = this.team.key === 'home' ? 'H' : 'G'
      const player: Player = players[0]
      return (
        '(' +
        suffix +
        (index + 1) +
        ') ' +
        player.name +
        (this.showspielerpass && player.pass > 0 ? ' (' + player.pass + ')' : '')
      )
    },
  },
  computed: {
    ...mapStores(appStore),
    selectname() {
      return 'spieler_' + this.team.key + '_' + this.index + (this.isDouble ? '_1' : '')
    },
    selectname2() {
      return 'spieler_' + this.team.key + '_' + this.index + (this.isDouble ? '_2' : '')
    },
    selected: {
      get(): number {
        return this.team.played[this.index]?.ids[0] || 0
      },
      set(value: number) {
        this.appStore.resultsTablePlayerChanged({
          key: this.team.key,
          index: this.index,
          position: 0,
          value: value,
        })
      },
    },
    selected2: {
      get(): number {
        return this.team.played[this.index]?.ids[1] || -1
      },
      set(value: number) {
        // this.team.played[this.index].ids[1] = value;
        // // force update:
        // // FIXME: use set()
        // this.team.played.push(this.team.played.pop())
        // Use store
        this.appStore.resultsTablePlayerChanged({
          key: this.team.key,
          index: this.index,
          position: 1,
          value: value,
        })
      },
    },
    isWinner() {
      if (this.index < 0 || this.index >= this.appStore.spielplan.length) {
        return false
      }
      const teamkey = this.team.key
      const other = this.team.key === 'home' ? 'away' : 'home'
      const spiel: SpielplanDataEntry | undefined = this.appStore.spielplan[this.index]
      if (!spiel) {
        return false
      }

      const scores: Scores = spiel.scores
      if (scores[teamkey] === null || scores[other] === null) {
        return false
      }
      return scores[teamkey] > scores[other]
    },
    isLoser() {
      if (this.index < 0 || this.index >= this.appStore.spielplan.length) {
        return false
      }
      const teamkey = this.team.key
      const other = this.team.key === 'home' ? 'away' : 'home'
      const spiel: SpielplanDataEntry | undefined = this.appStore.spielplan[this.index]
      if (!spiel) {
        return false
      }
      const scores: Scores = spiel.scores
      if (scores[teamkey] == null || scores[other] == null) {
        return false
      }
      //
      return scores[teamkey] < scores[other]
    },
    isDouble() {
      return this.position.length > 1
    },
  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
/*
select.winner { background-color: #dff0d8; color: #3c763d; }
select.loser { }
*/

.tl_select.unsetwidth {
  width: unset;
}

select.tl_select.unsetwidth {
  width: 12rem;
  overflow: clip;
  text-overflow: ellipsis;
}
</style>
