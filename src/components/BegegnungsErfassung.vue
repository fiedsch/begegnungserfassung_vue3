<template ref="app">
  <div class="vue_app_wrapper">
    <Aufstellung :showspielerpass="showspielerpass" :disabled="disabled"></Aufstellung>
    <div class="showspielerpasscheckbox">
      <input type="checkbox" id="showspielerpass" v-model="showspielerpass" />
      <label for="showspielerpass">Spielerpass-Nummern anzeigen</label>
    </div>
    <ResultsTable :showspielerpass="showspielerpass" :disabled="disabled"></ResultsTable>
    <HighlightsEntry :showspielerpass="showspielerpass" :disabled="disabled"></HighlightsEntry>
    <div class="widget">
      <input
        type="hidden"
        name="vue_app"
        id="ctrl_vue_app"
        class="tl_text tl_custom_widget"
        v-model="dataToSubmit"
      />
    </div>
  </div>
</template>

<script lang="ts">
import Aufstellung from '@/components/Aufstellung.vue'
import ResultsTable from '@/components/ResultsTable.vue'
import HighlightsEntry from '@/components/HighlightsEntry.vue'

import { appStore, type StoreData } from '@/stores/begegnungserfassung.ts'
import { mapStores } from 'pinia'
export default {
  name: 'begegnungs-erfassung',
  props: {
    data: {
      type: Object,
      required: true,
    },
  },
  components: {
    Aufstellung,
    ResultsTable,
    HighlightsEntry,
  },
  data() {
    return {
      showspielerpass: false,
    }
  },
  computed: {
    ...mapStores(appStore),
    begegnungId() {
      return this.appStore.begegnungId
    },
    // TODO: das sollte in der neuen Version (wo wir in Contao ein Widget verwenden) nicht mehr nötig sein
    dataToSubmit() {
      return JSON.stringify({
        spielplan: this.appStore.spielplan,
        spielplan_code: this.appStore.spielplan_code,
        home: this.appStore.home,
        away: this.appStore.away,
        //highlights: this.appStore.highlights, // auskommentiert um ein Problem zu beheben, aber die functioon als Ganzes sollte wahrscheinlich entfallen
        begegnungId: this.appStore.begegnungId,
      },
      null, 4) // pretty print (for debug) wit indent of 4
    },
    disabled() {
      return this.appStore.disabled
    },
  },
  methods: {
    setData(data: Object) {
      this.appStore.setData(data as StoreData)
    },
  },
  mounted() {
    this.setData(this.data)
  },
}
</script>

<style>
.showspielerpasscheckbox {
  margin-top: 1em;
}
.showspielerpasscheckbox label {
  margin-left: 0.5em;
}

label[for='automove'] {
  margin-left: 0.5em;
}
</style>
