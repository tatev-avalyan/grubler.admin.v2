<template>
  <div class="register-page">
    <div class="background row">
      <div class="bg-left"></div>
      <div class="divider"></div>
      <div class="bg-right"></div>
    </div>
    <div class="overlay">
      <div>
        <img class="big-logo" src="@/assets/logo.png" alt="Logo" />
        <img class="small-logo" src="@/assets/logo.png" alt="Logo" />
      </div>
      <register-form @open-modal="forgetPassModal = true"></register-form>
    </div>
    <q-dialog
      v-model="forgetPassModal"
      transition-show="flip-down"
      transition-hide="flip-up"
    >
      <q-card>
        <q-bar>
          <q-space />
          <q-btn dense flat icon="close" color="white" v-close-popup> </q-btn>
        </q-bar>

        <q-card-section class="text-center">
          <q-btn color="primary" label="Ok" v-close-popup />
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import RegisterForm from "@/components/RegisterForm";
export default {
  components: {
    RegisterForm
  },
  data() {
    return {
      forgetPassModal: false
    };
  }
};
</script>
