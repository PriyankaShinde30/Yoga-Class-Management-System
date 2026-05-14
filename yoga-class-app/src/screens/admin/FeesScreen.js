import { useEffect, useState, useCallback } from "react";

import { useFocusEffect } from "@react-navigation/native";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import API from "../../services/api";

export default function FeesScreen() {
  const [fees, setFees] = useState([]);

  // ====================================
  // FETCH FEES
  // ====================================

  const fetchFees = async () => {
    try {
      const res = await API.get("/fees");

      console.log(res.data);

      setFees(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchFees();
    }, []),
  );

  // ====================================
  // MARK AS PAID
  // ====================================

  const markAsPaid = async (item) => {
    try {
      await API.post("/fees/pay", {
        payment_id: item.payment_id,
      });

      fetchFees();
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Fees</Text>

          <Text style={styles.count}>{fees.length} records</Text>
        </View>
      </View>

      {/* FEES LIST */}

      <FlatList
        data={fees}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="card-outline" size={70} color="#bbb" />

            <Text style={styles.emptyTitle}>No Fees Yet</Text>

            <Text style={styles.emptySubtitle}>
              Your fee records will appear here.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* TOP */}

            <View style={styles.top}>
              {/* ICON */}

              <View style={styles.iconBox}>
                <Ionicons name="card" size={28} color="#fff" />
              </View>

              {/* INFO */}

              <View style={styles.info}>
                {/* STUDENT NAME */}

                <Text style={styles.name}>{item.student_name}</Text>

                {/* BATCH */}

                <View style={styles.infoRow}>
                  <Ionicons name="layers" size={16} color="#777" />

                  <Text style={styles.batchName}>{item.batch_name}</Text>
                </View>

                {/* AMOUNT */}

                <View style={styles.infoRow}>
                  <Ionicons name="cash" size={16} color="#777" />

                  <Text style={styles.infoText}>₹{item.amount}</Text>
                </View>

                {/* PAID DATE */}

                {item.payment_status?.toLowerCase() === "verified" &&
                  item.paid_at && (
                    <View style={styles.infoRow}>
                      <Ionicons name="calendar" size={16} color="#777" />

                      <Text style={styles.infoText}>
                        Paid on {new Date(item.paid_at).toLocaleDateString()}
                      </Text>
                    </View>
                  )}
              </View>
            </View>

            {/* FOOTER */}

            <View style={styles.footer}>
              {/* STATUS */}

              <View
                style={[
                  styles.statusBox,

                  item.payment_status?.toLowerCase() === "verified"
                    ? styles.paid
                    : styles.pending,
                ]}
              >
                <Text style={styles.statusText}>
                  {item.payment_status?.toLowerCase() === "verified"
                    ? "Paid"
                    : "Pending"}
                </Text>
              </View>

              {/* VERIFY BUTTON */}

              {item.payment_status?.toLowerCase() !== "verified" && (
                <TouchableOpacity
                  style={styles.verifyBtn}
                  onPress={() => markAsPaid(item)}
                >
                  <Ionicons name="checkmark" size={18} color="#fff" />

                  <Text style={styles.btnText}>Verify</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}

// ====================================
// STYLES
// ====================================

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#f5f7f4",

    paddingTop: 60,
    paddingHorizontal: 18,
  },

  header: {
    marginBottom: 24,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",

    color: "#222",
  },

  count: {
    marginTop: 4,

    color: "#777",

    fontSize: 15,
  },

  card: {
    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 20,

    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,

    elevation: 3,
  },

  top: {
    flexDirection: "row",
  },

  iconBox: {
    width: 68,
    height: 68,

    borderRadius: 34,

    backgroundColor: "#4CAF50",

    justifyContent: "center",
    alignItems: "center",
  },

  info: {
    marginLeft: 16,

    flex: 1,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",

    color: "#222",

    marginBottom: 8,
  },

  infoRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 6,
  },

  infoText: {
    marginLeft: 10,

    color: "#666",

    fontSize: 14,
  },

  footer: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginTop: 24,
  },

  statusBox: {
    paddingHorizontal: 18,
    paddingVertical: 10,

    borderRadius: 18,
  },

  paid: {
    backgroundColor: "#E8F5E9",
  },

  pending: {
    backgroundColor: "#FFF3E0",
  },

  statusText: {
    fontWeight: "bold",

    color: "#333",
  },

  verifyBtn: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#4CAF50",

    paddingVertical: 12,
    paddingHorizontal: 18,

    borderRadius: 18,
  },

  btnText: {
    color: "#fff",

    fontWeight: "bold",

    marginLeft: 6,
  },
  emptyContainer: {
    alignItems: "center",

    justifyContent: "center",

    marginTop: 80,

    paddingHorizontal: 30,
  },

  emptyTitle: {
    fontSize: 22,

    fontWeight: "bold",

    color: "#444",

    marginTop: 18,
  },

  emptySubtitle: {
    textAlign: "center",

    color: "#888",

    fontSize: 15,

    marginTop: 8,

    lineHeight: 22,
  },
});
