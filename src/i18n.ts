import { createI18n } from "vue-i18n";
import en from "./locales/en.json";
import ar from "./locales/ae.json";

const i18n = createI18n({
  locale: "en",
  messages: {
    en,
    ar,
  },
});

export default i18n;
