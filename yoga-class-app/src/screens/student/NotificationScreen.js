import { useState, useEffect } from "react";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { LinearGradient } from "expo-linear-gradient";

import API from "../../services/api";

export default function NotificationScreen() {
  const [notifications, setNotifications] = useState([]);

  // =========================
  // FETCH NOTIFICATIONS
  // =========================

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/notifications/my");

      setNotifications(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // =========================
  // MARK AS READ
  // =========================

  const markAsRead = async (id) => {
    try {
      await API.put(`/notifications/${id}/read`);

      fetchNotifications();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // =========================
  // ICONS
  // =========================

  const getIcon = (type) => {
    switch (type?.toLowerCase()) {
      case "fee":
        return "card";

      case "attendance":
        return "calendar";

      case "batch":
        return "people";

      default:
        return "notifications";
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}

      <LinearGradient colors={["#4CAF50", "#2E7D32"]} style={styles.header}>
        <Text style={styles.title}>Notifications</Text>

        <Text style={styles.subtitle}>
          Stay updated with your yoga journey 🔔
        </Text>

        {/* SUMMARY */}

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Unread Messages</Text>

          <Text style={styles.summaryValue}>
            {notifications.filter((n) => !n.is_read).length}
          </Text>
        </View>
      </LinearGradient>

      {/* LIST */}

      <View
        style={{
          marginTop: 24,
          paddingBottom: 40,
        }}
      >
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.notification_id.toString()}
          scrollEnabled={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="notifications-outline" size={70} color="#ccc" />

              <Text style={styles.empty}>No notifications yet</Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.card, !item.is_read && styles.unreadCard]}
              onPress={() => markAsRead(item.notification_id)}
            >
              {/* LEFT */}

              <View style={styles.left}>
                {/* ICON */}

                <View
                  style={[
                    styles.iconCircle,

                    !item.is_read ? styles.activeIcon : styles.inactiveIcon,
                  ]}
                >
                  <Ionicons
                    name={getIcon(item.type)}
                    size={26}
                    color={!item.is_read ? "#4CAF50" : "#777"}
                  />
                </View>

                {/* CONTENT */}

                <View style={styles.content}>
                  <Text style={styles.type}>{item.type?.toUpperCase()}</Text>

                  <Text style={styles.message}>{item.message}</Text>

                  <Text style={styles.date}>
                    {new Date(item.sent_at).toLocaleDateString()}
                  </Text>
                </View>
              </View>

              {/* BADGE */}

              {!item.is_read && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>New</Text>
                </View>
              )}
            </TouchableOpacity>
          )}
        />
      </View>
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

  summaryCard: {
    marginTop: 28,

    backgroundColor: "rgba(255,255,255,0.18)",

    borderRadius: 24,

    padding: 22,
  },

  summaryLabel: {
    color: "#E8F5E9",

    fontSize: 14,
  },

  summaryValue: {
    color: "#fff",

    fontSize: 38,

    fontWeight: "bold",

    marginTop: 8,
  },

  emptyContainer: {
    alignItems: "center",

    marginTop: 80,
  },

  empty: {
    textAlign: "center",

    marginTop: 18,

    color: "#777",

    fontSize: 18,
  },

  card: {
    backgroundColor: "#fff",

    marginHorizontal: 20,

    borderRadius: 28,

    padding: 20,

    marginBottom: 16,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 10,

    elevation: 3,
  },

  unreadCard: {
    borderWidth: 2,

    borderColor: "#4CAF50",
  },

  left: {
    flexDirection: "row",
  },

  iconCircle: {
    width: 58,

    height: 58,

    borderRadius: 29,

    justifyContent: "center",

    alignItems: "center",
  },

  activeIcon: {
    backgroundColor: "#E8F5E9",
  },

  inactiveIcon: {
    backgroundColor: "#f1f1f1",
  },

  content: {
    flex: 1,

    marginLeft: 14,
  },

  type: {
    color: "#4CAF50",

    fontWeight: "bold",

    fontSize: 13,

    marginBottom: 8,
  },

  message: {
    fontSize: 17,

    lineHeight: 25,

    color: "#222",
  },

  date: {
    marginTop: 12,

    color: "#777",

    fontSize: 13,
  },

  badge: {
    position: "absolute",

    top: 18,

    right: 18,

    backgroundColor: "#4CAF50",

    paddingHorizontal: 12,

    paddingVertical: 5,

    borderRadius: 20,
  },

  badgeText: {
    color: "#fff",

    fontWeight: "bold",

    fontSize: 12,
  },
});
