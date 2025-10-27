<template>
  <q-layout view="lHh Lpr lFf" v-if="$store.getters.accessToken">
    <q-header
      :style="miniState ? { left: '100px' } : {}"
      v-if="$route.path != '/qrgenerator'"
    >
      <q-toolbar class="text-dark d-flex items-center">
        <div
          v-if="$route.meta.params.isChild"
          class="back-button page-header"
          @click="$router.go(-1)"
        >
          <svg-back-button class="q-mr-sm" />{{ $route.name }}
        </div>
        <h2 v-else class="q-ma-none page-header">{{ $route.name }}</h2>

        <q-toolbar-title class="mobile-only">
          <q-btn flat>
            <img src="@/assets/sidebar.svg" alt="Export" />
          </q-btn>
        </q-toolbar-title>
        <q-space class="desktop-only"></q-space>
        <div class="profile row items-center">
          <img src="@/assets/notification.svg" alt="notification" />
          <img src="@/assets/line.svg" alt="Line" />
        </div>
        <div class="profile row items-center cursor-pointer">
          <div class="q-ml-md">
            <div class="row">
              <div class="full-name">
                {{ $store.state.user.firstName }}
              </div>
              <q-icon name="expand_more" />
            </div>
            <!-- <span class="email">{{ $store.state.user.email }}</span> -->
          </div>

          <q-menu
            :offset="[-15, 0]"
            transition-show="flip-down"
            transition-hide="flip-up"
            content-class="profile-dropdown"
            auto-close
          >
            <div class="arrow-up"></div>
            <div class="row no-wrap column">
              <div class="menu-header q-px-sm">
                <div class="text-white">
                  {{
                    $store.state.user.firstName +
                      " " +
                      $store.state.user.lastName
                  }}
                </div>
                <span class="text-white">{{ $store.state.user.email }}</span>
              </div>
              <q-list>
                <q-item
                  clickable
                  tag="a"
                  to="/profile"
                  class="profile-link"
                  @click.native="showChildren = false"
                >
                  <q-item-section avatar>
                    <svg-profile></svg-profile>
                  </q-item-section>
                  <q-item-section>Profile</q-item-section>
                </q-item>

                <q-item clickable tag="div" @click="logout()">
                  <q-item-section avatar class="q-pt-xs">
                    <svg-turnoff></svg-turnoff>
                  </q-item-section>
                  <q-item-section>Sign Out</q-item-section>
                </q-item>
              </q-list>
            </div>
          </q-menu>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-if="$route.path != '/qrgenerator'"
      @click.capture="drawerClick"
      :width="300"
      :breakpoint="500"
      show-if-above
      :mini="!leftDrawerOpen || miniState"
      :class="miniState ? 'miniState' : ''"
    >
      <div class="info-block text-center q-px-md">
        <div class="row justify-between items-center">
          <svg-home-logo v-if="!miniState" />
          <svg-home-logo-middle v-else />
          <div class="flex nowrap items-center">
            <svg-settings v-if="!miniState" @click="showing = !showing" />
            <q-menu v-if="!miniState" v-model="showing" auto-close>
              <q-list>
                <q-item-label header>Sidebar Settings</q-item-label>
                <q-item clickable tag="a" to="/archived-restaurants">
                  <div class="row">
                    <q-item-section avatar><SvgArchived /></q-item-section>
                    <q-item-section>
                      <q-item-label> Show Archived </q-item-label>
                    </q-item-section>
                  </div>
                </q-item>
                <q-item clickable tag="a">
                  <div class="row">
                    <q-item-section avatar><SvgArrowDown /></q-item-section>
                    <q-item-section>
                      <q-item-label> Expand All Folders </q-item-label>
                    </q-item-section>
                  </div>
                </q-item></q-list
              ></q-menu
            >
            <q-btn
              class="q-ml-sm arrow-btn"
              flat
              @click="miniState = !miniState"
              color="white"
              :icon="
                miniState
                  ? 'keyboard_double_arrow_right'
                  : 'keyboard_double_arrow_left'
              "
            ></q-btn>
          </div>
        </div>
      </div>
      <q-list class="drawer-nav">
        <q-item
          tag="div"
          clickable
          :class="{ expanded: showChildren }"
          @click="showChildren = !showChildren"
          :style="{ borderRadius: 0, width: '100%' }"
        >
          <div
            class="row  restaurants-slide"
            :class="miniState ? 'justify-center' : 'justify-between'"
          >
            <div class="row">
              <q-item-section>
                <q-item-label>Restaurants</q-item-label>
              </q-item-section>
              <q-item-section side class="q-pl-none">
                <q-icon
                  class="text-white"
                  :name="showChildren ? 'expand_less' : 'expand_more'"
                />
              </q-item-section>
            </div>
          </div>
        </q-item>
        <transition name="slide">
          <div class="nav-children restaurants-list" v-if="showChildren">
            <q-item clickable tag="a" to="/add-restaurant">
              <div
                class="row  restaurants-slide"
                :class="miniState ? 'justify-center' : 'justify-between'"
              >
                <div class="row">
                  <q-item-section>
                    <q-item-label class="text-underline"
                      >Add Restaurant</q-item-label
                    >
                  </q-item-section>
                  <q-item-section side class="q-pl-none">
                    <q-icon class="text-white" name="add" />
                  </q-item-section>
                </div>
              </div>
            </q-item>
            <q-item
              clickable
              tag="a"
              v-for="(restaurant, i) of restaurants"
              :key="i"
              @click="getRestaurant(restaurant)"
              :to="`/settings/restaurant/${restaurant.id}`"
              :id="`restaurant-${restaurant.id}`"
              :class="{
                'active-restaurant':
                  $store.getters.restaurant &&
                  restaurant.id === $store.getters.restaurant.id
              }"
            >
              <div class="row">
                <q-item-section avatar v-if="miniState">
                  <img
                    class="restaurant-logo"
                    :src="getLogo(restaurant)"
                    alt=""
                  />
                </q-item-section>

                <q-item-section v-else>
                  <q-item-label>
                    {{ restaurant.name }}
                  </q-item-label>
                </q-item-section>
              </div>
            </q-item>
          </div>
        </transition>
      </q-list>
      <SvgSidebarLineMini class="cursor-row-resize" v-if="miniState" />
      <SvgSidebarLine class="cursor-row-resize" v-else />
      <q-list class="drawer-nav">
        <q-item
          tag="div"
          clickable
          :class="{ expanded: showData }"
          @click="showData = !showData"
          :style="{ borderRadius: 0, width: '100%' }"
        >
          <div class="row">
            <q-item-section>
              <q-item-label>Manage Restaurant</q-item-label>
            </q-item-section>
            <q-item-section side class="q-pl-none">
              <q-icon
                class="text-white"
                :name="showData ? 'expand_less' : 'expand_more'"
              />
            </q-item-section>
          </div>
        </q-item>
        <transition name="slide">
          <div class="nav-children" v-if="showData">
            <div v-for="(item, i) in datas" :key="i">
              <q-item
                clickable
                tag="a"
                :to="item.to"
                :disable="!$store.getters.restaurant"
              >
                <div class="row">
                  <q-item-section avatar>
                    <component :is="item.icon" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>
                      {{ item.name }}
                    </q-item-label>
                  </q-item-section>
                </div>
              </q-item>
            </div>
          </div>
        </transition>
      </q-list>
    </q-drawer>

    <q-page-container :style="miniState ? { paddingLeft: '100px' } : {}">
      <router-view></router-view>
    </q-page-container>
  </q-layout>
  <div v-else>
    <router-view></router-view>
  </div>
</template>

<script>
import SvgProfile from "@/components/svg/profile";
import SvgHomeLogo from "@/components/svg/home-logo";
import SvgHomeLogoMiddle from "@/components/svg/home-logo-middle";
import SvgSidebarLine from "@/components/svg/sidebar-line";
import SvgSidebarLineMini from "@/components/svg/sidebar-line-mini";
import SvgAnalytics from "@/components/svg/analytics";
import SvgTurnoff from "@/components/svg/turnoff";
import SvgSettings from "@/components/svg/settings";
import SvgSettingsSidebar from "@/components/svg/settings-sidebar";
import SvgOrders from "@/components/svg/orders";
import SvgQrcodes from "@/components/svg/qrcodes";
import SvgMenus from "@/components/svg/menus";
import SvgWaiters from "@/components/svg/waiters";
import SvgIntegrations from "@/components/svg/integrations";
import SvgBackButton from "@/components/svg/back-button";
import SvgArchived from "@/components/svg/archived";
import SvgArrowDown from "@/components/svg/arrow-down";
export default {
  name: "LayoutDefault",
  components: {
    SvgTurnoff,
    SvgHomeLogo,
    SvgArrowDown,
    SvgSidebarLine,
    SvgSidebarLineMini,
    SvgHomeLogoMiddle,
    SvgBackButton,
    SvgArchived,
    SvgSettings,
    SvgProfile
  },
  created() {},
  data() {
    return {
      leftDrawerOpen: true,
      showChildren: true,
      showData: false,
      miniState: false,
      datas: [],
      base_url: null,
      showing: false,
      restaurants: []
    };
  },
  async mounted() {
    this.getData();
    if (this.$store.getters.user) await this.$store.dispatch("getAccount");
    this.base_url = process.env.VUE_APP_API_URL;
    if (this.$store.getters.restaurant) {
      this.showData = true;
      this.datas = [
        {
          to: `/dashboard`,
          name: "Dashboard",
          icon: SvgAnalytics,
          condition: `${this.$store.getters.restaurant}`
        },

        {
          to: `/orders`,
          name: "Orders",
          icon: SvgOrders,
          condition: `${this.$store.getters.restaurant}`
        },
        {
          to: `/menus`,
          name: "Menus",
          icon: SvgMenus,
          condition: `${this.$store.getters.restaurant}`
        },
        {
          to: `/waiters`,
          name: "Waiters",
          icon: SvgWaiters,
          condition: `${this.$store.getters.restaurant}`
        },

        {
          to: `/qr-codes`,
          name: "QR Codes",
          icon: SvgQrcodes,
          condition: `${this.$store.getters.restaurant}`
        },
        {
          to: `/integrations`,
          name: "Integrations",
          icon: SvgIntegrations,
          condition: `${this.$store.getters.restaurant}`
        },
        {
          to: `/settings/restaurant/${this.$store.getters.restaurant.id}`,
          name: "Settings",
          icon: SvgSettingsSidebar,
          condition: `${this.$store.getters.restaurant}`
        }
      ];
    }
  },
  methods: {
    async getData() {
      const res = await this.$http.restaurant.get();
      this.restaurants = res.data;
    },
    logout() {
      this.showChildren = false;
      this.$store.commit("USER_LOGOUT");
      this.$router.push("/login");
    },
    getLogo(restaurant) {
      return restaurant.logo
        ? this.base_url + restaurant.logo.thumbnail
        : require("./assets/placeholder.png");
    },
    drawerClick(e) {
      if (this.miniState.value) {
        this.miniState.value = false;
        e.stopPropagation();
      }
    },
    moveDrawer() {
      console.log(this.miniState, this.leftDrawerOpen);
      this.drawer = !this.drawer;
      this.miniState = !this.miniState;
      this.leftDrawerOpen = !this.leftDrawerOpen;
    },
    async getRestaurant(restaurant) {
      if (!restaurant) {
        location.href = "/add-restaurant";
      }
      if (restaurant) {
        this.$store.commit("SET_RESTAURANT", restaurant);
        location.href = "/dashboard";
        this.showChildren = true;
        this.showData = true;
      }
    }
  }
};
</script>

<style></style>
