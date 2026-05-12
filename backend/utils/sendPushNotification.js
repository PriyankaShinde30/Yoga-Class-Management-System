const axios = require("axios");

exports.sendPushNotification = async (expoPushToken, title, body) => {
  try {
    await axios.post(
      "https://exp.host/--/api/v2/push/send",
      {
        to: expoPushToken,
        sound: "default",
        title,
        body,
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      },
    );

    console.log("Push notification sent");
  } catch (err) {
    console.log(err.message);
  }
};
