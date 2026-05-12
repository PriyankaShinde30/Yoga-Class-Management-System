import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { LinearGradient } from "expo-linear-gradient";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen({ navigation }) {
  // =========================
  // USER STATE
  // =========================

  const [profile, setProfile] = useState(null);

  // =========================
  // LOAD USER
  // =========================

  useEffect(() => {
    loadUser();
  }, []);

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

  // =========================
  // ROLE
  // =========================

  const role = profile?.roles?.includes("admin") ? "Administrator" : "Student";

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("token");

      await AsyncStorage.removeItem("user");

      navigation.reset({
        index: 0,

        routes: [
          {
            name: "Login",
          },
        ],
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}

      <LinearGradient colors={["#4CAF50", "#2E7D32"]} style={styles.header}>
        <Text style={styles.title}>Profile</Text>

        <Text style={styles.subtitle}>Your account & membership details</Text>
      </LinearGradient>

      {/* PROFILE CARD */}

      <View style={styles.card}>
        {/* AVATAR */}

        <View style={styles.avatarContainer}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
            }}
            style={styles.avatar}
          />
        </View>

        {/* NAME */}

        <Text style={styles.name}>{profile?.name || "User"}</Text>

        {/* ROLE */}

        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>{role}</Text>
        </View>

        {/* INFO */}

        <View style={styles.infoBox}>
          {/* EMAIL */}

          <View style={styles.infoRow}>
            <View style={styles.iconCircle}>
              <Ionicons name="mail" size={20} color="#4CAF50" />
            </View>

            <View>
              <Text style={styles.label}>Email</Text>

              <Text style={styles.infoText}>
                {profile?.email || "No Email"}
              </Text>
            </View>
          </View>

          {/* PHONE */}

          <View style={styles.infoRow}>
            <View style={styles.iconCircle}>
              <Ionicons name="call" size={20} color="#4CAF50" />
            </View>

            <View>
              <Text style={styles.label}>Phone</Text>

              <Text style={styles.infoText}>
                {profile?.phone || "No Phone"}
              </Text>
            </View>
          </View>

          {/* ACCESS */}

          <View style={styles.infoRow}>
            <View style={styles.iconCircle}>
              <Ionicons name="shield-checkmark" size={20} color="#4CAF50" />
            </View>

            <View>
              <Text style={styles.label}>Access</Text>

              <Text style={styles.infoText}>{role}</Text>
            </View>
          </View>
        </View>

        {/* LOGOUT */}

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color="#fff" />

          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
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

  card: {
    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginTop: -40,

    borderRadius: 34,

    padding: 28,

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.06,

    shadowRadius: 10,

    elevation: 4,

    marginBottom: 40,
  },

  avatarContainer: {
    width: 130,

    height: 130,

    borderRadius: 65,

    backgroundColor: "#E8F5E9",

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 22,
  },

  avatar: {
    width: 110,

    height: 110,

    borderRadius: 55,
  },

  name: {
    fontSize: 30,

    fontWeight: "bold",

    color: "#222",
  },

  roleBadge: {
    marginTop: 12,

    backgroundColor: "#E8F5E9",

    paddingHorizontal: 20,

    paddingVertical: 8,

    borderRadius: 22,
  },

  roleText: {
    color: "#4CAF50",

    fontWeight: "bold",

    fontSize: 14,
  },

  infoBox: {
    width: "100%",

    marginTop: 34,
  },

  infoRow: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#f9f9f9",

    padding: 16,

    borderRadius: 22,

    marginBottom: 16,
  },

  iconCircle: {
    width: 48,

    height: 48,

    borderRadius: 24,

    backgroundColor: "#E8F5E9",

    justifyContent: "center",

    alignItems: "center",

    marginRight: 14,
  },

  label: {
    color: "#777",

    fontSize: 13,
  },

  infoText: {
    color: "#222",

    fontSize: 16,

    fontWeight: "600",

    marginTop: 3,
  },

  logoutBtn: {
    marginTop: 26,

    backgroundColor: "#F44336",

    width: "100%",

    paddingVertical: 17,

    borderRadius: 22,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  logoutText: {
    color: "#fff",

    fontWeight: "bold",

    fontSize: 16,

    marginLeft: 8,
  },
});
