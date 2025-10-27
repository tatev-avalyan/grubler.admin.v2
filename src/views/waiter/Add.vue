<template>
  <div class="add-waiter">
    <div class="q-pa-md container">
      <q-form @submit="add" ref="waiterForm" class="q-gutter-md">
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
        <q-input
          v-model="waiter.password"
          :rules="[required, isValidPassword, confirmPass]"
          :type="isPwd1 ? 'password' : 'text'"
          placeholder="Password"
          ref="newPassword"
          name="new-password"
          autocomplete="false"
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
          autocomplete="false"
          v-model="confirmNewPassword"
          :rules="[required, isValidPassword, confirmPass]"
          :type="isPwd2 ? 'password' : 'text'"
          placeholder="Confirm Password"
          ref="confirmPassword"
          name="confirm-password"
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
import { required, password, ConfirmPWD, email } from "@/utils/validations";
export default {
  data() {
    return {
      emailValidation: email,
      confirmNewPassword: "",
      required: required,
      confirmPass: () => {},
      isValidPassword: password,
      waiter: {},
      isPwd1: true,
      isPwd2: true
    };
  },
  created() {
    this.confirmPass = ConfirmPWD.bind(this);
  },
  mounted() {},
  methods: {
    async add() {
      this.waiter.restaurantId = this.$store.getters.restaurant.id;
      const success = await this.$refs.waiterForm.validate();
      if (success) {
        try {
          const res = await this.$http.waiter.create(this.waiter);
          this.$q.notify({
            color: "positive",
            icon: "done",
            position: "top",
            message: "Waiter Created Successfully!",
            timeout: 3000
          });
          this.$router.push(`/waiter/${res.data.id}`);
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
