<template>
  <div class="q-pb-lg">
    <div class="spinner-overlay" v-if="loading">
      <q-spinner color="primary" size="3em" />
    </div>

    <div v-else class="analytics q-my-lg q-pa-md">
      <h1 class="text-primary">
        {{ $store.getters.restaurant.name }} Analytics
      </h1>
      <div class="select-month">
        <q-select
          label-color="primary"
          option-label="name"
          option-value="value"
          v-model="month"
          :options="months"
          @input="getData()"
        >
        </q-select>
      </div>
      <div class="total-amount bg-primary q-my-lg">{{ totalViews }}</div>
      <apexchart
        class="q-mt-lg"
        height="400"
        type="area"
        :options="options"
        :series="options.series"
      ></apexchart>
    </div>
  </div>
</template>
<script>
import VueApexCharts from "vue-apexcharts";

export default {
  components: { apexchart: VueApexCharts },
  data() {
    return {
      loading: false,
      months: [
        { value: 1, name: "January" },
        { value: 2, name: "February" },
        { value: 3, name: "March" },
        { value: 4, name: "April" },
        { value: 5, name: "May" },
        { value: 6, name: "June" },
        { value: 7, name: "July" },
        { value: 8, name: "August" },
        { value: 9, name: "September" },
        { value: 10, name: "October" },
        { value: 11, name: "November" },
        { value: 12, name: "December" },
      ],
      month: null,
      options: {
        series: [
          { name: "QR Scans", data: [] },
          { name: "Total Sales ($)", data: [] },
        ],

        chart: {
          height: 350,
          type: "area",
        },
        dataLabels: {
          enabled: false,
        },
        stroke: {
          curve: "smooth",
        },
        xaxis: {
          type: "category",
          categories: [],
        },
        tooltip: {
          x: {
            format: "dd MMM",
          },
        },
        yaxis: [
          {
            labels: {
              formatter: (value) => value.toFixed(0),
            },
          },
        ],
        fill: {
          opacity: 1,
        },
      },
      totalViews: null,
    };
  },
  async created() {
    this.month = {
      name: this.months[new Date().getMonth()].name,
      value: new Date().getMonth(),
    };
    await this.getData();
  },
  methods: {
    async getData() {
      this.loading = true;
      const data = this.$store.getters.isAdmin
        ? await this.$http.analytics.getAsAdmin(
            this.$store.getters.restaurant.id,
            this.month.value
          )
        : await this.$http.analytics.getAsPartner(
            this.$store.getters.restaurant.id,
            this.month.value
          );
      this.options.series = [
        {
          name: "QR Scans",
          data: [...data.data.map((item) => Number(item.views))],
        },
        {
          name: "Total Sales ($)",
          data: [...data.data.map((item) => Number(item.totalAmount))],
        },
      ];
      for (let i = 1; i <= data.data.length; i++) {
        this.options.xaxis.categories.push(Math.round(i));
      }
      const arr = this.options.series[0].data;
      this.totalViews = arr.reduce((acc, cur) => acc + cur);

      this.loading = false;
    },
  },
};
</script>
