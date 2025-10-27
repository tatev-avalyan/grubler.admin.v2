import axios from "axios";
import store from "../store";
import headers from "./ApiHeaders";
const instance = axios.create({
  baseURL: process.env.VUE_APP_API_URL,
  timeout: 30000
});

instance.interceptors.request.use(config => {
  config.headers = headers();
  return config;
});
instance.interceptors.response.use(
  response => response,
  error => {
    if (error.message === "Unauthorized") {
      this.$store.commit("USER_LOGOUT");
      this.$router.push("/login");
    }

    throw error;
  }
);
const service = {
  auth: {
    login(data) {
      return instance({
        url: "auth/login",
        method: "post",
        data
      });
    },
    register(data) {
      return instance({
        url: "auth/register",
        method: "post",
        data
      });
    },
    getAccount() {
      return instance({
        url: "account",
        method: "get"
      });
    },
    changePassword(data) {
      return instance({
        url: `partner/change-password`,
        method: "put",
        data
      });
    }
  },
  account: {
    get() {
      return instance({
        url: `account`,
        method: "get"
      });
    },
    update(data) {
      return instance({
        url: `account`,
        method: "put",
        data
      });
    },
    changePassword(data) {
      return instance({
        url: `account/change-password`,
        method: "put",
        data
      });
    },
    updateEmail(data) {
      return instance({
        url: `account/change-email`,
        method: "put",
        data
      });
    }
  },
  user: {
    update(data) {
      return instance({
        url: `partner/${store.getters.user.id}`,
        method: "patch",
        data
      });
    },
    get() {
      return instance({
        url: `partner/${store.getters.user.id}`,
        method: "get"
      });
    }
  },
  restaurant: {
    get() {
      return instance({
        url: `${store.getters.user.role.key}/restaurant`,
        method: "get"
      });
    },
    getArchived() {
      return instance({
        url: `${store.getters.user.role.key}/restaurant/archived`,
        method: "get"
      });
    },
    getById(id) {
      return instance({
        url: `${store.getters.user.role.key}/restaurant/by-id/${id}`,
        method: "get"
      });
    },
    getCountries() {
      return instance({
        url: `metadata/countries`,
        method: "get"
      });
    },
    getCurrencies() {
      return instance({
        url: `metadata/currencies`,
        method: "get"
      });
    },
    getLocations() {
      return instance({
        url: `restaurant/get-locations`,
        method: "get"
      });
    },
    create(data) {
      return instance({
        url: `${store.getters.user.role.key}/restaurant`,
        method: "post",
        data
      });
    },
    update(data) {
      return instance({
        url: `${store.getters.user.role.key}/restaurant/${data.id}`,
        method: "put",
        data
      });
    },

    delete(id) {
      return instance({
        url: `${store.getters.user.role.key}/restaurant/${id}`,
        method: "delete"
      });
    }
  },
  menu: {
    get(id) {
      return instance({
        url: `category/restaurant/${id}`,
        method: "get"
      });
    },
    getById(id) {
      return instance({
        url: `/category/${id}`,
        method: "get"
      });
    },
    create(data) {
      return instance({
        url: `/category`,
        method: "post",
        data
      });
    },
    update(data) {
      return instance({
        url: `/category/${data.id}`,
        method: "put",
        data
      });
    },
    delete(id) {
      return instance({
        url: `category/${id}`,
        method: "delete"
      });
    }
  },
  product: {
    get(id) {
      return instance({
        url: `category/${id}`,
        method: "get"
      });
    },
    getById(id) {
      return instance({
        url: `product/${id}`,
        method: "get"
      });
    },
    create(data) {
      return instance({
        url: `/product`,
        method: "post",
        data
      });
    },
    update(data) {
      return instance({
        url: `/product/${data.id}`,
        method: "put",
        data
      });
    },
    delete(id) {
      return instance({
        url: `product/${id}`,
        method: "delete"
      });
    }
  },
  modifiers: {
    get(id) {
      return instance({
        url: `modifiers/${id}`,
        method: "get"
      });
    }
  },
  waiter: {
    get(id) {
      return instance({
        url: `waiter/by-restaurantId/${id}`,
        method: "get"
      });
    },
    getById(id) {
      return instance({
        url: `waiter/${id}`,
        method: "get"
      });
    },
    create(data) {
      return instance({
        url: `waiter`,
        method: "post",
        data
      });
    },
    update(data) {
      return instance({
        url: `waiter/${data.id}`,
        method: "put",
        data
      });
    },
    updatePassword(data) {
      return instance({
        url: `waiter/update-password/${data.id}`,
        method: "put",
        data
      });
    },
    delete(id) {
      return instance({
        url: `waiter/${id}`,
        method: "delete"
      });
    }
  },
  analytics: {
    getAsPartner(restaurantID, month) {
      return instance({
        url: `/analytics/scans-count/analytics/author/${month}/${restaurantID}`,
        method: "get"
      });
    },
    getAsAdmin(restaurantID, month) {
      return instance({
        url: `/analytics/scans-count/analytics/others/${month}/${restaurantID}`,
        method: "get"
      });
    }
  },
  order: {
    get(params) {
      return instance({
        url: `${store.getters.user.role.key}/order`,
        method: "get",
        params
      });
    }
  },
  media: {
    create(data) {
      return instance({
        url: "media",
        method: "post",
        data
      });
    }
  }
};
export default service;
