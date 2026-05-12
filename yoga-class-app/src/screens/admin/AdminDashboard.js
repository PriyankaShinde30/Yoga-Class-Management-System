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
      </LinearGradient>

      {/* STATS */}

      <View style={styles.statsGrid}>
        {/* STUDENTS */}

        <View style={styles.card}>
          <Ionicons name="people" size={34} color="#4CAF50" />

          <Text style={styles.cardValue}>{stats.totalStudents}</Text>

          <Text style={styles.cardLabel}>Students</Text>
        </View>

        {/* BATCHES */}

        <View style={styles.card}>
          <Ionicons name="layers" size={34} color="#FF9800" />

          <Text style={styles.cardValue}>{stats.totalBatches}</Text>

          <Text style={styles.cardLabel}>Batches</Text>
        </View>

        {/* FEES */}

        <View style={styles.card}>
          <Ionicons name="card" size={34} color="#2196F3" />

          <Text style={styles.cardValue}>₹{stats.totalFees}</Text>

          <Text style={styles.cardLabel}>Fees Collected</Text>
        </View>

        {/* ATTENDANCE */}

        <View style={styles.card}>
          <Ionicons name="checkmark-circle" size={34} color="#9C27B0" />

          <Text style={styles.cardValue}>{stats.attendancePercent}%</Text>

          <Text style={styles.cardLabel}>Attendance</Text>
        </View>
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

// ====================================
// STYLES
// ====================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7f4",
  },

  header: {
    paddingTop: 70,
    paddingBottom: 40,
    paddingHorizontal: 24,

    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  welcome: {
    color: "#fff",
    fontSize: 18,
  },

  title: {
    color: "#fff",

    fontSize: 32,
    fontWeight: "bold",

    marginTop: 10,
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

    padding: 20,

    marginBottom: 16,

    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  cardValue: {
    fontSize: 26,
    fontWeight: "bold",

    marginTop: 10,

    color: "#222",
  },

  cardLabel: {
    color: "#777",

    marginTop: 5,

    fontSize: 15,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",

    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 15,
  },

  actionButton: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#4CAF50",

    marginHorizontal: 20,
    marginBottom: 15,

    padding: 18,

    borderRadius: 18,
  },

  actionText: {
    color: "#fff",

    fontSize: 18,
    fontWeight: "bold",

    marginLeft: 14,
  },
});
