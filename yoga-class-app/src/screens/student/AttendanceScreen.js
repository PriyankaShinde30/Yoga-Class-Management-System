import { useState, useEffect } from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";

import * as Location from "expo-location";

import { Ionicons } from "@expo/vector-icons";

import { LinearGradient } from "expo-linear-gradient";

import API from "../../services/api";

export default function AttendanceScreen() {
  const [attendance, setAttendance] = useState([]);

  const [attendancePercent, setAttendancePercent] = useState(0);

  // ====================================
  // FETCH ATTENDANCE
  // ====================================

  const fetchAttendance = async () => {
    try {
      const res = await API.get("/attendance");

      setAttendance(res.data);

      // CALCULATE %

      if (res.data.length > 0) {
        const presentCount = res.data.filter(
          (a) => a.status === "present",
        ).length;

        const percent = Math.round((presentCount / res.data.length) * 100);

        setAttendancePercent(percent);
      }
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ====================================
  // MARK ATTENDANCE
  // ====================================

  const markAttendance = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permission denied");

        return;
      }

      const location = await Location.getCurrentPositionAsync({});

      const latitude = location.coords.latitude;

      const longitude = location.coords.longitude;

      const res = await API.post("/attendance/mark", {
        latitude,
        longitude,
      });

      Alert.alert("Attendance", res.data.message);

      fetchAttendance();
    } catch (err) {
      Alert.alert(
        "Attendance",

        err.response?.data?.message || "Failed to mark attendance",
      );
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}

      <LinearGradient colors={["#4CAF50", "#2E7D32"]} style={styles.header}>
        <Text style={styles.title}>Attendance</Text>

        <Text style={styles.subtitle}>Track your yoga consistency 🧘</Text>

        {/* SUMMARY CARD */}

        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryLabel}>Attendance Rate</Text>

            <Text style={styles.summaryValue}>{attendancePercent}%</Text>
          </View>

          <View style={styles.circle}>
            <Ionicons name="checkmark-circle" size={42} color="#fff" />
          </View>
        </View>
      </LinearGradient>

      {/* MARK BUTTON */}

      <TouchableOpacity style={styles.markBtn} onPress={markAttendance}>
        <Ionicons name="location" size={24} color="#fff" />

        <Text style={styles.markBtnText}>Mark Today Attendance</Text>
      </TouchableOpacity>

      {/* HISTORY */}

      <Text style={styles.sectionTitle}>Attendance History</Text>

      <FlatList
        data={attendance}
        keyExtractor={(item) => item.attendance_id.toString()}
        scrollEnabled={false}
        renderItem={({ item }) => {
          const date = new Date(item.date);

          return (
            <View style={styles.card}>
              {/* LEFT */}

              <View style={styles.left}>
                <View style={styles.dateCircle}>
                  <Text style={styles.dateDay}>
                    {date.toLocaleDateString("en-GB", {
                      day: "numeric",
                    })}
                  </Text>
                </View>

                <View
                  style={{
                    marginLeft: 14,
                  }}
                >
                  <Text style={styles.dateText}>
                    {date.toLocaleDateString("en-GB", {
                      month: "long",

                      year: "numeric",
                    })}
                  </Text>

                  <Text style={styles.weekDay}>
                    {date.toLocaleDateString("en-US", {
                      weekday: "long",
                    })}
                  </Text>
                </View>
              </View>

              {/* STATUS */}

              <View
                style={[
                  styles.badge,

                  item.status === "present" ? styles.present : styles.absent,
                ]}
              >
                <Text
                  style={{
                    color: item.status === "present" ? "#2e7d32" : "#c62828",

                    fontWeight: "bold",
                  }}
                >
                  {item.status === "present" ? "Present" : "Absent"}
                </Text>
              </View>
            </View>
          );
        }}
      />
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

  summaryCard: {
    marginTop: 28,

    backgroundColor: "rgba(255,255,255,0.18)",

    borderRadius: 26,

    padding: 22,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },

  summaryLabel: {
    color: "#E8F5E9",

    fontSize: 14,
  },

  summaryValue: {
    color: "#fff",

    fontSize: 38,

    fontWeight: "bold",

    marginTop: 6,
  },

  circle: {
    width: 72,

    height: 72,

    borderRadius: 36,

    backgroundColor: "rgba(255,255,255,0.2)",

    justifyContent: "center",

    alignItems: "center",
  },

  markBtn: {
    backgroundColor: "#4CAF50",

    marginHorizontal: 20,

    marginTop: -24,

    borderRadius: 24,

    paddingVertical: 18,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.08,

    shadowRadius: 10,

    elevation: 4,
  },

  markBtnText: {
    color: "#fff",

    fontWeight: "bold",

    fontSize: 16,

    marginLeft: 10,
  },

  sectionTitle: {
    fontSize: 24,

    fontWeight: "bold",

    color: "#222",

    marginTop: 34,

    marginBottom: 18,

    marginHorizontal: 20,
  },

  card: {
    backgroundColor: "#fff",

    marginHorizontal: 20,

    borderRadius: 26,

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
  },

  dateCircle: {
    width: 58,

    height: 58,

    borderRadius: 29,

    backgroundColor: "#E8F5E9",

    justifyContent: "center",

    alignItems: "center",
  },

  dateDay: {
    color: "#4CAF50",

    fontWeight: "bold",

    fontSize: 20,
  },

  dateText: {
    fontSize: 18,

    fontWeight: "600",

    color: "#222",
  },

  weekDay: {
    color: "#777",

    marginTop: 4,

    fontSize: 14,
  },

  badge: {
    paddingHorizontal: 18,

    paddingVertical: 10,

    borderRadius: 20,
  },

  present: {
    backgroundColor: "#dff3e3",
  },

  absent: {
    backgroundColor: "#f8d7da",
  },
});
