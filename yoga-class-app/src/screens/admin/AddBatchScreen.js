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

export default function AddBatchScreen({ navigation }) {
  const [name, setName] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [capacity, setCapacity] = useState("");
  const [monthlyFee, setMonthlyFee] = useState("");

  const handleAdd = async () => {
    try {
      await API.post("/batches", {
        name,
        start_time: start,
        end_time: end,
        max_capacity: capacity,
        monthly_fee: Number(monthlyFee),
      });

      Alert.alert("Success", "Batch added");

      navigation.goBack();
    } catch (err) {
      console.log(err.response?.data || err.message);
      Alert.alert("Error", "Failed to add batch");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Batch</Text>

      <TextInput
        placeholder="Batch Name"
        style={styles.input}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Start Time"
        style={styles.input}
        onChangeText={setStart}
      />
      <TextInput
        placeholder="End Time"
        style={styles.input}
        onChangeText={setEnd}
      />
      <TextInput
        placeholder="Capacity"
        style={styles.input}
        onChangeText={setCapacity}
      />
      <TextInput
        placeholder="Monthly Fee"
        style={styles.input}
        keyboardType="numeric"
        onChangeText={setMonthlyFee}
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
