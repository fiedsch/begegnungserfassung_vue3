<template>
  <input
    class="form-control number-input"
    :class="{ valid: isValid, invalid: !isValid }"
    :name="inputname"
    :placeholder="placeholder"
    autocomplete="off"
    @change="update"
    :value="value"
    @focus="onFocus"
    @blur="onBlur"
  />
</template>

<script lang="ts">
import { appStore } from '@/stores/begegnungserfassung.ts'
import { mapStores } from 'pinia'

export default {
  name: 'NumberInput',
  props: {
    inputname: {
      type: String,
      required: true,
    },
    placeholder: {
      type: String,
      default: '',
    },
  },
  computed: {
    ...mapStores(appStore),
    value() {
      return this.appStore.getHighlight(this.inputname)
    },
    isValid() {
      const value = this.appStore.getHighlight(this.inputname)
      return undefined === value || String(value).match(/^\d*$/)
    },
  },
  methods: {
    update(event: Event) {
      const target = event.target as HTMLInputElement
      this.appStore.setHighlight(target.name, target.value)
    },
    onFocus(event: FocusEvent): void {
      const target = event.target as HTMLInputElement
      const id = target.name.replace(/^(.+_)/, '') // id des Spielers (Members)
      this.$emit('focus', id)
    },
    onBlur(event: FocusEvent): void {
      const target = event.target as HTMLInputElement
      const id = target.name.replace(/^(.+_)/, '') // id des Spielers (Members)
      this.$emit('blur', id)
    },
  },
  // TODO: benötigen wir, weil ...?
  // watch: {
  // inputname(newName: string, oldName: string) {
  //   this.appStore.setHighlight(
  //     newName,
  //     this.appStore.getHighlight(oldName) || '',
  //   )
  //   this.appStore.setHighlight(oldName, '')
  // },
  // },
  // TODO: benötigen wir, weil ...?
  // beforeDestroy() {
  //   this.appStore.setHighlight(this.inputname, '')
  // },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
input[type='number'].number-input::-webkit-inner-spin-button,
input[type='number'].number-input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
input[type='number'] {
  -moz-appearance: textfield;
  appearance: textfield;
  width: inherit;
}
.number-input.invalid {
  background-color: orangered;
  color: white;
}
</style>
