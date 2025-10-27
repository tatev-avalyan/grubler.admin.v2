<template>
  <div class="add-menu">
    <div class="q-pa-md container">
      <div class="spinner-overlay" v-if="loading">
        <q-spinner color="primary" size="3em" />
      </div>

      <q-form
        v-else
        @submit="$route.params.id ? update() : add()"
        ref="menuForm"
        class="q-gutter-md"
      >
        <q-input
          class="type-name col-12"
          v-model="menu.name"
          :rules="[required]"
          placeholder="Category"
        />
        <q-input
          class="type-name col-12 q-pb-md"
          v-model="menu.description"
          placeholder="Description (Optional)"
        />
        <q-input
          class="type-name col-12"
          v-model="menu.position"
          type="number"
          :rules="[required]"
          placeholder="Position in Category"
        />
        <div class="row wrap">
          <q-checkbox
            class="col-12"
            label="Enable Category to Publish Menu Items"
            v-model="menu.isPublished"
          ></q-checkbox>
          <q-checkbox
            v-if="menu.id"
            class="col-12"
            label="Set Main Category"
            v-model="menu.isTabMainCategory"
          ></q-checkbox>
        </div>
        <div class="row justify-end items-center">
          <q-btn
            color="primary"
            class="save-btn"
            text-color="white"
            label="SAVE"
            type="submit"
          />
        </div>
      </q-form>
    </div>
  </div>
</template>
<script>
import { required } from "@/utils/validations";
export default {
  data() {
    return {
      loading: false,
      required: required,
      menu: {
        name: null,
        position: null,
        description: null,
        restaurantId: null,
        isPublished: false
      }
    };
  },
  async mounted() {
    this.menu.restaurantId = this.$store.getters.restaurant.id;
    if (this.$route.params.id) {
      await this.getData();
    }
  },
  methods: {
    async getData() {
      this.loading = true;
      try {
        const res = await this.$http.menu.getById(this.$route.params.id);
        this.menu = res.data;
        this.loading = false;
      } catch (err) {
        console.log(err);
      }
    },

    async add() {
      this.menu.position = +this.menu.position;
      const success = await this.$refs.menuForm.validate();
      if (success) {
        try {
          const res = await this.$http.menu.create(this.menu);
          this.$q.notify({
            color: "positive",
            icon: "done",
            position: "top",
            message: "Menu Created Successfully!",
            timeout: 3000
          });
          this.$router.push(`/menu/${res.data.id}`);
        } catch (err) {
          this.$q.notify({
            color: "negative",
            icon: "warning",
            position: "top",
            message: err.message,
            timeout: 1000
          });
        }
      }
    },
    async update() {
      this.menu.position = +this.menu.position;
      try {
        await this.$http.menu.update(this.menu);
        this.$q.notify({
          color: "positive",
          icon: "done",
          position: "top",
          message: "Menu Updated Successfully!",
          timeout: 3000
        });
      } catch (err) {
        this.$q.notify({
          color: "negative",
          icon: "warning",
          position: "top",
          message: err.message,
          timeout: 1000
        });
      }
    }
  }
};
</script>
