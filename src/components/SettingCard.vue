<template>
  <div class="setting-card">
    <q-icon
      name="more_vert"
      class="cursor-pointer"
      @click="thresholdModal = true"
      v-if="$store.getters.isAdmin || $store.getters.isEditor"
    />
    <!-- <div>{{ $t("tiers.threshold_period") }}</div> -->
    <h2 class="text-primary">{{ obj.value }} Months</h2>
    <q-dialog
      v-model="thresholdModal"
      transition-show="flip-down"
      transition-hide="flip-up"
    >
      <q-card>
        <q-bar>
          <h3 class="text-white text-uppercase">
            <!-- {{ $t("tiers.threshold_period") }} -->
          </h3>
          <q-space />
          <q-btn dense flat icon="close" color="white" v-close-popup> </q-btn>
        </q-bar>

        <q-card-section>
          <h3 class="q-mt-none text-weight-medium">
            <!-- {{ $t("tiers.threshold_period") }} -->
          </h3>
          <q-input
            outlined
            v-model="data.value"
            class="text-center input-complex"
            type="number"
          >
            <template v-slot:prepend>
              <img src="@/assets/calendar.svg" alt="Calendar" />
            </template>
            <template v-slot:append>
              <span>Months</span>
            </template>
          </q-input>
          <q-btn
            class="float-right q-mt-lg"
            color="primary"
            label="Save"
            @click="editOrderThreshold"
          />
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
export default {
  props: {
    obj: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      data: {
        id: null,
        value: ""
      },
      thresholdModal: false
    };
  },
  created() {
    this.data.id = this.obj.id;
    this.data.value = this.obj.value;
  },
  methods: {
    editOrderThreshold() {
      const self = this;
      this.$http.tier
        .editOrderThreshold(this.data.id, { value: this.data.value })
        .then(function() {
          self.$emit("change", self.data.value);
          self.thresholdModal = false;
        })
        .catch(function(err) {
          self.$q.notify({
            color: "negative",
            icon: "warning",
            position: "top",
            message: err.response.data.message,
            timeout: 3000
          });
        });
    }
  }
};
</script>
