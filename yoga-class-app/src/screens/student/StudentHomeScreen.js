import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { LinearGradient } from "expo-linear-gradient";

import API from "../../services/api";

export default function StudentDashboard({ user, navigation }) {
  const [attendance, setAttendance] = useState(0);
  const [profile, setProfile] = useState(null);

  const [feeStatus, setFeeStatus] = useState("Pending");

  // ====================================
  // FETCH DATA
  // ====================================

  const fetchDashboardData = async () => {
    try {
      // ATTENDANCE

      const attendanceRes = await API.get("/attendance/percent");

      setAttendance(attendanceRes.data?.percent || 0);

      // FEES

      const feeRes = await API.get("/fees/my");

      const hasPending = feeRes.data.some(
        (fee) => fee.payment_status !== "verified",
      );

      setFeeStatus(hasPending ? "Pending" : "Paid");
    } catch (err) {
      console.log(err.message);
    }
  };

  const loadUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem("user");

      if (storedUser) {
        setProfile(JSON.parse(storedUser));
      }
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    fetchDashboardData();
    loadUser();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}

      <LinearGradient colors={["#4CAF50", "#2E7D32"]} style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.welcome}>Welcome Back 👋</Text>

          <TouchableOpacity
            style={styles.notificationBtn}
            onPress={() => navigation.navigate("Notifications")}
          >
            <Ionicons name="notifications" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <Text style={styles.name}>{profile?.name}</Text>

        <Text style={styles.subtitle}>Stay calm, focused & healthy 🧘</Text>

        {/* MINI CARD */}

        <View style={styles.headerCard}>
          <View>
            <Text style={styles.headerCardLabel}>Current Status</Text>

            <Text style={styles.headerCardValue}>Active Student</Text>
          </View>

          <Ionicons name="sparkles" size={28} color="#fff" />
        </View>
      </LinearGradient>

      {/* STATS */}

      <View style={styles.statsGrid}>
        {/* ATTENDANCE */}

        <View style={styles.card}>
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: "#E8F5E9",
              },
            ]}
          >
            <Ionicons name="checkmark-circle" size={32} color="#4CAF50" />
          </View>

          <Text style={styles.cardValue}>{attendance}%</Text>

          <Text style={styles.cardLabel}>Attendance</Text>
        </View>

        {/* FEES */}

        <View style={styles.card}>
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: "#FFF3E0",
              },
            ]}
          >
            <Ionicons name="card" size={32} color="#FF9800" />
          </View>

          <Text style={styles.cardValue}>{feeStatus}</Text>

          <Text style={styles.cardLabel}>Fee Status</Text>
        </View>
      </View>

      {/* MOTIVATION */}

      <View style={styles.quoteCard}>
        <Ionicons name="leaf" size={34} color="#4CAF50" />

        <Text style={styles.quote}>
          Yoga is the journey of the self, through the self, to the self.
        </Text>

        <Text style={styles.author}>— Bhagavad Gita</Text>
      </View>

      {/* DAILY REMINDER */}

      <Text style={styles.sectionTitle}>Daily Reminder</Text>

      <LinearGradient
        colors={["#66BB6A", "#43A047"]}
        style={styles.reminderCard}
      >
        <View style={styles.reminderIcon}>
          <Ionicons name="time" size={28} color="#fff" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.reminderTitle}>Stay Consistent</Text>

          <Text style={styles.reminderText}>
            Attend your yoga session today and maintain discipline.
          </Text>
        </View>
      </LinearGradient>

      {/* QUICK ACTIONS */}

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate("Attendance")}
        >
          <Ionicons name="checkmark-circle" size={26} color="#4CAF50" />

          <Text style={styles.actionText}>Attendance</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate("Fees")}
        >
          <Ionicons name="cash" size={26} color="#4CAF50" />

          <Text style={styles.actionText}>Fees</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate("Profile")}
        >
          <Ionicons name="person" size={26} color="#4CAF50" />

          <Text style={styles.actionText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#f5f7f4",
  },

  headerTop: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },

  notificationBtn: {
    width: 48,

    height: 48,

    borderRadius: 24,

    backgroundColor: "rgba(255,255,255,0.18)",

    justifyContent: "center",

    alignItems: "center",
  },
  header: {
    paddingTop: 70,

    paddingBottom: 42,

    paddingHorizontal: 24,

    borderBottomLeftRadius: 34,

    borderBottomRightRadius: 34,
  },

  welcome: {
    color: "#fff",

    fontSize: 18,
  },

  name: {
    color: "#fff",

    fontSize: 34,

    fontWeight: "bold",

    marginTop: 8,
  },

  subtitle: {
    color: "#E8F5E9",

    marginTop: 10,

    fontSize: 16,
  },

  headerCard: {
    marginTop: 26,

    backgroundColor: "rgba(255,255,255,0.18)",

    borderRadius: 22,

    padding: 18,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },

  headerCardLabel: {
    color: "#E8F5E9",

    fontSize: 14,
  },

  headerCardValue: {
    color: "#fff",

    fontSize: 20,

    fontWeight: "bold",

    marginTop: 6,
  },

  statsGrid: {
    flexDirection: "row",

    justifyContent: "space-between",

    paddingHorizontal: 16,

    marginTop: -30,
  },

  card: {
    width: "48%",

    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 22,

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.06,

    shadowRadius: 10,

    elevation: 4,
  },

  iconCircle: {
    width: 68,

    height: 68,

    borderRadius: 34,

    justifyContent: "center",

    alignItems: "center",
  },

  cardValue: {
    fontSize: 26,

    fontWeight: "bold",

    marginTop: 14,

    color: "#222",
  },

  cardLabel: {
    marginTop: 6,

    color: "#777",

    fontSize: 15,
  },

  quoteCard: {
    backgroundColor: "#fff",

    marginHorizontal: 16,

    marginTop: 22,

    borderRadius: 28,

    padding: 28,

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 10,

    elevation: 3,
  },

  quote: {
    marginTop: 18,

    fontSize: 20,

    textAlign: "center",

    lineHeight: 30,

    color: "#333",

    fontStyle: "italic",
  },

  author: {
    marginTop: 14,

    color: "#777",

    fontSize: 14,
  },

  sectionTitle: {
    fontSize: 24,

    fontWeight: "bold",

    marginTop: 34,

    marginHorizontal: 20,

    marginBottom: 18,

    color: "#222",
  },

  reminderCard: {
    marginHorizontal: 20,

    borderRadius: 28,

    padding: 24,

    flexDirection: "row",

    alignItems: "center",
  },

  reminderIcon: {
    width: 60,

    height: 60,

    borderRadius: 30,

    backgroundColor: "rgba(255,255,255,0.2)",

    justifyContent: "center",

    alignItems: "center",

    marginRight: 16,
  },

  reminderTitle: {
    color: "#fff",

    fontWeight: "bold",

    fontSize: 20,
  },

  reminderText: {
    color: "#E8F5E9",

    marginTop: 8,

    lineHeight: 22,

    fontSize: 14,
  },

  actionsRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    paddingHorizontal: 20,

    marginBottom: 40,
  },

  actionBtn: {
    width: "30%",

    backgroundColor: "#fff",

    borderRadius: 24,

    paddingVertical: 24,

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 10,

    elevation: 3,
  },

  actionText: {
    marginTop: 10,

    color: "#333",

    fontWeight: "600",
  },
});
