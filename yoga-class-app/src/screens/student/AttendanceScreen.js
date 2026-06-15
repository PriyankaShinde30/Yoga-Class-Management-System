import { useState, useEffect } from "react";
import Toast from "react-native-toast-message";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import * as Location from "expo-location";

import { Ionicons } from "@expo/vector-icons";

import { LinearGradient } from "expo-linear-gradient";

import API from "../../services/api";

export default function AttendanceScreen() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);

  const [marking, setMarking] = useState(false);

  const [attendancePercent, setAttendancePercent] = useState(0);

  // ====================================
  // FETCH ATTENDANCE
  // ====================================

  const fetchAttendance = async () => {
    try {
      const res = await API.get("/attendance");
      setLoading(true);

      setAttendance(res.data);

      // CALCULATE %

      if (res.data.length > 0) {
        const presentCount = res.data.filter(
          (a) => a.status === "present",
        ).length;

        const percent = Math.round((presentCount / res.data.length) * 100);

        setAttendancePercent(percent);
      } else {
        setAttendancePercent(0);
      }
    } catch (err) {
      console.log(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  // ====================================
  // MARK ATTENDANCE
  // ====================================

  const markAttendance = async () => {
    try {
      // LOCATION PERMISSION
      setMarking(true);

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location permission is required.");

        return;
      }

      // GET CURRENT LOCATION

      const location = await Location.getCurrentPositionAsync({});

      const latitude = location.coords.latitude;

      const longitude = location.coords.longitude;

      // API CALL

      const res = await API.post("/attendance/mark", {
        latitude,
        longitude,
      });

      Toast.show({
        type: "success",
        text1: "Attendance Marked ✅",
        text2: "You are inside yoga center radius.",
      });

      fetchAttendance();
    } catch (err) {
      const message = err.response?.data?.message;

      // TOO FAR

      if (message === "You are too far from yoga center") {
        Alert.alert(
          "Outside Allowed Area",
          "You are not inside the yoga center radius.",
        );

        return;
      }

      // TIME RESTRICTION

      if (message === "Attendance allowed only between 6 AM and 9 AM") {
        Alert.alert(
          "Attendance Closed",
          "Attendance can only be marked between 6 AM and 9 AM.",
        );

        return;
      }

      // DUPLICATE

      if (message === "Already marked today") {
        Toast.show({
          type: "error",
          text1: "Attendance Failed",
          text2: "You already marked attendance today.",
        });

        return;
      }

      // DEFAULT

      Toast.show({
        type: "error",
        text1: "Attendance Failed",
        text2: message || "Something went wrong",
      });
    } finally {
      setMarking(false);
    }
  };

  // ====================================
  // LOAD DATA
  // ====================================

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

      <TouchableOpacity
        style={[
          styles.markBtn,

          marking && {
            opacity: 0.7,
          },
        ]}
        onPress={markAttendance}
        disabled={marking}
      >
        <Ionicons name="location" size={24} color="#fff" />

        {marking ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.markBtnText}>Mark Today Attendance</Text>
        )}
      </TouchableOpacity>

      {/* HISTORY */}

      <Text style={styles.sectionTitle}>Attendance History</Text>

      <FlatList
        data={attendance}
        keyExtractor={(item) => item.attendance_id.toString()}
        scrollEnabled={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={70} color="#bbb" />

            <Text style={styles.emptyTitle}>No Attendance Yet</Text>

            <Text style={styles.emptySubtitle}>
              Your attendance records will appear here.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const date = new Date(item.date);

          if (loading) {
            return (
              <View style={styles.loader}>
                <ActivityIndicator size="large" color="#4CAF50" />

                <Text style={styles.loadingText}>Loading attendance...</Text>
              </View>
            );
          }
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
  loader: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: "#f5f7f4",
  },

  loadingText: {
    marginTop: 14,

    color: "#666",

    fontSize: 16,
  },
});
