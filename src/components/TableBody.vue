<template>
  <tbody>
    <tr
      :class="{ double: spiel.home.length > 1, single: spiel.home.length == 1 }"
      v-for="(spiel, index) in appStore.spielplan"
      :key="'row_' + index"
    >
      <td>
        <span class="slot">{{ index + 1 }}</span>
      </td>
      <td>
        <SpielerSelect
          :team="home"
          :position="spiel.home"
          :index="index"
          :showspielerpass="showspielerpass"
          :disabled="disabled"
        ></SpielerSelect>
      </td>
      <td>
        <SpielerSelect
          :team="away"
          :position="spiel.away"
          :index="index"
          :showspielerpass="showspielerpass"
          :disabled="disabled"
        ></SpielerSelect>
      </td>
      <td class="narrow centered">
        <SpielerScore
          :team="home"
          :index="index"
          :disabled="disabled"
          :automove="automove"
        ></SpielerScore>
      </td>
      <td class="narrow centered">
        <SpielerScore
          :team="away"
          :index="index"
          :disabled="disabled"
          :automove="automove"
        ></SpielerScore>
      </td>
      <td class="narrow centered"><SpielErgebnis class="spiel" :index="index"></SpielErgebnis></td>
      <td class="narrow centered">
        <span v-if="spiel.scores.home != null && spiel.scores.away != null">
          <SpielStand class="gesamt" :index="index" :spielplan="appStore.spielplan"></SpielStand>
        </span>
      </td>
    </tr>
    <tr>
      <td colspan="5"></td>
      <td colspan="1" class="centered">
        <LegStand
          class="gesamt"
          :index="appStore.spielplan.length"
          :spielplan="appStore.spielplan"
        ></LegStand>
      </td>
      <td colspan="1" class="centered">
        <SpielStand
          class="gesamt"
          :index="appStore.spielplan.length"
          :spielplan="appStore.spielplan"
        ></SpielStand>
      </td>
    </tr>
  </tbody>
</template>

<script lang="ts">
/**
 *
 */

import SpielerSelect from '@/components/SpielerSelect.vue'
import SpielerScore from '@/components/SpielerScore.vue'
import SpielErgebnis from '@/components/SpielErgebnis.vue'
import LegStand from '@/components/LegStand.vue'
import SpielStand from '@/components/SpielStand.vue'

import { appStore } from '@/stores/begegnungserfassung.ts'
import { mapStores } from 'pinia'

export default {
  name: 'TableBody',
  components: {
    SpielerSelect,
    SpielerScore,
    SpielErgebnis,
    LegStand,
    SpielStand,
  },
  props: {
    showspielerpass: {
      type: Boolean,
      default: false,
    },
    automove: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    ...mapStores(appStore),
    home() {
      return this.appStore.home
    },
    away() {
      return this.appStore.away
    },
  },
  // methods: {
  //   getResult(index: number, i: number) {
  //     return index + i
  //   },
  // },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
td.centered {
  text-align: center;
}
</style>
