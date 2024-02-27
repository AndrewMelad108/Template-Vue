<template>About page</template>
<script setup lang="ts">
import { useAppStore } from "@/stores";
const store = useAppStore();
const toggleLanguage = (item) => {
  if (item === "ar") {
    store.locale = "ar";
    store.rtlClass = "rtl";
    store.toggleLocale("ar");
    console.log(store);
  } else {
    store.locale = "en";
    store.rtlClass = "ltr";
    store.toggleLocale("en");
    console.log(store);
  }
};
</script>
