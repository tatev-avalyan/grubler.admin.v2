<template>
  <div class="q-pb-lg">
    <div class="spinner-overlay" v-if="loading">
      <q-spinner color="primary" size="3em" />
    </div>
    <div v-else class="products q-my-lg">
      <draggable v-model="data">
        <transition-group tag="div" class="grid row" name="grid">
          <div class="col-4" v-for="(product, i) of data" :key="i">
            <q-card
              class="product-card"
              :class="product.isAvailable ? '' : 'notPublished'"
            >
              <q-card-section horizontal class="row justify-between ">
                <q-card-section
                  class="col-7"
                  @click="manage('update', product)"
                >
                  <div class="text-h5 text-secondary q-mt-sm q-mb-xs">
                    {{ product.name }}
                  </div>
                  <div class="text-caption text-grey ellipsis">
                    {{ product.description }}
                  </div>
                  <div>
                    <span class="text-caption text-grey">Price: </span
                    ><span class="text-secondary text-caption"
                      >${{ product.price }}</span
                    >
                  </div>
                </q-card-section>

                <q-card-section
                  class="col-4 flex flex-center"
                  @click="manage('update', product)"
                >
                  <q-img
                    class="rounded-borders"
                    :src="
                      product.image
                        ? baseUrl + product.image.thumbnail
                        : '../../assets/placeholder.png'
                    "
                  />
                </q-card-section>
                <q-card-section class="col-1 q-pa-none">
                  <q-btn flat round dense @click="openDeleteModal(product)">
                    <q-icon size="1.5em" name="close"></q-icon>
                  </q-btn>
                </q-card-section>
              </q-card-section>
              <q-card-section horizontal class="items-end">
                <q-card-section
                  v-if="!product.isAvailable"
                  bottom
                  class="absolute disable-button"
                  align="right"
                >
                  <q-icon
                    size="2em"
                    class="text-red"
                    name="hide_source"
                  ></q-icon
                ></q-card-section>
              </q-card-section>
            </q-card>
          </div>
        </transition-group>
      </draggable>
      <div class="row">
        <div class="col-4">
          <q-card class="product-card add-button " @click="manage('create', {})"
            >+</q-card
          >
        </div>
      </div>
    </div>
    <delete-modal
      name="product"
      endpoint="product"
      :model="deleteModal"
      :data="product"
      @close="deleteModal = $event"
      @remove="remove($event)"
    ></delete-modal>
  </div>
</template>
<script>
import draggable from "vuedraggable";
import DeleteModal from "@/components/modals/DeleteModal";
export default {
  components: { DeleteModal, draggable },
  data() {
    return {
      deleteModal: false,
      product: {},
      data: [],
      loading: false,
      baseUrl: null
    };
  },
  async mounted() {
    this.baseUrl = process.env.VUE_APP_API_URL;
    if (this.$store.getters.restaurant) await this.getData();
  },
  methods: {
    async getData() {
      this.loading = true;
      const res = await this.$http.product.get(this.$route.params.id);
      this.data = res.data.products;
      this.loading = false;
    },
    openDeleteModal(product) {
      this.product = product;
      this.deleteModal = true;
    },
    remove(e) {
      const index = this.data.indexOf(e);
      this.data.splice(index, 1);
    },
    manage(action, data) {
      this.$router.push({
        path:
          action == "update"
            ? `/menu/${this.$route.params.id}/product/${data.id}`
            : `/menu/${this.$route.params.id}/add-product`
      });
      location.reload();
    }
  }
};
</script>
