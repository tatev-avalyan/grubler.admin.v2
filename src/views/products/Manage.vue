<template>
  <div class="add-product">
    <div class="q-pa-md container">
      <div class="spinner-overlay" v-if="loading">
        <q-spinner color="primary" size="3em" />
      </div>

      <q-form
        v-else
        @submit="$route.params.id ? update() : add()"
        ref="productForm"
        class="q-gutter-md"
      >
        <h3 class="page-subtitle">Attached Files</h3>
        <image-uploader
          :initial="product.image"
          @change="updateGallery"
          :max="1"
        />
        <q-input
          class="type-name col-12"
          v-model="product.name"
          :rules="[required]"
          placeholder="Name of Food Item"
        />
        <q-select
          dropdown-icon="keyboard_arrow_down"
          class="col-12"
          option-label="name"
          option-value="id"
          v-model="category"
          :options="categories"
          label="Category"
          :rules="[required]"
        >
        </q-select>
        <q-input
          class="type-name col-12 q-pb-md"
          v-model="product.description"
          placeholder="Details (optional)"
        />
        <q-input
          class="type-name col-12"
          v-model="product.price"
          type="number"
          :rules="[required]"
          placeholder="Item Price"
        >
          <template v-slot:prepend>
            <q-icon name="attach_money" />
          </template>
        </q-input>
        <div class="bordered-box">
          <div class="row justify-between items-center">
            <div class="flex text-bold">
              Item
              <div class="text-secondary q-px-xs ">Options</div>
              (optional)
            </div>
            <q-btn padding="sm" color="primary" icon="add" @click="addOption" />
          </div>
          <menu-item-options
            v-if="options.length > 0"
            :options="options"
            class="q-my-md"
            @remove="deleteOption($event)"
          />
        </div>
        <div class="bordered-box">
          <div class="row justify-between items-center">
            <div class="flex text-bold">
              Add Modifier Set
            </div>
            <q-btn
              padding="sm"
              color="primary"
              icon="add"
              @click="addModifierSet"
            />
          </div>
          <menu-modifier-sets
            v-if="modifierSets.length > 0"
            :modifierSets="modifierSets"
            class="q-my-md"
            @remove="deleteModifierSet($event)"
          />
        </div>
        <q-checkbox
          class="col-4"
          label="Available (Food in Stock)"
          v-model="product.isAvailable"
        ></q-checkbox>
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
import ImageUploader from "@/components/ImageUploader";
import MenuItemOptions from "@/components/MenuItemOptions.vue";
import MenuModifierSets from "@/components/MenuModifierSets.vue";
export default {
  components: { ImageUploader, MenuItemOptions, MenuModifierSets },
  data() {
    return {
      loading: false,
      required: required,
      product: {
        isAvailable: false
      },
      options: [],
      modifierSets: [],
      categories: [],
      category: null
    };
  },
  async mounted() {
    this.categories = await this.getCategories();
    this.category = await this.getCategory();
    this.product.restaurantID = this.$store.getters.restaurant.id;
    if (this.$route.params.id) {
      await this.getData();
    }
  },
  methods: {
    async createMedia(image) {
      if (image && image[0] && image[0].source) {
        const data = new FormData();
        data.append("type", "Image");
        data.append("title", this.product.name);
        data.append("description", "");
        data.append("category", "product");
        data.append("file", image[0].file);
        const res = await this.$http.media.create(data);
        delete this.product.image;
        return res.data.id;
      } else if (image && image.thumbnail) {
        delete this.product.image;
        return image.id;
      } else {
        return null;
      }
    },
    async getCategory() {
      const res = await this.$http.menu.getById(this.$route.params.menuID);
      return res.data;
    },
    async getCategories() {
      const res = await this.$http.menu.get(this.$store.getters.restaurant.id);
      return res.data.categories;
    },
    async getData() {
      try {
        const res = await this.$http.product.getById(this.$route.params.id);
        this.product = res.data;
        this.options = res.data.options;
        this.modifierSets = res.data.productModifierSet.map(el => {
          return {
            maxSelectedModifiers: el.maxSelectedModifiers,
            modifierSetId: el.modifierSet.id
          };
        });
      } catch (err) {
        console.log(err);
      }
    },
    async add() {
      this.product.imageID = await this.createMedia(this.product.image);
      this.product.categoryID = this.category.id;
      this.product.price = +this.product.price;
      this.product.options = this.options;
      this.modifierSets.map(m => {
        if (m.modifierSet) {
          m.modifierSetId = m.modifierSet.id;
          m.maxSelectedModifiers = +m.maxSelectedModifiers;
          delete m.modifierSet;
        }
      });
      this.product.modifierSets = this.modifierSets;

      const success = await this.$refs.productForm.validate();
      if (success) {
        try {
          const res = await this.$http.product.create(this.product);
          this.$q.notify({
            color: "positive",
            icon: "done",
            position: "top",
            message: "Product Created Successfully!",
            timeout: 3000
          });
          this.$router.push(
            `/menu/${this.$route.params.menuID}/product/${res.data.id}`
          );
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
      this.product.restaurantID = this.$store.getters.restaurant.id;
      this.product.imageID = await this.createMedia(this.product.image);
      this.product.categoryID = this.category.id;
      delete this.product.category;
      delete this.product.productModifierSet;
      delete this.product.addons;
      this.product.price = +this.product.price;
      this.product.options = this.options;
      this.modifierSets.map(m => {
        if (m.modifierSet) {
          m.modifierSetId = m.modifierSet.id;
          m.maxSelectedModifiers = +m.maxSelectedModifiers;
          delete m.modifierSet;
        }
      });
      this.product.modifierSets = this.modifierSets;
      try {
        await this.$http.product.update(this.product);
        this.$q.notify({
          color: "positive",
          icon: "done",
          position: "top",
          message: "Product Updated Successfully!",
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
    },
    updateGallery(data) {
      this.product.image = data;
    },
    deleteOption(e) {
      const index = this.options.indexOf(e);
      this.options.splice(index, 1);
    },
    addOption() {
      this.options.push({
        label: "",
        price: null
      });
    },
    deleteModifierSet(e) {
      const index = this.modifierSets.indexOf(e);
      this.modifierSets.splice(index, 1);
    },
    addModifierSet() {
      this.modifierSets.push({
        modifierSet: null,
        maxSelectedModifiers: null
      });
    }
  }
};
</script>
