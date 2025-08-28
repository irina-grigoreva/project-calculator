<script setup>
import { ref } from 'vue';
import IconClouse from './icons/IconClouse.vue';

const props = defineProps({
  viewPopup: Boolean,
  viewPopupError: Boolean,
  buttonClass: String,
});

const emit = defineEmits(['update:viewPopup', 'update:viewPopupError']);

function closePopup() {
  emit('update:viewPopup', false);
  emit('update:viewPopupError', false);
  emit('update:buttonClass', '');
}
</script>

<template>
  <div id="marketo-popup">
    <div class="container">
      <button class="btn-clouse" @click="closePopup"><IconClouse /></button>
      <slot></slot>
    </div>
  </div>
</template>
