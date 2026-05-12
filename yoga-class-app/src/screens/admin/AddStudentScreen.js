import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import API from "../../services/api";

export default function AddStudentScreen({ navigation }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleAdd = async () => {
    try {
      await API.post("/students/", {
        name,
        phone: phone,
        password: password,
        email: email,
      });

      Alert.alert("Success", "Student added");

      navigation.goBack();
    } catch (err) {
      console.log(err.response?.data || err.message);
      Alert.alert("Error", "Failed to add student");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Student</Text>

      <TextInput
        placeholder="Student Name"
        style={styles.input}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Phone"
        style={styles.input}
        onChangeText={setPhone}
      />
      <TextInput
        placeholder="Password"
        style={styles.input}
        onChangeText={setPassword}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={styles.btn} onPress={handleAdd}>
        <Text style={styles.btnText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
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
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
