<script setup lang="ts">
import BegegnungsErfassung from '@/components/BegegnungsErfassung.vue'

let begegnungDataElement = document.getElementById('begegnung-data')
let data;
if (begegnungDataElement) {
  data = JSON.parse(begegnungDataElement?.innerHTML)
} else {
  data = {}
}
</script>

<template>
  <div id="begegnungserfassung">
    <BegegnungsErfassung :data="data" />
  </div>
</template>

<style scoped></style>
