<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>QR Code</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding" style="--background: #ffffff">
      <div v-if="!user" class="loading-container">
        <p>Loading user data...</p>
      </div>

      <div v-else class="content-container">
        <!-- State 1: Idle -->
        <div v-if="!showQR" class="idle-state">
          <div class="user-info-preview">
            <h3>Hello, {{ user.employee_name }}</h3>
            <p>{{ user.position }}</p>
          </div>
          <ion-button
            expand="block"
            class="generate-btn"
            @click="generateQR"
            color="primary"
          >
            Generate QR Code
          </ion-button>
        </div>

        <!-- State 2: Active (QR Display) -->
        <div v-else class="active-state">
          <div class="qr-info">
            <h2 class="employee-name">{{ user.employee_name }}</h2>
            <p class="employee-position">{{ user.position }}</p>
            <p class="detail-text">ID: {{ user.employee_id }}</p>
            <p class="detail-text">Bagian: {{ user.employee_section }}</p>
          </div>

          <div class="qr-image-container">
            <img v-if="qrCodeUrl" :src="qrCodeUrl" alt="Employee QR Code" />
          </div>

          <div class="timer-container">
            <p>
              Auto-closing in <span class="timer-count">{{ timeLeft }}</span> s
            </p>
          </div>

          <ion-button
            expand="block"
            color="primary"
            class="close-btn"
            @click="closeQR"
          >
            Close
          </ion-button>
        </div>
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
  IonButton,
  onIonViewWillEnter,
  onIonViewWillLeave,
} from "@ionic/vue";
import { ref } from "vue";
import { useRouter } from "vue-router";
import QRCode from "qrcode";
import { format } from "date-fns";
import { UserService, UserData } from "@/services/UserService";

const router = useRouter();
const user = ref<UserData | null>(null);
const showQR = ref(false);
const qrCodeUrl = ref("");
const timeLeft = ref(30);
let timerInterval: any = null;

// Load user data when entering the view
onIonViewWillEnter(async () => {
  const userData = await UserService.getUser();
  if (userData) {
    user.value = userData;
  } else {
    // Should not happen due to route guard, but safety check
    router.replace("/register");
  }
});

onIonViewWillLeave(() => {
  stopTimer();
  showQR.value = false;
});

const generateQR = async () => {
  if (!user.value) return;

  const now = new Date();
  const dateStr = format(now, "yyyy-MM-dd");
  const timeStr = format(now, "HH:mm:ss");

  // Format:
  // Date : yyyy-MM-dd
  // Time : HH:mm:ss
  // employee_id : [stored_id]
  // employee_name : [stored_name]
  // employee_section : [stored_section]

  const qrContent = `Date : ${dateStr}
Time : ${timeStr}
employee_id : ${user.value.employee_id}
employee_name : ${user.value.employee_name}
employee_section : ${user.value.employee_section}
apps_id : Fam20260220`;

  try {
    qrCodeUrl.value = await QRCode.toDataURL(qrContent, {
      width: 300,
      margin: 1,
    });
    showQR.value = true;
    startTimer();
  } catch (err) {
    console.error("Error generating QR", err);
  }
};

const startTimer = () => {
  timeLeft.value = 30;
  if (timerInterval) clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    timeLeft.value--;
    if (timeLeft.value <= 0) {
      closeQR();
    }
  }, 1000);
};

const stopTimer = () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
};

const closeQR = () => {
  stopTimer();
  showQR.value = false;
  qrCodeUrl.value = "";
};
</script>

<style scoped>
.content-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.idle-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}

.user-info-preview {
  text-align: center;
}

.user-info-preview h3 {
  color: #000000;
  font-weight: bold;
}

.generate-btn {
  width: 100%;
  max-width: 300px;
  --color: #000000;
  font-weight: bold;
}

.active-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 24px;
}

.qr-info .employee-name {
  text-transform: uppercase;
  font-weight: bold;
  color: #000000;
  margin-bottom: 4px;
}

.qr-info .employee-position {
  color: #666666;
  margin: 0;
  font-size: 1.1em;
}

.qr-info .detail-text {
  color: #666666;
  margin: 4px 0;
  font-size: 0.9em;
}

.qr-image-container {
  padding: 16px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.qr-image-container img {
  display: block;
  width: 250px;
  height: 250px;
}

.timer-container p {
  font-weight: bold;
  color: #d32f2f; /* Red for urgency */
}

.close-btn {
  width: 100%;
  max-width: 300px;
  --color: #000000;
}
</style>
