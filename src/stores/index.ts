import { defineStore } from "pinia";
import i18n from "@/i18n";

export const useAppStore = defineStore("app", {
  state: () => ({
    locale: "en",
    rtlClass: "ltr",
    languageList: [
      { code: "ar", name: "Arabic" },
      { code: "en", name: "English" },
    ],
  }),
  actions: {
    toggleRTL(payload: any = null) {
      payload = payload || this.rtlClass; // rtl, ltr
      localStorage.setItem("rtlClass", payload);
      this.rtlClass = payload;
      document
        .querySelector("html")
        ?.setAttribute("dir", this.rtlClass || "ltr");
    },
    toggleLocale(payload: any = null) {
      payload = payload || this.locale;
      i18n.global.locale = payload; // Corrected line
      localStorage.setItem("i18n_locale", payload);
      this.locale = payload;
      if (this.locale?.toLowerCase() === "ar") {
        this.toggleRTL("rtl");
      } else {
        this.toggleRTL("ltr");
      }
    },
  },
});
