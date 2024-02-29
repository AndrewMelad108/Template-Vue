<template>
  <RouterView />
</template>
<script setup lang="ts">
import { RouterView, useRoute } from "vue-router";
import { useAppStore } from "@/stores";
import { watch } from "vue";
const store = useAppStore();
const route = useRoute();
const toggleLanguage = (item) => {
  if (item === "ar") {
    store.locale = "ar";
    store.rtlClass = "rtl";
    store.toggleLocale("ar");
  } else {
    store.locale = "en";
    store.rtlClass = "ltr";
    store.toggleLocale("en");
  }
};
watch(
  () => route.params.lang,
  (newValue) => {
    toggleLanguage(newValue);
  }
);
</script>
