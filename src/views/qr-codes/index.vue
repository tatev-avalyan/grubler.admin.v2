<template>
  <div class="q-pa-md container">
    <div class="qr-codes">
      <q-form @submit="generateCodes" ref="qrForm" class="q-gutter-md">
        <div class="row wrap">
          <q-select
            dropdown-icon="keyboard_arrow_down"
            option-label="name"
            option-value="value"
            class="col-3"
            v-model="type"
            :options="types"
            :rules="[required]"
          >
          </q-select>
          <q-input
            class="type-name col-12"
            v-model="count"
            :rules="[required]"
            type="number"
            v-if="type.value == 1"
            placeholder="Tables count"
          />
          <q-input
            class="type-name col-12"
            v-model="perpage"
            :rules="[required]"
            v-if="type.value == 1"
            type="number"
            placeholder="Tables perpage"
          />
          <q-input
            class="type-name col-12"
            v-model="table"
            :rules="[required]"
            v-if="type.value == 2"
            type="number"
            placeholder="Table"
          />
        </div>
        <q-btn
          color="primary"
          text-color="white"
          label="Generate Codes"
          type="submit"
        />
      </q-form>
    </div>
  </div>
</template>
<script>
import { required } from "@/utils/validations";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
export default {
  data() {
    return {
      required: required,
      types: [
        { name: "Table QRs", value: 1 },
        { name: "1 Table QR", value: 2 },
        { name: "Website QR", value: 3 }
      ],
      type: { name: "Table QRs", value: 1 },
      count: null,
      perpage: null,
      table: null,
      restaurant: null,
      slug: null
    };
  },
  created() {
    pdfMake.vfs = pdfFonts.pdfMake.vfs;
    this.restaurant = this.$store.getters.restaurant.name;
    this.slug = this.$store.getters.restaurant.slug;
  },
  methods: {
    generateCodes() {
      if (this.type.value == 1 && this.count && this.perpage <= 8) {
        window.open(
          `/qrgenerator?slug=${this.slug}&name=${this.restaurant}&count=${this.count}&type=${this.type}&perpage=${this.perpage}`,
          "_blank"
        );
      } else if (this.type.value == 2 && this.table) {
        window.open(
          `/qrgenerator?slug=${this.slug}&name=${this.restaurant}&table=${this.table}&type=${this.type.value}`,
          "_blank"
        );
      } else if (this.type.value == 3) {
        window.open(
          `/qrgenerator?slug=${this.slug}&name=${this.restaurant}&type=${this.type.value}`,
          "_blank"
        );
      }
    }
  }
};
</script>
