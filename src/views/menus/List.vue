<template>
  <div class="q-pb-lg">
    <div class="menus">
      <q-tabs
        v-model="tab"
        indicator-color="transparent"
        animated
        no-caps
        align="justify"
      >
        <q-tab
          v-for="(c, i) in types"
          :key="i"
          :name="c.name"
          :label="c.name"
        />
      </q-tabs>
      <q-tab-panels v-model="tab" animated>
        <q-tab-panel name="Categories">
          <div class="row justify-between items-center">
            <q-btn-toggle
              v-model="view"
              rounded
              unelevated
              toggle-color="primary"
              color="white"
              text-color="primary"
              :options="views"
            />
            <q-btn
              color="primary"
              class="save-btn q-mb-md"
              text-color="white"
              label="SYNC WITH SQUARE"
            />
          </div>
          <div v-if="view == 'cards'" class="q-mt-md">
            <menu-cards-vue :data="data" />
          </div>
          <div v-else>
            <menu-table-vue :data="data" />
          </div>
        </q-tab-panel>
        <q-tab-panel name="Modifier Sets"
          ><div class="row justify-end items-center">
            <q-btn
              color="primary"
              class="save-btn"
              text-color="white"
              label="SYNC WITH SQUARE"
            />
          </div>
          <modifier-sets-vue
        /></q-tab-panel>
      </q-tab-panels>
    </div>
  </div>
</template>
<script>
import MenuTableVue from "./MenuTable.vue";
import MenuCardsVue from "./MenuCards.vue";
import ModifierSetsVue from "./ModifierSets.vue";
export default {
  components: { MenuTableVue, MenuCardsVue, ModifierSetsVue },
  data() {
    return {
      search: null,
      data: [],
      loading: false,
      tab: "Categories",
      types: [
        {
          name: "Categories",
          value: "categories"
        },
        {
          name: "Modifier Sets",
          value: "modifier_sets"
        }
      ],
      view: "cards",
      views: [
        { icon: "grid_view", value: "cards" },
        { icon: "list", value: "list" }
      ]
    };
  },
  async mounted() {
    if (this.$store.getters.restaurant) await this.getData();
  },
  watch: {
    view: function() {
      console.log(this.view);
    }
  },
  methods: {
    async getData() {
      this.loading = true;
      const res = await this.$http.menu.get(this.$store.getters.restaurant.id);
      this.data = res.data;
      this.loading = false;
    }
  }
};
</script>
