<template>
  <span>{{ result }}</span>
</template>

<script lang="ts">
/**
 * (Anzeige des) Ergebnis eines Spiels (zwei Spieler gegeneinander oder ein Doppel)
 */

import { appStore } from '@/stores/begegnungserfassung.ts'
import { mapStores } from 'pinia'

export default {
  name: 'SpielErgebnis',
  props: {
    index: {
      type: Number,
      required: true,
    },
  },
  computed: {
    ...mapStores(appStore),
    result() {
      return this.appStore.spielplan[this.index]?.result || ''
    },
  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style></style>
