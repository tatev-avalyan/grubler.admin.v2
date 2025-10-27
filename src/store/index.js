import Vue from "vue";
import Vuex from "vuex";
import createPersistedState from "vuex-persistedstate";
import service from "../services/ApiService.js";
Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    accessToken: null,
    user: null,
    role: null,
    restaurant: null
  },
  getters: {
    isAdmin(state) {
      return state.role === "Admin";
    },
    accessToken(state) {
      return state.accessToken;
    },
    user(state) {
      return state.user;
    },
    restaurant(state) {
      return state.restaurant;
    },
    account(state) {
      return state.account;
    }
  },
  mutations: {
    USER_LOGIN(state, data) {
      state.accessToken = data.accessToken;
      state.user = data.user;
      const role =
        data.user.role.key[0].toUpperCase() + data.user.role.key.slice(1);
      state.role = role;
    },

    USER_LOGOUT(state) {
      state.accessToken = null;
      state.user = null;
      state.role = null;
      state.restaurant = null;
    },
    SET_RESTAURANT(state, data) {
      state.restaurant = data;
    },
    SET_ACCOUNT(state, data) {
      state.account = data;
    }
  },
  actions: {
    async login({ commit }, data) {
      const res = await service.auth.login(data);
      commit("USER_LOGIN", res.data);
    },
    async registerUser(context, data) {
      await service.auth.register(data);
    },
    async getAccount({ commit }) {
      const res = await service.auth.getAccount();
      commit("SET_ACCOUNT", res.data);
    }
  },
  modules: {},
  plugins: [createPersistedState()]
});
