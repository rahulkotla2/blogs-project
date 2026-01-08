import type { RouterConfig } from "@nuxt/schema";

export default {
  scrollBehavior: (to, from, savedPosition) => {
    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
        top: 30,
      };
    }
  },
} satisfies RouterConfig;
