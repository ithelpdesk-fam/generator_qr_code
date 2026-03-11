import { createRouter, createWebHashHistory } from "@ionic/vue-router";
import { RouteRecordRaw } from "vue-router";
import RegisterPage from "../views/RegisterPage.vue";
import GeneratorPage from "../views/GeneratorPage.vue";
import { UserService } from "../services/UserService";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/generator",
  },
  {
    path: "/register",
    name: "Register",
    component: RegisterPage,
  },
  {
    path: "/generator",
    name: "Generator",
    component: GeneratorPage,
  },
];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const hasUser = await UserService.hasUser();
  if (to.name !== "Register" && !hasUser) {
    next({ name: "Register" });
  } else if (to.name === "Register" && hasUser) {
    next({ name: "Generator" });
  } else {
    next();
  }
});

export default router;
