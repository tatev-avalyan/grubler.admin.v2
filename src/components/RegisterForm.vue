<template>
  <q-form @submit="register" class="register-form" ref="registerForm">
    <div class="form-background">
      <div class="form-heading q-mb-md">
        <h1 class="text-uppercase form-header">Sign Up</h1>
      </div>
      <div class="form-body">
        <div class="form-group">
          <q-input
            v-model="form.firstName"
            class="q-mt-xs  form-input text-body2"
            rounded
            outlined
            type="text"
            placeholder="First name"
            :rules="[
              val => (val && val.length > 0) || 'First name is required!'
            ]"
          />
        </div>
        <div class="form-group">
          <q-input
            v-model="form.lastName"
            class="q-mt-xs form-input text-body2"
            rounded
            outlined
            type="text"
            placeholder="Last Name"
            :rules="[
              val => (val && val.length > 0) || 'Last name is required!'
            ]"
          />
        </div>
        <div class="form-group">
          <q-input
            v-model="form.email"
            class="q-mt-xs  form-input text-body2"
            rounded
            outlined
            type="email"
            placeholder="Email"
            :rules="[required, isValidEmail]"
          />
        </div>
        <div class="form-group">
          <q-input
            v-model="form.phone"
            class="q-mt-xs  form-input text-body2"
            rounded
            outlined
            type="number"
            placeholder="Mobile Number"
            :rules="[required, isValidPhone]"
          />
        </div>
        <div class="form-group">
          <q-input
            v-model="form.password"
            class="q-mt-xs form-input text-body2"
            ref="password"
            rounded
            @input="validateConfirmPass"
            outlined
            :type="isPwd ? 'password' : 'text'"
            placeholder="Password"
            :rules="[required, isValidPassword]"
          >
            <template v-slot:append>
              <q-icon
                :name="isPwd ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="isPwd = !isPwd"
              />
            </template>
          </q-input>
        </div>
        <div class="form-group">
          <q-input
            v-model="confirmPassword"
            ref="confirmPassword"
            class="q-mt-xs form-input text-body2"
            outlined
            rounded
            :type="isPwd ? 'password' : 'text'"
            placeholder="Confirm Password"
            :rules="[
              required,
              isValidPassword,
              val =>
                val === form.password || 'Please make sure your passwords match'
            ]"
          >
            <template v-slot:append>
              <q-icon
                :name="isPwd ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="isPwd = !isPwd"
              />
            </template>
          </q-input>
        </div>
        <div class="form-group sign-up-message flex">
          <div>
            <q-checkbox v-model="agreement" color="white"
              >I agree to the
              <a href="" class="text-white">Terms and Conditions</a></q-checkbox
            >
          </div>
        </div>
        <div class="form-actions row justify-end items-center">
          <q-btn
            rounded
            flat
            class="btn-sign-in bg-secondary text-white text-weight-medium"
            label="Sign Up"
            type="submit"
          />
        </div>
        <div class="form-group">
          <p class="sign-up-message">
            Already have an account?
            <a href="/login" class="text-white">Sign In</a>
          </p>
        </div>
      </div>
    </div>
  </q-form>
</template>

<script>
import { required, phone, email, password } from "../utils/validations";
export default {
  data() {
    return {
      arePasswordsMatch: null,
      required: required,
      isValidEmail: email,
      isValidPhone: phone,
      isValidPassword: password,
      isPwd: true,
      form: {
        firstName: "",
        lastName: "",
        phone: null,
        email: "",
        password: ""
      },
      agreement: false,
      confirmPassword: ""
    };
  },

  methods: {
    validateConfirmPass() {
      if (this.confirmPassword) {
        this.$refs.confirmPassword.validate();
      }
    },
    register(e) {
      e.preventDefault();
      this.$refs.registerForm.validate().then(async success => {
        if (success) {
          this.$store
            .dispatch("registerUser", this.form)
            .then(() => {
              location.href = "/";
            })
            .catch(err => {
              this.$q.notify({
                color: "negative",
                icon: "warning",
                position: "top",
                message: err.response.data.message,
                timeout: 1000
              });
            });
        }
      });
    }
  }
};
</script>
