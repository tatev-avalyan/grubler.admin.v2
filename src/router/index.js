import store from "@/store";
import Login from "@/views/auth/Login.vue";
import NotFound from "@/views/NotFound.vue";
import Profile from "@/views/auth/Profile.vue";
import Register from "@/views/auth/Register.vue";
import Restaurants from "@/views/restaurant/List.vue";
import Restaurant from "@/views/restaurant/Manage.vue";
import Menus from "@/views/menus/List.vue";
import Menu from "@/views/menus/Manage.vue";
import Products from "@/views/products/List.vue";
import AddProduct from "@/views/products/Manage.vue";
import Product from "@/views/products/Manage.vue";
import Waiters from "@/views/waiter/List.vue";
import AddWaiter from "@/views/waiter/Add.vue";
import Waiter from "@/views/waiter/Update.vue";
import Analytics from "@/views/Analytics.vue";
import Orders from "@/views/orders/List.vue";
import QrCodes from "@/views/qr-codes/index.vue";
import QrGenerator from "@/views/qr-codes/QrGenerator.vue";
import Integrations from "@/views/integrations/List.vue";
import Vue from "vue";
import VueRouter from "vue-router";
Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Dashboard",
    redirect: "/restaurants"
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: Analytics,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/profile",
    name: "Profile",
    component: Profile,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      params: {
        isChild: false
      },
      requiresAuth: true
    }
  },
  {
    path: "/login",
    name: "login",
    component: Login,
    meta: {
      authorizedRoles: [],
      requiresAuth: false,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/register",
    name: "register",
    component: Register,
    meta: {
      authorizedRoles: [],
      requiresAuth: false,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "*",
    name: "Not Found",
    component: NotFound,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/restaurants",
    name: "Restaurants",
    component: Restaurants,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/add-restaurant",
    name: "Add Restaurant",
    component: Restaurant,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: true
      }
    }
  },
  {
    path: "/settings/restaurant/:id",
    name: "Restaurant",
    component: Restaurant,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/menus",
    name: "Menus",
    component: Menus,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/menu/:id",
    name: "Menu",
    component: Menu,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: true
      }
    }
  },
  {
    path: "/add-menu",
    name: "Add Menu",
    component: Menu,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: true
      }
    }
  },
  {
    path: "/menu/:id/products",
    name: "Products",
    component: Products,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: true
      }
    }
  },
  {
    path: "/menu/:menuID/add-product",
    name: "Add Product",
    component: AddProduct,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: true
      }
    }
  },
  {
    path: "/menu/:menuID/product/:id",
    name: "Product",
    component: Product,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: true
      }
    }
  },
  {
    path: "/waiters",
    name: "Waiters",
    component: Waiters,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/add-waiter",
    name: "Add Waiter",
    component: AddWaiter,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: true
      }
    }
  },
  {
    path: "/waiter/:id",
    name: "Waiter",
    component: Waiter,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: true
      }
    }
  },

  {
    path: "/orders",
    name: "Orders",
    component: Orders,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/qr-codes",
    name: "Print QR codes",
    component: QrCodes,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/qrgenerator",
    name: "Qr Generator",
    component: QrGenerator,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  },
  {
    path: "/integrations",
    name: "Integrations",
    component: Integrations,
    meta: {
      authorizedRoles: ["Admin", "Partner"],
      requiresAuth: true,
      params: {
        isChild: false
      }
    }
  }
];

const router = new VueRouter({
  mode: "history",
  routes
});

router.beforeEach((to, _from, next) => {
  let isLoggedIn = store.getters.accessToken;
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!isLoggedIn && to.path !== "/register") {
      next({ path: "/login" });
    }
  }
  if (to.matched.some(record => !record.meta.requiresAuth)) {
    if (isLoggedIn) {
      next({ path: "/" });
    }
  }
  next();
});

export default router;
