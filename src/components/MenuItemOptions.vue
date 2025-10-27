<template>
  <div>
    <div class="bordered-box q-mb-md" v-for="(option, i) of options" :key="i">
      <q-input
        class="type-name col-12 q-pb-md"
        v-model="option.label"
        placeholder="Label"
      />
      <q-input
        class="type-name col-12 q-pb-md"
        v-model="option.price"
        placeholder="Price"
      />
      <q-btn padding="sm" color="red" icon="remove" @click="remove(option)" />
    </div>
  </div>
</template>
<script>
export default {
  props: {
    options: {
      type: Array,
      required: true
    }
  },
  methods: {
    remove(option) {
      this.$emit("remove", option);
    }
  }
};
</script>
