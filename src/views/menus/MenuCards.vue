<template>
  <div>
    <div>
      <draggable v-model="data.categories">
        <transition-group tag="div" class="grid row" name="grid">
          <div class="col-4" v-for="(menu, i) of data.categories" :key="i">
            <q-card
              class="menu-card"
              :class="menu.isPublished ? '' : 'notPublished'"
            >
              <q-card-section horizontal class="row justify-between ">
                <q-card-section class="card-header text-secondary">
                  {{ menu.name }}
                </q-card-section>
                <q-card-section>
                  <q-btn flat @click="manageMenu('update', menu)">
                    <q-icon>
                      <img :src="require('@/assets/edit.svg')" alt="" />
                    </q-icon>
                    <q-tooltip>
                      Edit
                    </q-tooltip>
                  </q-btn>
                  <q-btn flat>
                    <q-icon>
                      <img
                        :src="
                          menu.isPublished
                            ? require('@/assets/complete.svg')
                            : require('@/assets/uncomplete.svg')
                        "
                        alt=""
                      />
                    </q-icon>
                    <q-tooltip>
                      {{ menu.isPublished ? "Disable" : "Enable" }}
                    </q-tooltip>
                  </q-btn>
                  <q-btn flat @click="openDeleteModal(menu)">
                    <q-icon>
                      <img :src="require('@/assets/delete.svg')" alt="" />
                    </q-icon>
                  </q-btn>
                </q-card-section>
              </q-card-section>
              <q-card-section horizontal class="items-end">
                <q-card-section class="col-9" @click="showProducts(menu)">
                  <div>
                    <span>Items: </span>
                    <span class="text-secondary">{{
                      menu.products.length
                    }}</span>
                  </div>
                  <div>
                    <span class="card-description">{{ menu.description }}</span>
                  </div>
                </q-card-section>
                <q-card-section bottom class="col-3" align="right">
                  <q-icon size="2em"
                    ><img
                      :src="require('@/assets/drag-handle.svg')"
                      alt=""/></q-icon
                ></q-card-section>
              </q-card-section>
            </q-card>
          </div>
        </transition-group>
      </draggable>
      <div class="row">
        <div class="col-4">
          <q-card
            class="menu-card add-button "
            @click="manageMenu('create', {})"
            >+</q-card
          >
        </div>
      </div>
    </div>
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
import draggable from "vuedraggable";
import DeleteModal from "@/components/modals/DeleteModal";
export default {
  components: { DeleteModal, draggable },
  props: {
    data: {
      required: true
    }
  },
  data() {
    return {
      deleteModal: false,
      menu: {}
    };
  },
  methods: {
    showProducts(data) {
      this.$router.push({
        path: `/menu/${data.id}/products`
      });
    },
    manageMenu(action, data) {
      this.$router.push(action == "update" ? `/menu/${data.id}` : "/add-menu");
    },
    setMainCategory($event, menu) {
      if (menu.isTabMainCategory) {
        $event.target.checked = false;
        console.log($event);
        // this.$http.menu.update(menu.id, { isTabMainCategory: false });
      } else {
        console.log($event);
        // this.$http.menu.update(menu.id, { isTabMainCategory: true });
      }
    },
    openDeleteModal(menu) {
      this.menu = menu;
      this.deleteModal = true;
    },
    remove(e) {
      const index = this.data.categories.indexOf(e);
      this.data.categories.splice(index, 1);
    }
  }
};
</script>
