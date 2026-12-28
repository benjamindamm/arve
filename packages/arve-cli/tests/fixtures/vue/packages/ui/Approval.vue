<script setup>
import { ref } from 'vue'
defineProps({ label: String })
const done = ref(false)
</script>
<template>
  <button :aria-pressed="done" @click="done = !done">{{ done ? 'Vue erledigt' : label }}</button>
</template>
