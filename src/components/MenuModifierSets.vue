<template>
  <div>
    <div
      class="bordered-box q-mb-md"
      v-for="(modifierSet, i) of modifierSets"
      :key="i"
    >
      <q-select
        dropdown-icon="keyboard_arrow_down"
        class="type-name col-12 q-pb-md"
        option-label="name"
        option-value="id"
        v-model="modifierSet.modifierSet"
        :options="allModifierSets"
        label="Modifier Sets"
      >
      </q-select>
      <q-input
        class="type-name col-12 q-pb-md"
        v-model="modifierSet.maxSelectedModifiers"
        placeholder="Free Items Count"
      />
      <q-btn
        padding="sm"
        color="red"
        icon="remove"
        @click="remove(modifierSet)"
      />
    </div>
  </div>
</template>
<script>
export default {
  props: {
    modifierSets: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      set: null,
      allModifierSets: []
    };
  },
  async mounted() {
    const res = await this.$http.modifiers.get(
      this.$store.getters.restaurant.id
    );
    this.allModifierSets = res.data;
    this.modifierSets.map(
      s =>
        (s.modifierSet = this.allModifierSets.find(
          el => s.modifierSetId == el.id
        ))
    );
  },
  methods: {
    remove(modifierSet) {
      this.$emit("remove", modifierSet);
    }
  }
};
</script>
