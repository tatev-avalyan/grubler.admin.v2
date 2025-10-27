<template>
  <div class="q-pb-lg">
    <div class="spinner-overlay" v-if="loading">
      <q-spinner color="primary" size="3em" />
    </div>

    <div v-else class="restaurants q-my-lg">
      <div class="row">
        <div class="col-4" v-for="(restaurant, i) of data" :key="i">
          <q-card
            class="restaurant-card"
            :class="
              $store.getters.restaurant &&
              $store.getters.restaurant.id == restaurant.id
                ? 'selected'
                : ''
            "
          >
            <q-card-section horizontal>
              <q-card-section
                class="col-7"
                @click="manage('update', restaurant)"
              >
                <div class="text-h5 text-secondary q-mt-sm q-mb-xs">
                  {{ restaurant.name }}
                </div>
                <div class="text-caption text-grey">
                  {{ restaurant.description }}
                </div>
              </q-card-section>

              <q-card-section
                class="col-4 flex flex-center"
                @click="manage('update', restaurant)"
              >
                <q-img
                  class="rounded-borders"
                  :src="
                    restaurant.logo
                      ? baseUrl + restaurant.logo.thumbnail
                      : '../../assets/placeholder.png'
                  "
                />
              </q-card-section>
              <q-card-section class="col-1 flex flex-start">
                <q-icon name="close" @click="deleteModal = true"></q-icon>
              </q-card-section>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-4">
          <q-card
            class="restaurant-card add-button"
            @click="manage('create', {})"
            >+</q-card
          >
        </div>
      </div>
    </div>
    <delete-modal
      name="restaurant"
      endpoint="restaurant"
      :model="deleteModal"
      :data="restaurant"
      @close="deleteModal = $event"
      @remove="remove($event)"
    ></delete-modal>
  </div>
</template>
<script>
import { limits } from "@/utils/filter";
import typeaheadDelay from "@/helpers/typeaheadDelay";
import DeleteModal from "@/components/modals/DeleteModal";
export default {
  components: { DeleteModal },
  data() {
    return {
      deleteModal: false,
      typeaheadDelay: typeaheadDelay.typeaheadDelay,
      initialPagination: {
        page: 1,
        rowsPerPage: 8,
        rowsNumber: 0,
        pageCount: 1,
        total: 1
      },
      search: null,
      loading: false,
      limits: limits,
      data: [],
      restaurant: {},
      columns: [
        {
          name: "firstName",
          align: "left",
          label: "Firstname",
          field: "firstName"
        },
        {
          name: "lastName",
          align: "left",
          label: "Lastname",
          field: "lastName"
        },
        {
          name: "email",
          align: "left",
          label: "Email",
          field: "email"
        },
        {
          name: "phone",
          align: "left",
          label: "Phone number",
          field: "phone"
        },
        {
          name: "actions",
          align: "right",
          label: "Actions"
        }
      ],
      baseUrl: null
    };
  },
  created() {
    this.getData();
    this.baseUrl = process.env.VUE_APP_API_URL;
  },
  methods: {
    async getData() {
      this.loading = true;
      const res = await this.$http.restaurant.get();
      this.data = res.data;
      this.loading = false;
    },
    openDeleteModal(restaurant) {
      this.restaurant = restaurant;
      this.deleteModal = true;
    },
    remove(e) {
      const index = this.data.indexOf(e);
      this.data.splice(index, 1);
    },
    manage(action, data) {
      if (action == "update") {
        this.$store.commit("SET_RESTAURANT", data);
      }
      this.$router.push(action == "update" ? `/dashboard` : "/add-restaurant");
      location.reload();
    }
  }
};
</script>
