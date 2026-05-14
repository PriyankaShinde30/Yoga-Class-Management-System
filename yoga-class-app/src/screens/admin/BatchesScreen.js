import { useState, useCallback } from "react";

import { useFocusEffect } from "@react-navigation/native";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import API from "../../services/api";

export default function BatchesScreen({ navigation }) {
  const [batches, setBatches] = useState([]);

  const [editModal, setEditModal] = useState(false);

  const [selectedBatch, setSelectedBatch] = useState(null);

  const [batchName, setBatchName] = useState("");

  const [startTime, setStartTime] = useState("");

  const [endTime, setEndTime] = useState("");

  // ====================================
  // FETCH BATCHES
  // ====================================

  const fetchBatches = async () => {
    try {
      const res = await API.get("/batches");

      setBatches(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ====================================
  // DELETE BATCH
  // ====================================

  const deleteBatch = async (id) => {
    try {
      await API.delete(`/batches/${id}`);

      fetchBatches();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ====================================
  // OPEN EDIT MODAL
  // ====================================

  const openEditModal = (batch) => {
    setSelectedBatch(batch);

    setBatchName(batch.name);

    setStartTime(batch.start_time);

    setEndTime(batch.end_time);

    setEditModal(true);
  };

  // ====================================
  // UPDATE BATCH
  // ====================================

  const updateBatch = async () => {
    try {
      await API.put(`/batches/${selectedBatch.batch_id}`, {
        name: batchName,
        start_time: startTime,
        end_time: endTime,
      });

      setEditModal(false);

      fetchBatches();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchBatches();
    }, []),
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Batches</Text>

          <Text style={styles.count}>{batches.length} total batches</Text>
        </View>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate("AddBatch")}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* BATCHES LIST */}

      <FlatList
        data={batches}
        keyExtractor={(item) => item.batch_id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="layers-outline" size={70} color="#bbb" />

            <Text style={styles.emptyTitle}>No Batches Yet</Text>

            <Text style={styles.emptySubtitle}>
              Create your first yoga batch to get started.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* TOP */}

            <View style={styles.top}>
              {/* ICON */}

              <View style={styles.iconBox}>
                <Ionicons name="leaf" size={28} color="#fff" />
              </View>

              {/* INFO */}

              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>

                {/* TIMING */}

                <View style={styles.infoRow}>
                  <Ionicons name="time" size={16} color="#777" />

                  <Text style={styles.infoText}>
                    {item.start_time} - {item.end_time}
                  </Text>
                </View>

                {/* DAYS */}

                <View style={styles.infoRow}>
                  <Ionicons name="calendar" size={16} color="#777" />

                  <Text style={styles.infoText}>{item.days || "Daily"}</Text>
                </View>

                {/* STUDENT COUNT */}

                <View style={styles.studentRow}>
                  <Ionicons name="people" size={17} color="#4CAF50" />

                  <Text style={styles.studentText}>
                    {item.student_count || 0} Students
                  </Text>
                </View>
              </View>
            </View>

            {/* ACTION BUTTONS */}

            <View style={styles.footer}>
              {/* EDIT */}

              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => openEditModal(item)}
              >
                <Ionicons name="create" size={16} color="#fff" />

                <Text style={styles.btnText}>Edit</Text>
              </TouchableOpacity>

              {/* DELETE */}

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteBatch(item.batch_id)}
              >
                <Ionicons name="trash" size={16} color="#fff" />

                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* EDIT MODAL */}

      <Modal visible={editModal} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Edit Batch</Text>

            <TextInput
              value={batchName}
              onChangeText={setBatchName}
              placeholder="Batch Name"
              style={styles.input}
            />

            <TextInput
              value={startTime}
              onChangeText={setStartTime}
              placeholder="Start Time"
              style={styles.input}
            />

            <TextInput
              value={endTime}
              onChangeText={setEndTime}
              placeholder="End Time"
              style={styles.input}
            />

            {/* SAVE */}

            <TouchableOpacity style={styles.saveBtn} onPress={updateBatch}>
              <Text style={styles.saveText}>Save Changes</Text>
            </TouchableOpacity>

            {/* CANCEL */}

            <TouchableOpacity onPress={() => setEditModal(false)}>
              <Text style={styles.cancel}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ====================================
// STYLES
// ====================================

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#f5f7f4",

    paddingTop: 60,
    paddingHorizontal: 18,
  },

  header: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: 22,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",

    color: "#222",
  },

  count: {
    marginTop: 4,

    color: "#777",

    fontSize: 15,
  },

  addBtn: {
    width: 56,
    height: 56,

    borderRadius: 28,

    backgroundColor: "#4CAF50",

    justifyContent: "center",
    alignItems: "center",

    elevation: 5,
  },

  card: {
    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 20,

    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,

    elevation: 3,
  },

  top: {
    flexDirection: "row",
  },

  iconBox: {
    width: 68,
    height: 68,

    borderRadius: 34,

    backgroundColor: "#4CAF50",

    justifyContent: "center",
    alignItems: "center",
  },

  info: {
    marginLeft: 16,

    flex: 1,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",

    color: "#222",

    marginBottom: 8,
  },

  infoRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 6,
  },

  infoText: {
    marginLeft: 10,

    color: "#666",

    fontSize: 14,
  },

  studentRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 12,
  },

  studentText: {
    marginLeft: 10,

    color: "#4CAF50",

    fontWeight: "bold",

    fontSize: 15,
  },

  footer: {
    flexDirection: "row",

    justifyContent: "flex-end",

    marginTop: 24,
  },

  editBtn: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#2196F3",

    paddingVertical: 12,
    paddingHorizontal: 18,

    borderRadius: 18,

    marginRight: 12,
  },

  deleteBtn: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#F44336",

    paddingVertical: 12,
    paddingHorizontal: 18,

    borderRadius: 18,
  },

  btnText: {
    color: "#fff",

    fontWeight: "bold",

    marginLeft: 6,
  },

  modal: {
    flex: 1,

    backgroundColor: "rgba(0,0,0,0.45)",

    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "82%",

    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 24,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",

    marginBottom: 18,
  },

  input: {
    backgroundColor: "#f5f7f4",

    borderRadius: 16,

    padding: 16,

    marginBottom: 14,
  },

  saveBtn: {
    backgroundColor: "#4CAF50",

    padding: 16,

    borderRadius: 18,

    alignItems: "center",

    marginTop: 10,
  },

  saveText: {
    color: "#fff",

    fontWeight: "bold",

    fontSize: 16,
  },

  cancel: {
    textAlign: "center",

    marginTop: 16,

    color: "#F44336",

    fontWeight: "bold",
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
});
