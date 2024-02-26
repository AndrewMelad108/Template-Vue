<template>
  <div class="text-red-500 ml-6 ms-10 mt-10">{{ $t("Home") }}</div>
  <button @click="toggleLanguage(store.rtlClass === 'rtl' ? 'en' : 'ar')">
    lang
  </button>
</template>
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
