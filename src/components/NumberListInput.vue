<template>
  <input
    class="form-control numberlist-input"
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
  name: 'NumberListInput',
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
      // noinspection RegExpSimplifiable
      return undefined === value || String(value).match(/^(\d+,{0,1}\s*)*$/)
    },
  },
  methods: {
    update(event: Event) {
      const target = event.target as HTMLInputElement
      this.appStore.setHighlight(target.name, target.value)
    },
    onFocus(event: FocusEvent) {
      const target = event.target as HTMLInputElement
      const id = target.name.replace(/^(.+_)/, '')
      //console.log('focus NumberListInput '+e.target.name + ' ' + id)
      this.$emit('focus', id)
    },
    onBlur(event: FocusEvent) {
      const target = event.target as HTMLInputElement
      const id = target.name.replace(/^(.+_)/, '')
      //console.log('blur NumberListInput '+e.target.name + ' ' + id)
      this.$emit('blur', id)
    },
  },
  // TODO: benötigen wir, weil ...?
  // watch: {
  //   inputname(newName, oldName) {
  //     this.appStore.setHighlight(newName, this.appStore.getHighlight(oldName) || '')
  //     this.appStore.setHighlight(oldName, '')
  //   },
  // },
  beforeDestroy() {
    this.appStore.setHighlight(this.inputname, '')
  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
.numberlist-input.invalid {
  background-color: orangered;
  color: white;
}
</style>
