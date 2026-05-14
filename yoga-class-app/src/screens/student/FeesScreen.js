import { useState, useEffect } from "react";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { LinearGradient } from "expo-linear-gradient";

import API from "../../services/api";

export default function FeesScreen() {
  const [fees, setFees] = useState([]);

  // =========================
  // FETCH FEES
  // =========================

  const fetchFees = async () => {
    try {
      const res = await API.get("/fees/my");

      console.log(res.data);

      setFees(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  // =========================
  // PAYMENT REQUEST
  // =========================

  const handlePaymentRequest = () => {
    Alert.alert(
      "Payment Request",
      "Please pay fees to admin. Admin will verify payment manually.",
    );
  };

  // =========================
  // TOTAL PENDING
  // =========================

  const totalPending = fees
    .filter((f) => f.payment_status !== "verified")
    .reduce((sum, f) => sum + Number(f.amount || 0), 0);

  const totalPaid = fees
    .filter((f) => f.payment_status === "verified")
    .reduce((sum, f) => sum + Number(f.amount || 0), 0);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}

      <LinearGradient colors={["#4CAF50", "#2E7D32"]} style={styles.header}>
        <Text style={styles.title}>Fees</Text>

        <Text style={styles.subtitle}>Manage your yoga payments 💳</Text>

        {/* SUMMARY */}

        <View style={styles.summaryRow}>
          {/* PAID */}

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Paid</Text>

            <Text style={styles.summaryValue}>₹{totalPaid}</Text>
          </View>

          {/* PENDING */}

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Pending</Text>

            <Text style={styles.summaryValue}>₹{totalPending}</Text>
          </View>
        </View>
      </LinearGradient>

      {/* HISTORY */}

      <Text style={styles.sectionTitle}>Payment History</Text>

      <FlatList
        data={fees}
        keyExtractor={(item) => item.payment_id.toString()}
        scrollEnabled={false}
        renderItem={({ item }) => {
          return (
            <View style={styles.card}>
              {/* LEFT */}

              <View style={styles.left}>
                {/* ICON */}

                <View
                  style={[
                    styles.iconCircle,

                    item.payment_status === "verified"
                      ? styles.paidCircle
                      : styles.pendingCircle,
                  ]}
                >
                  <Ionicons
                    name={
                      item.payment_status === "verified" ? "checkmark" : "time"
                    }
                    size={24}
                    color={
                      item.payment_status === "verified" ? "#4CAF50" : "#FF9800"
                    }
                  />
                </View>

                {/* INFO */}

                <View
                  style={{
                    marginLeft: 14,
                  }}
                >
                  {/* BATCH NAME */}

                  <Text style={styles.month}>
                    {item.batch_name || "No Batch"}
                  </Text>

                  {/* AMOUNT */}

                  <Text style={styles.amount}>₹{item.amount}</Text>

                  {/* DATE */}

                  <Text style={styles.due}>
                    {item.payment_status === "verified"
                      ? `Paid on ${new Date(
                          item.paid_at || item.payment_date,
                        ).toLocaleDateString()}`
                      : `Created on ${new Date(
                          item.payment_date,
                        ).toLocaleDateString()}`}
                  </Text>
                </View>
              </View>

              {/* RIGHT */}

              {item.payment_status === "verified" ? (
                <View style={[styles.badge, styles.paid]}>
                  <Text style={styles.paidText}>Paid</Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={[styles.badge, styles.unpaid]}
                  onPress={handlePaymentRequest}
                >
                  <Text style={styles.payText}>Request</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        }}
      />
    </ScrollView>
  );
}

// =========================
// STYLES
// =========================

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#f5f7f4",
  },

  header: {
    paddingTop: 70,

    paddingBottom: 42,

    paddingHorizontal: 22,

    borderBottomLeftRadius: 34,

    borderBottomRightRadius: 34,
  },

  title: {
    color: "#fff",

    fontSize: 34,

    fontWeight: "bold",
  },

  subtitle: {
    color: "#E8F5E9",

    marginTop: 8,

    fontSize: 16,
  },

  summaryRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: 28,
  },

  summaryCard: {
    width: "48%",

    backgroundColor: "rgba(255,255,255,0.18)",

    borderRadius: 24,

    padding: 20,
  },

  summaryLabel: {
    color: "#E8F5E9",

    fontSize: 14,
  },

  summaryValue: {
    color: "#fff",

    fontSize: 28,

    fontWeight: "bold",

    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 24,

    fontWeight: "bold",

    color: "#222",

    marginTop: 30,

    marginBottom: 18,

    marginHorizontal: 20,
  },

  card: {
    backgroundColor: "#fff",

    marginHorizontal: 20,

    borderRadius: 28,

    padding: 20,

    marginBottom: 16,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 10,

    elevation: 3,
  },

  left: {
    flexDirection: "row",

    alignItems: "center",

    flex: 1,
  },

  iconCircle: {
    width: 58,

    height: 58,

    borderRadius: 29,

    justifyContent: "center",

    alignItems: "center",
  },

  paidCircle: {
    backgroundColor: "#E8F5E9",
  },

  pendingCircle: {
    backgroundColor: "#FFF3E0",
  },

  month: {
    fontSize: 20,

    fontWeight: "600",

    color: "#222",
  },

  amount: {
    color: "#555",

    marginTop: 5,

    fontSize: 17,
  },

  due: {
    color: "#888",

    marginTop: 4,

    fontSize: 14,
  },

  badge: {
    paddingHorizontal: 18,

    paddingVertical: 10,

    borderRadius: 20,
  },

  paid: {
    backgroundColor: "#dff3e3",
  },

  unpaid: {
    backgroundColor: "#4CAF50",
  },

  paidText: {
    color: "#2e7d32",

    fontWeight: "bold",
  },

  payText: {
    color: "#fff",

    fontWeight: "bold",
  },
});
