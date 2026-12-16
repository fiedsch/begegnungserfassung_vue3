<template>
  <thead>
    <tr>
      <th></th>
      <th>{{ home.name }}</th>
      <th>{{ away.name }}</th>
      <th>{{ home.name }}</th>
      <th>{{ away.name }}</th>
      <th>Spiel</th>
      <th>Gesamt</th>
    </tr>
  </thead>
</template>

<script lang="ts">
/**
 *
 */

import { appStore } from '@/stores/begegnungserfassung.ts'
import { mapStores } from 'pinia'
import type { TeamData } from '@/types/team.ts'

export default {
  name: 'TableHeader',
  computed: {
    ...mapStores(appStore),
    home(): TeamData {
      return this.appStore.home
    },
    away(): TeamData {
      return this.appStore.away
    },
  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
th {
  padding: 1rem;
}
</style>
