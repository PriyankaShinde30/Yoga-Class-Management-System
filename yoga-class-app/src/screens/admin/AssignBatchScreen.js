import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import API from "../../services/api";

export default function AssignBatchScreen() {
  const [students, setStudents] = useState([]);
  const [batches, setBatches] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const stu = await API.get("/students");
      const bat = await API.get("/batches");

      setStudents(stu.data);
      setBatches(bat.data);
      setSelectedBatch(bat.data[0]?.batch_id);
    } catch (err) {
      console.log(err);
    }
  };

  const assignStudent = async (userId) => {
    try {
      await API.post("/students/assign-batch", {
        user_id: userId,
        batch_id: selectedBatch,
      });

      Alert.alert("Success", "Assigned successfully");
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Failed");
    }
  };

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  const getInitial = (name) => name?.charAt(0).toUpperCase();

  return (
    <View style={styles.container}>
      {/* TITLE */}
      <Text style={styles.title}>Assign Students</Text>

      {/* BATCH SELECT */}
      <Text style={styles.label}>Select Batch</Text>
      <View style={styles.batchRow}>
        {batches.map((b) => (
          <TouchableOpacity
            key={b.batch_id}
            style={[
              styles.batchChip,
              selectedBatch === b.batch_id && styles.activeChip,
            ]}
            onPress={() => setSelectedBatch(b.batch_id)}
          >
            <Text
              style={{
                color: selectedBatch === b.batch_id ? "#fff" : "#4CAF50",
              }}
            >
              {b.batch_name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* SEARCH */}
      <TextInput
        placeholder="Search students..."
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      {/* LIST */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.user_id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Avatar */}
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitial(item.name)}</Text>
            </View>

            {/* Info */}
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.batch}>{item.batch_name || "No Batch"}</Text>
            </View>

            {/* Button */}
            <TouchableOpacity
              style={styles.assignBtn}
              onPress={() => assignStudent(item.user_id)}
            >
              <Text style={styles.assignText}>Assign</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  label: {
    marginBottom: 5,
    color: "gray",
  },

  batchRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 15,
  },

  batchChip: {
    borderWidth: 1,
    borderColor: "#4CAF50",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },

  activeChip: {
    backgroundColor: "#4CAF50",
  },

  search: {
    backgroundColor: "#eaeaea",
    padding: 12,
    borderRadius: 20,
    marginBottom: 15,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 20,
    marginBottom: 10,
    elevation: 2,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#c8d6d0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  avatarText: {
    fontWeight: "bold",
    color: "#2e7d32",
  },

  name: {
    fontWeight: "bold",
  },

  batch: {
    color: "gray",
    fontSize: 12,
  },

  assignBtn: {
    backgroundColor: "#4CAF50",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },

  assignText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
