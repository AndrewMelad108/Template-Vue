import { createI18n } from "vue-i18n";
import en from "./locales/en.json";
import ae from "./locales/ae.json";

const i18n = createI18n({
  locale: "en",
  messages: {
    en,
    ae,
  },
});

export default i18n;
