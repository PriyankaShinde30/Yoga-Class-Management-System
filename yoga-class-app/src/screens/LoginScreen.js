import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  AsyncStorage,
} from "react-native";

import { loginUser } from "../services/authService";
import { saveToken, saveUser } from "../utils/storage";

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const data = await loginUser(phone, password);

      await saveToken(data.token);
      await saveUser(data.user);
      const role = data.user.roles?.[0];

      // 🔥 ROLE BASED NAVIGATION
      if (role === "admin") {
        navigation.replace("Admin", { user: data.user });
      } else {
        navigation.replace("Student");
      }
      await AsyncStorage.setItem("user", JSON.stringify(data.data.user));
    } catch (err) {
      console.log("LOGIN ERROR:", err.response?.data || err.message);
      Alert.alert("Login Failed", err.response?.data?.message || "Error");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Yoga Class</Text>

      <TextInput
        placeholder="Phone Number"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
  },
  btn: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 8,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
