<template>
  <a-switch v-model:checked="checked" size="small" :class="checked ? 'custom-bg' : ''" />
</template>

<script setup>
import { ref, watch } from 'vue';

// Define props using defineProps
const props = defineProps({
  value: {
    type: Boolean,
    default: false
  }
});

// Define emits using defineEmits
const emit = defineEmits(['update:value']);

// Define reactive state
const checked = ref(props.value);

// Watch for changes to checked and emit update
watch(checked, (newVal) => {
  emit('update:value', newVal);
});
</script>

<style scoped>
.custom-bg {
  background-color: #005c94 !important;
  width: 30px;
  height: 18px;
  
}
</style>
