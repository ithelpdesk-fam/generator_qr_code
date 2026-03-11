<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Registration</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding" style="--background: #ffffff">
      <div class="registration-container">
        <h2 class="title">Employee Registration</h2>

        <form @submit.prevent="submitForm">
          <ion-item class="input-item">
            <ion-label position="stacked">Employee ID / NIK</ion-label>
            <ion-input
              v-model="form.employee_id"
              type="text"
              placeholder="e.g. 00123"
              required
            ></ion-input>
          </ion-item>

          <ion-item class="input-item">
            <ion-label position="stacked">Full Name</ion-label>
            <ion-input
              v-model="form.employee_name"
              type="text"
              placeholder="Enter Full Name"
              required
            ></ion-input>
          </ion-item>

          <ion-item class="input-item">
            <ion-label position="stacked">Position</ion-label>
            <ion-input
              v-model="form.position"
              type="text"
              placeholder="e.g. Operator"
              required
            ></ion-input>
          </ion-item>

          <ion-item class="input-item">
            <ion-label position="stacked">Section / Bagian</ion-label>
            <ion-input
              v-model="form.employee_section"
              type="text"
              placeholder="e.g. Hard Lolly"
              required
            ></ion-input>
          </ion-item>

          <div class="actions">
            <ion-button
              expand="block"
              type="submit"
              color="primary"
              class="submit-btn"
            >
              Register
            </ion-button>
          </div>
        </form>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  alertController,
} from "@ionic/vue";
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { UserService } from "@/services/UserService";

const router = useRouter();

const form = reactive({
  employee_id: "",
  employee_name: "",
  position: "",
  employee_section: "",
});

const submitForm = async () => {
  if (
    !form.employee_id ||
    !form.employee_name ||
    !form.position ||
    !form.employee_section
  ) {
    const alert = await alertController.create({
      header: "Missing Information",
      message: "Please fill in all fields.",
      buttons: ["OK"],
    });
    await alert.present();
    return;
  }

  // Save user data
  await UserService.saveUser({ ...form });

  // Navigate to Generator Page
  router.push("/generator");
};
</script>

<style scoped>
.registration-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  max-width: 600px;
  margin: 0 auto;
}

.title {
  text-align: center;
  margin-bottom: 24px;
  color: #000000;
  font-weight: 600;
}

.input-item {
  margin-bottom: 16px;
  --background: transparent;
}

ion-label {
  color: #666666 !important; /* Secondary text color */
  font-weight: 500;
}

ion-input {
  --color: #000000;
}

.submit-btn {
  margin-top: 24px;
  --color: #000000; /* Text Primary Black */
  font-weight: bold;
}
</style>
