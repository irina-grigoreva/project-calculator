<script setup>
import { ref } from 'vue';
import PopupItem from './PopupItem2.vue';

let viewPopup = ref(false);

function openMarketoPopup() {
  if (!window.MktoForms2) {
    console.error('Marketo script not loaded');
    return;
  }

  viewPopup.value = true;

  MktoForms2.loadForm('//pages.app.com', '809-EOG-429', 2711, function (form) {
    form.onSuccess(function (values, followUpUrl) {
      viewPopup.value = false;
      return false;
    });
  });
}
</script>

<template>
  <div class="alert-row">
    <div class="alert-banner">
      <h3>Want to calculate potential tariffs on more items?</h3>
      <div class="button" href="" @click="openMarketoPopup">Talk to an expert</div>
    </div>
  </div>
  <PopupItem v-if="viewPopup" v-model:viewPopup="viewPopup">
    <h2>Connect with an Expert and Calculate Your Tariff Exposure</h2>
    <form id="mktoForm_2711"></form>
  </PopupItem>
</template>

<style scoped>
.form-button-row {
  padding: 40px 0;
}
</style>
