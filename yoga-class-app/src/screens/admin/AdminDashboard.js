import { useEffect, useState } from "react";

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

export default function AdminDashboard({ navigation }) {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalBatches: 0,
    totalFees: 0,
    pendingFees: 0,
    todayAttendance: 0,
    attendancePercent: 0,
  });

  // ====================================
  // FETCH ANALYTICS
  // ====================================

  const fetchAnalytics = async () => {
    try {
      const res = await API.get("/analytics/dashboard");

      setStats(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}

      <LinearGradient colors={["#4CAF50", "#2E7D32"]} style={styles.header}>
        <Text style={styles.welcome}>Welcome Back 👋</Text>

        <Text style={styles.title}>Yoga Admin Dashboard</Text>

        <Text style={styles.subtitle}>Manage your yoga center efficiently</Text>
      </LinearGradient>

      {/* STATS */}

      <View style={styles.statsGrid}>
        {/* STUDENTS */}

        <View style={styles.card}>
          <Ionicons name="people" size={30} color="#4CAF50" />

          <Text style={styles.cardValue}>{stats.totalStudents}</Text>

          <Text style={styles.cardLabel}>Students</Text>
        </View>

        {/* BATCHES */}

        <View style={styles.card}>
          <Ionicons name="layers" size={30} color="#FF9800" />

          <Text style={styles.cardValue}>{stats.totalBatches}</Text>

          <Text style={styles.cardLabel}>Batches</Text>
        </View>

        {/* TODAY ATTENDANCE */}

        <View style={styles.card}>
          <Ionicons name="checkmark-circle" size={30} color="#2196F3" />

          <Text style={styles.cardValue}>{stats.todayAttendance}</Text>

          <Text style={styles.cardLabel}>Present Today</Text>
        </View>

        {/* ATTENDANCE */}

        <View style={styles.card}>
          <Ionicons name="stats-chart" size={30} color="#9C27B0" />

          <Text style={styles.cardValue}>{stats.attendancePercent}%</Text>

          <Text style={styles.cardLabel}>Attendance</Text>
        </View>
      </View>

      {/* FINANCE CARD */}

      <View style={styles.financeCard}>
        <View>
          <Text style={styles.financeLabel}>Fees Collected</Text>

          <Text style={styles.financeValue}>₹{stats.totalFees}</Text>
        </View>

        <Ionicons name="wallet" size={40} color="#fff" />
      </View>

      {/* PENDING CARD */}

      <View style={styles.pendingCard}>
        <View>
          <Text style={styles.pendingLabel}>Pending Fees</Text>

          <Text style={styles.pendingValue}>₹{stats.pendingFees}</Text>
        </View>

        <Ionicons name="alert-circle" size={40} color="#fff" />
      </View>

      {/* QUICK ACTIONS */}

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => navigation.navigate("AddStudent")}
      >
        <Ionicons name="person-add" size={24} color="#fff" />

        <Text style={styles.actionText}>Add Student</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => navigation.navigate("AddBatch")}
      >
        <Ionicons name="add-circle" size={24} color="#fff" />

        <Text style={styles.actionText}>Create Batch</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#f5f7f4",
  },

  header: {
    paddingTop: 70,

    paddingBottom: 40,

    paddingHorizontal: 24,

    borderBottomLeftRadius: 34,

    borderBottomRightRadius: 34,
  },

  welcome: {
    color: "#fff",

    fontSize: 18,
  },

  title: {
    color: "#fff",

    fontSize: 32,

    fontWeight: "bold",

    marginTop: 8,
  },

  subtitle: {
    color: "#E8F5E9",

    marginTop: 8,

    fontSize: 15,
  },

  statsGrid: {
    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",

    padding: 16,

    marginTop: -30,
  },

  card: {
    width: "47%",

    backgroundColor: "#fff",

    borderRadius: 24,

    padding: 22,

    marginBottom: 16,

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.06,

    shadowRadius: 10,

    elevation: 4,
  },

  cardValue: {
    fontSize: 26,

    fontWeight: "bold",

    color: "#222",

    marginTop: 12,
  },

  cardLabel: {
    color: "#777",

    marginTop: 6,

    fontSize: 14,
  },

  financeCard: {
    backgroundColor: "#4CAF50",

    marginHorizontal: 20,

    borderRadius: 26,

    padding: 24,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginTop: 10,
  },

  financeLabel: {
    color: "#E8F5E9",

    fontSize: 16,
  },

  financeValue: {
    color: "#fff",

    fontSize: 34,

    fontWeight: "bold",

    marginTop: 8,
  },

  pendingCard: {
    backgroundColor: "#4CAF50",

    marginHorizontal: 20,

    borderRadius: 26,

    padding: 24,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginTop: 18,
  },

  pendingLabel: {
    color: "#FFF3E0",

    fontSize: 16,
  },

  pendingValue: {
    color: "#fff",

    fontSize: 34,

    fontWeight: "bold",

    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 24,

    fontWeight: "bold",

    marginTop: 30,

    marginBottom: 16,

    marginHorizontal: 20,
  },

  actionButton: {
    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginBottom: 16,

    borderRadius: 22,

    padding: 20,

    flexDirection: "row",

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.04,

    shadowRadius: 8,

    elevation: 3,
  },

  actionText: {
    fontSize: 17,

    fontWeight: "600",

    marginLeft: 14,

    color: "#222",
  },
});
