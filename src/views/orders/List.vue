<template>
  <div class="q-pb-lg q-px-none">
    <div class="orders-list">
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
        <q-tab-panel v-for="(c, i) in types" :key="i" :name="c.name">
          <div class="spinner-overlay" v-if="loading">
            <q-spinner color="primary" size="3em" />
          </div>
          <div v-else>
            <div
              class="flex row q-gutter-md justify-between q-my-md items-center"
            >
              <div>
                <h3>Total Sales - {{ getToday() }} - {{}}</h3>
              </div>
              <div class="row nowrap">
                <q-input
                  v-model="search"
                  placeholder="Search"
                  @input="typeaheadDelay(getData)"
                >
                  <template v-slot:prepend>
                    <q-icon name="search" />
                  </template>
                </q-input>
              </div>
            </div>
            <q-table
              ref="table"
              :grid="$q.screen.xs"
              :data="data"
              :columns="columns"
              row-key="id"
              borderless
              :rows-per-page-options="[0]"
              :filter="search"
              hide-pagination
              :loading="loading"
            >
              <template v-slot:loading>
                <q-inner-loading showing color="primary" />
              </template>
              <template v-slot:body-cell-id="props">
                <td :props="props" class="text-bold">{{ props.row.id }}</td>
              </template>
              <template v-slot:body-cell-actions="props">
                <td :props="props" width="150" class="text-right actions">
                  <q-btn flat class="q-ml-md">
                    <q-icon>
                      <img
                        :src="
                          tab == 'Archived'
                            ? require('@/assets/unarchive.svg')
                            : require('@/assets/archive.svg')
                        "
                        alt=""
                      />
                    </q-icon>
                    <q-tooltip>
                      {{ tab == "Archived" ? "Unarchive" : "Archive" }}
                    </q-tooltip>
                  </q-btn>
                  <q-btn flat class="q-ml-md">
                    <q-icon>
                      <img
                        :src="
                          props.row.isPaid
                            ? require('@/assets/paid.svg')
                            : require('@/assets/not-paid.svg')
                        "
                        alt=""
                      />
                    </q-icon>
                    <q-tooltip>
                      {{ props.row.isPaid ? "Paid" : "Not Paid" }}
                    </q-tooltip>
                  </q-btn>
                  <q-btn flat class="q-ml-md">
                    <q-icon>
                      <img
                        :src="
                          props.row.isCompleted
                            ? require('@/assets/complete.svg')
                            : require('@/assets/uncomplete.svg')
                        "
                        alt=""
                      />
                    </q-icon>
                    <q-tooltip>
                      {{ props.row.isCompleted ? "Uncomplete" : "Complete" }}
                    </q-tooltip>
                  </q-btn>
                </td>
              </template>
              <template v-slot:body-cell-type="props">
                <td :props="props" width="150" class="text-left">
                  {{ formatLabel(props.row.paymentMethod) }} <br />
                  {{ convertToTitleCase(props.row.type) }}
                </td>
              </template>
              <template v-slot:body-cell-formatedDate="props">
                <td :props="props" width="150" class="text-left">
                  {{ getFormatedDate(props.row.createdAt).dateFromNow }}
                  <q-tooltip>
                    {{ getFormatedDate(props.row.createdAt).tooltipDate }}
                  </q-tooltip>
                </td>
              </template>
            </q-table>
          </div>
        </q-tab-panel>
      </q-tab-panels>
    </div>
  </div>
</template>
<script>
import typeaheadDelay from "@/helpers/typeaheadDelay";
import moment from "moment";
export default {
  data() {
    return {
      typeaheadDelay: typeaheadDelay.typeaheadDelay,
      loading: false,
      data: [],
      columns: [
        {
          name: "id",
          align: "left",
          label: "ID",
          field: "id"
        },

        {
          name: "customer",
          align: "left",
          label: "Customer name",
          field: "clientName"
        },
        {
          name: "table",
          align: "left",
          label: "Table",
          field: row => (row.table ? row.table.number : null)
        },
        {
          name: "phoneNumber",
          align: "left",
          label: "Phone number",
          field: "phoneNumber"
        },
        {
          name: "type",
          align: "left",
          label: "Payment Type"
        },
        {
          name: "method",
          align: "left",
          label: "Method",
          field: row => this.formatLabel(row.method)
        },
        {
          name: "formatedDate",
          align: "left",
          label: "Ordered at"
        },
        {
          name: "price",
          align: "left",
          label: "Price",
          field: row => "$" + row.totalPrice
        },
        {
          name: "actions",
          label: ""
        }
      ],
      tab: "Active",
      types: [
        {
          name: "Active",
          value: "active"
        },
        {
          name: "Completed",
          value: "completed"
        },
        {
          name: "Archived",
          value: "archived"
        }
      ],
      search: null
    };
  },
  async created() {
    await this.getData();
  },
  watch: {
    tab: function() {
      this.getData();
    }
  },
  methods: {
    async getData() {
      this.loading = true;
      const params = {
        isCompleted: this.tab == "Active" ? false : true
      };
      const res = await this.$http.order.get(params);
      this.data = res.data;

      this.loading = false;
    },
    formatLabel(str) {
      return str.replaceAll("_", " ");
    },
    getFormatedDate(date) {
      const tooltipDate = moment(date).format("MMMM Do YYYY, h:mm a");
      const dateFromNow = moment(date).fromNow();
      return { tooltipDate, dateFromNow };
    },
    convertToTitleCase(word) {
      if (word) {
        return word
          .split("_")
          .map(word => word[0] + word.slice(1))
          .join(" ");
      }
    },
    getToday() {
      const dt = new Date();
      return dt.toLocaleDateString();
    }
  }
};
</script>
