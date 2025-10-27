<template>
  <div class="branches">
    <div class="q-pa-md">
      <!-- <div class="flex row q-gutter-md justify-end q-my-md items-center">
        <q-input
          class="type-name col-12 col-md-3"
          v-model="search"
          placeholder="Search for Waiter"
          @input="typeaheadDelay(getData)"
        >
          <template v-slot:prepend>
            <q-icon name="search" />
          </template>
        </q-input>
      </div> -->
      <div class="waiters-list">
        <q-table
          ref="table"
          :grid="$q.screen.xs"
          :data="data"
          :columns="columns"
          row-key="id"
          borderless
          :filter="search"
          hide-pagination
          :loading="loading"
          @row-click="rowclick"
        >
          <template v-slot:body-cell-id="props">
            <td :props="props" class="text-bold">{{ props.row.id }}</td>
          </template>
          <template v-slot:bottom>
            <pagination
              @change="getData"
              :initialPagination="initialPagination"
              :limits="limits"
            />
          </template>
          <template v-slot:loading>
            <q-inner-loading showing color="primary" />
          </template>
          <template v-slot:header-cell-actions>
            <th>
              <q-btn
                color="secondary"
                class="save-btn"
                text-color="white"
                label="ADD NEW"
                @click="$router.push('/add-waiter')"
              /></th
          ></template>
          <template v-slot:body-cell-actions="props">
            <td :props="props" width="150" class="text-right actions">
              <q-btn
                @click.stop="openDeleteModal(props.row)"
                flat
                class="q-ml-md"
              >
                <q-icon>
                  <img :src="require('@/assets/delete.svg')" alt="delete" />
                </q-icon>
              </q-btn>
            </td>
          </template>
        </q-table>
      </div>
    </div>
    <delete-modal
      name="waiter"
      endpoint="waiter"
      :model="deleteModal"
      :data="waiter"
      @close="deleteModal = $event"
      @remove="remove($event)"
    ></delete-modal>
  </div>
</template>
<script>
import { limits } from "@/utils/filter";
import Pagination from "@/components/Pagination.vue";
import DeleteModal from "@/components/modals/DeleteModal";
import typeaheadDelay from "@/helpers/typeaheadDelay";
export default {
  components: { Pagination, DeleteModal },
  data() {
    return {
      typeaheadDelay: typeaheadDelay.typeaheadDelay,
      data: [],
      limits: limits,
      loading: false,
      deleteModal: false,
      search: null,
      waiter: {},
      initialPagination: {
        page: 1,
        rowsPerPage: 8,
        rowsNumber: 0,
        pageCount: 1,
        total: 1
      },
      columns: [
        {
          name: "id",
          align: "left",
          label: "ID",
          field: "id"
        },
        {
          name: "name",
          align: "left",
          label: "Name",
          field: row => row.firstName + " " + row.lastName
        },
        {
          name: "email",
          align: "left",
          label: "Email",
          field: "email"
        },
        {
          name: "actions"
        }
      ]
    };
  },
  async created() {
    await this.getData();
  },
  methods: {
    rowclick(evt, row) {
      this.$router.push(`/waiter/${row.id}`);
    },
    async getData() {
      this.loading = true;
      //   const params = {
      //     page: this.initialPagination.page,
      //     limit: this.initialPagination.rowsPerPage
      //   };
      const res = await this.$http.waiter.get(
        this.$store.getters.restaurant.id
      );
      this.data = res.data;
      this.loading = false;
    },
    openDeleteModal(waiter) {
      this.waiter = waiter;
      this.deleteModal = true;
    },
    remove(e) {
      const index = this.data.indexOf(e);
      this.data.splice(index, 1);
    }
  }
};
</script>
