import { useEffect } from "react";

import AppNavigator from "./src/navigation/AppNavigator";
import Toast from "react-native-toast-message";

import * as Notifications from "expo-notifications";
import * as Device from "expo-device";

import API from "./src/services/api";

// ====================================
// APP
// ====================================

export default function App() {
  // ====================================
  // REGISTER PUSH NOTIFICATIONS
  // ====================================

  useEffect(() => {
    registerForPushNotifications();
  }, []);

  // ====================================
  // UI
  // ====================================

  return (
    <>
      <AppNavigator />
      <Toast />
    </>
  );
}

// ====================================
// REGISTER FUNCTION
// ====================================

async function registerForPushNotifications() {
  try {
    // ONLY REAL DEVICE

    if (!Device.isDevice) {
      console.log("Push notifications require real device");

      return;
    }

    // CHECK PERMISSION

    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    // ASK PERMISSION

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();

      finalStatus = status;
    }

    // PERMISSION DENIED

    if (finalStatus !== "granted") {
      console.log("Push notification permission denied");

      return;
    }

    // GET EXPO TOKEN

    const tokenData = await Notifications.getExpoPushTokenAsync();

    const token = tokenData.data;

    console.log("Expo Push Token:", token);

    // SAVE TOKEN TO BACKEND

    await API.post("/push/token", {
      token,
    });

    console.log("Push token saved");
  } catch (err) {
    console.log(err.response?.data || err.message);
  }
}
