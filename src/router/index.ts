import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/:lang",
      children: [
        {
          path: "",
          redirect: { name: "home", params: { lang: "ar" } },
        },
        {
          path: "home",
          name: "home",
          component: () => import("../views/HomeView.vue"),
        },
        {
          path: "about",
          name: "about",
          component: () => import("../views/AboutView.vue"),
        },
      ],
    },
  ],
});
router.beforeEach((from, to, next) => {
  if (from.path === "/") {
    next({
      name: "home",
      params: {
        lang: "ar",
      },
    });
  } else {
    next();
  }
});
export default router;
