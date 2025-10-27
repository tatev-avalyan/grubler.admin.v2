<template>
  <div class="menu-table">
    <q-table
      ref="table"
      :grid="$q.screen.xs"
      :data="data.categories"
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
      <template v-slot:header-cell-actions>
        <th>
          <q-btn
            color="secondary"
            class="save-btn"
            text-color="white"
            label="ADD NEW"
            @click="manageMenu('create', {})"
          /></th
      ></template>
      <template v-slot:body-cell-actions="props">
        <td :props="props" width="150" class="text-right actions">
          <q-btn flat class="q-ml-md">
            <q-icon>
              <img :src="require('@/assets/edit.svg')" alt="" />
            </q-icon>
            <q-tooltip>
              Edit
            </q-tooltip>
          </q-btn>
          <q-btn flat class="q-ml-md">
            <q-icon>
              <img
                :src="
                  props.row.isPublished
                    ? require('@/assets/complete.svg')
                    : require('@/assets/uncomplete.svg')
                "
                alt=""
              />
            </q-icon>
            <q-tooltip>
              {{ props.row.isPublished ? "Disable" : "Enable" }}
            </q-tooltip>
          </q-btn>
          <q-btn flat class="q-ml-md" @click="openDeleteModal(props.row)">
            <q-icon>
              <img :src="require('@/assets/delete.svg')" alt="" />
            </q-icon>
          </q-btn>
        </td>
      </template>
    </q-table>
    <delete-modal
      name="menu"
      endpoint="menu"
      :model="deleteModal"
      :data="menu"
      @close="deleteModal = $event"
      @remove="remove($event)"
    ></delete-modal>
  </div>
</template>
<script>
import DeleteModal from "@/components/modals/DeleteModal";
export default {
  components: { DeleteModal },
  props: {
    data: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      deleteModal: false,
      menu: {},
      search: null,
      loading: false,
      columns: [
        {
          name: "drag"
        },
        {
          name: "name",
          align: "left",
          label: "Category Name",
          field: "name"
        },
        {
          name: "items",
          align: "left",
          label: "Items",
          field: row => row.products.length
        },
        {
          name: "actions",
          label: ""
        }
      ]
    };
  },
  methods: {
    openDeleteModal(menu) {
      this.menu = menu;
      this.deleteModal = true;
    },
    remove(e) {
      const index = this.data.categories.indexOf(e);
      this.data.categories.splice(index, 1);
    },
    manageMenu(action, data) {
      this.$router.push(action == "update" ? `/menu/${data.id}` : "/add-menu");
    }
  }
};
</script>
