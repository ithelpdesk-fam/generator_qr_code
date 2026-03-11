<template>
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from "@ionic/vue";
import { onMounted } from "vue";
import { ScreenOrientation } from "@capacitor/screen-orientation";

onMounted(async () => {
  try {
    await ScreenOrientation.lock({ orientation: "portrait" });
  } catch (e) {
    // Fallback or ignore if not supported (e.g. browser)
    console.log("Screen orientation lock not supported");
  }
});
</script>
