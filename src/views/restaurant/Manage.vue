<template>
  <div class="add-restaurant">
    <div class="q-pa-md container">
      <div class="spinner-overlay" v-if="loading">
        <q-spinner color="primary" size="3em" />
      </div>

      <q-form
        v-else
        @submit="$route.params.id ? update() : add()"
        ref="restaurantForm"
        class="q-gutter-md"
      >
        <q-input
          class="type-name col-12"
          v-model="restaurant.name"
          :rules="[required]"
          placeholder="Restaurant Name"
        />

        <h3 class="page-subtitle">Upload Restaurant Logo</h3>
        <image-uploader
          :initial="restaurant.logo"
          @change="updateGallery"
          :max="1"
        />
        <q-input
          class="type-name col-12 q-pb-md"
          v-model="restaurant.description"
          placeholder="Full Description (Optional)"
        />
        <q-input
          class="type-name col-12 q-pb-md"
          v-model="restaurant.hoursOfOperation"
          placeholder="Hours Of Operation (Optional)"
        />
        <q-input
          class="type-name col-12"
          :rules="[required, emailValidation]"
          v-model="restaurant.businessEmail"
          placeholder="Business Email"
          autocomplete="false"
          type="email"
        />
        <q-input
          class="type-name col-12"
          v-model="restaurant.businessPhone"
          :rules="[required]"
          placeholder="Business Phone"
          type="number"
        />
        <q-input
          class="type-name col-12 q-pb-md"
          v-model="restaurant.permitOrRegistrationNumber"
          placeholder="Permit or Registration Number (Optional)"
        />
        <q-input
          class="type-name col-12"
          v-model="count"
          :rules="[required]"
          placeholder="Tables count"
        />
        <q-input
          class="type-name col-12"
          v-model="restaurant.address"
          :rules="[required]"
          placeholder="Full Address"
        />
        <q-select
          dropdown-icon="keyboard_arrow_down"
          class="col-12"
          option-label="name"
          option-value="id"
          v-model="country"
          :options="countries"
          label="Country"
          :rules="[required]"
        >
        </q-select>
        <q-input
          class="type-name col-12"
          v-model="restaurant.slug"
          :rules="[required]"
          prefix="https://grubler.com/"
          placeholder="Slug"
        />
        <h3 class="page-subtitle">Receiving Orders</h3>
        <div class="text-caption text-grey">
          When a user places an order, how would you like to be notified?
        </div>
        <q-input
          class="type-name col-12"
          :rules="[required, emailValidation]"
          v-model="restaurant.emailForOrders"
          placeholder="Email for Orders"
          autocomplete="false"
          type="email"
        />

        <h3 class="page-subtitle">Taxes</h3>
        <div class="text-caption text-grey">
          If you start accepting orders through Grubler.com, please specify how
          much you want to charge for taxes
        </div>
        <q-input
          class="type-name col-12"
          type="number"
          v-model="restaurant.taxes"
          :rules="[required]"
          placeholder="Taxes"
        >
          <template v-slot:append>
            %
          </template>
        </q-input>
        <h3 class="page-subtitle">Gratuity</h3>
        <div class="col-12" v-for="(gratuity, i) in orderMethods" :key="i">
          <div class="gratuity-methods row items-center justify-between">
            <q-checkbox
              class="col-4"
              :label="formatLabel(gratuity.orderMethod)"
              v-model="gratuity.isSelected"
            ></q-checkbox>
            <q-input
              v-if="gratuity.isSelected"
              class="type-name col-8 "
              v-model="gratuity.value"
              :rules="[required]"
              type="number"
            />
          </div>
        </div>
        <h3 class="page-subtitle">Currency</h3>
        <div class="text-caption text-grey">
          If you start accepting orders through Grubler.com, what currency do
          you want to use?
        </div>
        <q-select
          dropdown-icon="keyboard_arrow_down"
          class="col-12"
          option-label="label"
          option-value="id"
          v-model="currency"
          :options="currencies"
          label="Currency"
          :rules="[required]"
        >
        </q-select>
        <h3 class="page-subtitle">Waiter app</h3>
        <div class="row justify-start">
          <q-toggle
            class="col-12"
            v-model="restaurant.isWaiterAppEnabled"
            label="Enable waiter app"
            color="secondary"
          />
          <q-toggle
            class="col-12"
            v-model="restaurant.waiterKeepsCash"
            label="Waiter keeps all cash payments"
            color="secondary"
          />
        </div>
        <div class="row align-center justify-between q-gutter-md">
          <div class="col-3 items-center">
            <p class="q-ma-none q-my-md">Hours Of Operation for Waiters</p>
          </div>
          <q-input
            filled
            v-model="startTime"
            mask="time"
            class="col-4"
            :rules="['time', required]"
          >
            <template v-slot:append>
              <q-icon name="access_time" class="cursor-pointer">
                <q-popup-proxy
                  cover
                  transition-show="scale"
                  transition-hide="scale"
                >
                  <q-time v-model="startTime">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-time>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
          <q-input
            filled
            class="col-4"
            v-model="endTime"
            mask="time"
            :rules="['time', required]"
          >
            <template v-slot:append>
              <q-icon name="access_time" class="cursor-pointer">
                <q-popup-proxy
                  cover
                  transition-show="scale"
                  transition-hide="scale"
                >
                  <q-time v-model="endTime">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-time>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </div>
        <div
          v-if="
            $store.getters.account.squareSettings &&
              $store.getters.account.squareSettings.accessToken
          "
        >
          <h3 class="page-subtitle">Square Location</h3>

          <q-select
            dropdown-icon="keyboard_arrow_down"
            class="col-12"
            option-label="name"
            option-value="id"
            v-model="squareLocation"
            :options="locations"
            label="Location"
            :rules="[required]"
          >
          </q-select>
        </div>

        <h3 class="page-subtitle">Ordering</h3>
        <q-toggle
          class="col-12"
          v-model="restaurant.onlineOrdering"
          label="Enable ordering for this restaurant"
          color="secondary"
        />
        <h3 class="page-subtitle">Payment Method</h3>
        <div class="row wrap">
          <q-radio
            name="STRIPE"
            v-model="restaurant.preferredPaymentService"
            val="STRIPE"
            label="Stripe"
            class="col-12"
          />
          <q-radio
            name="SQUARE"
            v-model="restaurant.preferredPaymentService"
            val="SQUARE"
            class="col-12"
            label="Square"
          />
        </div>
        <div
          v-if="
            restaurant.preferredPaymentService == 'STRIPE' &&
              $store.getters.account.stripeAccount
          "
        >
          <h3 class="page-subtitle">Grub Tab</h3>
          <q-toggle
            class="col-12"
            v-model="restaurant.grubtabEnabled"
            label="Enable Grub Tab Ordering"
            color="secondary"
          />
        </div>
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
import { required, email } from "@/utils/validations";
import ImageUploader from "@/components/ImageUploader";
export default {
  components: { ImageUploader },
  data() {
    return {
      emailValidation: email,
      required: required,
      loading: false,
      restaurant: {
        isWaiterAppEnabled: false,
        waiterKeepsCash: false,
        grubtabEnabled: false,
        onlineOrdering: false,
        tablesCount: null
      },
      country: null,
      currency: null,
      squareLocation: null,
      countries: [],
      currencies: [],
      locations: [],
      orderMethods: [
        {
          value: null,
          isSelected: false,
          orderMethod: "DINING"
        },
        {
          value: null,
          isSelected: false,
          orderMethod: "IN_DINING"
        },
        {
          value: null,
          isSelected: false,
          orderMethod: "ON_CALL"
        },
        {
          value: null,
          isSelected: false,
          orderMethod: "PICKUP"
        },
        {
          value: null,
          isSelected: false,
          orderMethod: "ONLINE"
        }
      ],
      selectedMethods: [],
      startTime: null,
      endTime: null,
      changedFields: {},
      count: null
    };
  },
  async mounted() {
    await this.getCountries();
    await this.getCurrencies();
    await this.getLocations();
    if (this.$route.params.id) {
      await this.getData();
    }
  },
  methods: {
    async getData() {
      try {
        const res = await this.$http.restaurant.getById(
          this.$store.getters.restaurant.id
        );

        this.restaurant = res.data;
        this.count =
          this.restaurant.tables.length > 0
            ? this.restaurant.tables.length
            : null;

        this.country = this.restaurant.country ? this.restaurant.country : null;
        this.currency = this.restaurant.currency
          ? this.restaurant.currency
          : null;
        this.squareLocation = this.restaurant.squareLocationID
          ? this.locations.find(l => l.id == this.restaurant.squareLocationID)
          : null;
        const wt = JSON.parse(this.restaurant.workingTime);
        this.startTime = wt.monday.startTime;
        this.endTime = wt.monday.endTime;

        this.restaurant.isWaiterAppEnabled = this.restaurant.waiterApp;
        this.restaurant.gratuity.map(i => (i.isSelected = true));
        this.orderMethods.map(g => {
          let item = this.restaurant.gratuity.find(
            it => it.orderMethod == g.orderMethod
          );
          if (item) {
            g.isSelected = true;
            g.value = item.gratuity;
          }
        });
      } catch (err) {
        console.log(err);
      }
    },
    async createMedia(image) {
      if (image && image[0] && image[0].source) {
        const data = new FormData();
        data.append("type", "Image");
        data.append("title", this.restaurant.name);
        data.append("description", "");
        data.append("category", "restaurant");
        data.append("file", image[0].file);
        const res = await this.$http.media.create(data);
        delete this.restaurant.logo;
        return res.data.id;
      } else if (image && image.thumbnail) {
        delete this.restaurant.logo;
        return image.id;
      } else {
        return null;
      }
    },
    async setValues() {
      const success = await this.$refs.restaurantForm.validate();
      if (success) {
        this.restaurant.workingTime = this.getWorkingTime(
          this.startTime,
          this.endTime
        );
        this.restaurant.gratuity = this.orderMethods.filter(m => {
          if (m.isSelected) {
            delete m.isSelected;
            return m;
          }
        });
        this.restaurant.taxes = +this.restaurant.taxes;

        this.restaurant.currencyID = this.currency.id;
        this.restaurant.countryID = this.country.id;
        this.restaurant.squareLocationID = this.squareLocation.id;
        this.restaurant.logoID = await this.createMedia(this.restaurant.logo);
      }
    },
    async add() {
      await this.setValues();
      this.restaurant.tablesCount = +this.count;
      try {
        const res = await this.$http.restaurant.create(this.restaurant);
        this.$q.notify({
          color: "positive",
          icon: "done",
          position: "top",
          message: "Restaurant Created Successfully!",
          timeout: 3000
        });
        this.$router.push(`/settings/restaurant/${res.data.id}`);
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
    async update() {
      this.restaurant.tablesCount = +this.count;
      await this.setValues();
      try {
        await this.$http.restaurant.update(this.restaurant);
        this.$q.notify({
          color: "positive",
          icon: "done",
          position: "top",
          message: "Restaurant Updated Successfully!",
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
    changeValue(name, value) {
      this.changedFields.id = this.restaurant.id;
      this.changedFields[name] = value;
    },
    updateGallery(data) {
      this.restaurant.logo = data;
    },
    async getCountries() {
      const res = await this.$http.restaurant.getCountries();
      this.countries = res.data;
    },
    async getCurrencies() {
      const res = await this.$http.restaurant.getCurrencies();
      this.currencies = res.data;
    },
    async getLocations() {
      const res = await this.$http.restaurant.getLocations();
      this.locations = res.data;
    },
    formatLabel(str) {
      return str.replaceAll("_", " ");
    },
    getWorkingTime(startTime, endTime) {
      return {
        monday: {
          startTime,
          endTime
        },
        tuesday: {
          startTime,
          endTime
        },
        wednesday: {
          startTime,
          endTime
        },
        thursday: {
          startTime,
          endTime
        },
        friday: {
          startTime,
          endTime
        },
        saturday: {
          startTime,
          endTime
        },
        sunday: {
          startTime,
          endTime
        }
      };
    }
  }
};
</script>
