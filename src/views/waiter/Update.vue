<template>
  <div class="update-waiter">
    <div class="q-pa-md container">
      <div class="spinner-overlay" v-if="loading">
        <q-spinner color="primary" size="3em" />
      </div>
      <div v-else>
        <q-form @submit="update" ref="waiterForm" class="q-gutter-md">
          <q-input
            class="type-name col-12"
            v-model="waiter.firstName"
            :rules="[required]"
            placeholder="FirstName"
          />
          <q-input
            class="type-name col-12"
            v-model="waiter.lastName"
            :rules="[required]"
            placeholder="LastName"
          />
          <q-input
            class="type-name col-12"
            v-model="waiter.email"
            :rules="[required, emailValidation]"
            type="email"
            placeholder="Email"
            autocomplete="false"
          />

          <div class="row justify-end items-center">
            <q-btn
              color="primary"
              class="save-btn"
              text-color="white"
              label="UPDATE WAITER"
              type="submit"
            />
          </div>
        </q-form>
        <q-form
          @submit="updatePassword"
          ref="passwordForm"
          class="q-gutter-md q-mt-lg"
        >
          <q-input
            v-model="waiter.oldPassword"
            class="q-mt-md"
            name="current-password"
            :rules="[required]"
            :type="isPwd1 ? 'password' : 'text'"
            placeholder="Current Password"
          >
            <template v-slot:prepend>
              <img src="@/assets/lock.svg" alt="Lock" />
            </template>
            <template v-slot:append>
              <q-icon
                :name="isPwd1 ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="isPwd1 = !isPwd1"
              />
            </template>
          </q-input>
          <q-input
            v-model="waiter.newPassword"
            :rules="[required, isValidPassword, confirmPass]"
            :type="isPwd2 ? 'password' : 'text'"
            placeholder="New Password"
            ref="newPassword"
            name="new-password"
          >
            <template v-slot:prepend>
              <img src="@/assets/lock.svg" alt="Lock" />
            </template>
            <template v-slot:append>
              <q-icon
                :name="isPwd2 ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="isPwd2 = !isPwd2"
              />
            </template>
          </q-input>
          <q-input
            v-model="confirmNewPassword"
            :rules="[required, isValidPassword, confirmPass]"
            :type="isPwd3 ? 'password' : 'text'"
            placeholder="Confirm New Password"
            ref="confirmPassword"
            name="confirm-password"
          >
            <template v-slot:prepend>
              <img src="@/assets/lock.svg" alt="Lock" />
            </template>
            <template v-slot:append>
              <q-icon
                :name="isPwd3 ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="isPwd3 = !isPwd3"
              />
            </template>
          </q-input>
          <div class="row justify-end items-center">
            <q-btn
              color="primary"
              class="save-btn"
              text-color="white"
              label="UPDATE WAITER"
              type="submit"
            />
          </div>
        </q-form>
      </div>
    </div>
  </div>
</template>
<script>
import { required, password, ConfirmPWD, email } from "@/utils/validations";
export default {
  data() {
    return {
      loading: false,
      emailValidation: email,
      confirmNewPassword: "",
      required: required,
      confirmPass: () => {},
      isValidPassword: password,
      waiter: {},
      isPwd1: true,
      isPwd2: true,
      isPwd3: true
    };
  },
  async created() {
    this.confirmPass = ConfirmPWD.bind(this);
    await this.getData();
  },
  methods: {
    async getData() {
      this.loading = true;
      const res = await this.$http.waiter.getById(this.$route.params.id);
      this.waiter = res.data;
      this.loading = false;
    },
    async update() {
      const data = {
        id: this.waiter.id,
        firstName: this.waiter.firstName,
        lastName: this.waiter.lastName,
        email: this.waiter.email
      };
      const success = await this.$refs.waiterForm.validate();
      if (success) {
        try {
          await this.$http.waiter.update(data);
          this.$q.notify({
            color: "positive",
            icon: "done",
            position: "top",
            message: "Waiter Updated Successfully!",
            timeout: 3000
          });
          this.$router.push("/waiters");
        } catch (err) {
          this.$q.notify({
            color: "negative",
            icon: "warning",
            position: "top",
            message: err.message,
            timeout: 1000
          });
        }
      }
    },
    async updatePassword() {
      const data = {
        id: this.waiter.id,
        oldPassword: this.waiter.oldPassword,
        newPassword: this.waiter.newPassword
      };
      const success = await this.$refs.passwordForm.validate();
      if (success) {
        try {
          await this.$http.waiter.updatePassword(data);
          this.$q.notify({
            color: "positive",
            icon: "done",
            position: "top",
            message: "Password Updated Successfully!",
            timeout: 3000
          });
          this.$router.push("/waiters");
        } catch (err) {
          this.$q.notify({
            color: "negative",
            icon: "warning",
            position: "top",
            message: err.message,
            timeout: 1000
          });
        }
      }
    }
  }
};
</script>
