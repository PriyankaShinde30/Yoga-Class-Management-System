const axios = require("axios");

exports.sendSMS = async (to, message) => {
  try {
    const response = await axios.post(
      "https://www.fast2sms.com/dev/bulkV2",
      {
        route: "q", // ✅ no DLT required
        message: message,
        language: "english",
        flash: 0,
        numbers: to,
      },
      {
        headers: {
          authorization: process.env.FAST2SMS_API_KEY,
          "Content-Type": "application/json",
        },
      },
    );

    console.log("✅ SMS SUCCESS:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ SMS ERROR:", error.response?.data || error.message);
    throw error;
  }
};
