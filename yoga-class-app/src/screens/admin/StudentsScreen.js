import { useState, useCallback } from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
} from "react-native";

import { useFocusEffect } from "@react-navigation/native";

import { Ionicons } from "@expo/vector-icons";

import API from "../../services/api";

export default function StudentsScreen({ navigation }) {
  const [students, setStudents] = useState([]);

  const [search, setSearch] = useState("");

  const [batches, setBatches] = useState([]);

  const [selectedStudent, setSelectedStudent] = useState(null);

  const [modalVisible, setModalVisible] = useState(false);

  // ====================================
  // FETCH STUDENTS
  // ====================================

  const fetchStudents = async () => {
    try {
      const res = await API.get("/students");

      setStudents(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchStudents();
    }, []),
  );

  // ====================================
  // FETCH BATCHES
  // ====================================

  const fetchBatches = async () => {
    try {
      const res = await API.get("/batches");

      setBatches(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ====================================
  // ACTIVATE / DEACTIVATE
  // ====================================

  const toggleStatus = async (id, isActive) => {
    try {
      if (isActive) {
        await API.put(`/students/${id}/deactivate`);
      } else {
        await API.put(`/students/${id}/activate`);
      }

      fetchStudents();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ====================================
  // OPEN ASSIGN MODAL
  // ====================================

  const openAssign = async (studentId) => {
    setSelectedStudent(studentId);

    await fetchBatches();

    setModalVisible(true);
  };

  // ====================================
  // ASSIGN BATCH
  // ====================================

  const assignBatch = async (batchId) => {
    try {
      await API.put("/batches/assign", {
        studentId: selectedStudent,
        batchId,
      });

      setModalVisible(false);

      fetchStudents();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ====================================
  // SEARCH FILTER
  // ====================================

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Students</Text>

          <Text style={styles.count}>{students.length} total</Text>
        </View>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate("AddStudent")}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* SEARCH */}

      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#888" />

        <TextInput
          placeholder="Search student..."
          value={search}
          onChangeText={setSearch}
          style={styles.search}
          placeholderTextColor="#999"
        />
      </View>

      {/* STUDENTS LIST */}

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.user_id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={70} color="#bbb" />

            <Text style={styles.emptyTitle}>No Students Yet</Text>

            <Text style={styles.emptySubtitle}>
              Your student records will appear here.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* TOP SECTION */}

            <View style={styles.top}>
              {/* AVATAR */}

              <View style={styles.avatar}>
                <Ionicons name="person" size={30} color="#fff" />
              </View>

              {/* INFO */}

              <View style={styles.info}>
                {/* NAME */}

                <Text style={styles.name}>{item.name}</Text>

                {/* PHONE */}

                <View style={styles.infoRow}>
                  <Ionicons name="call" size={16} color="#777" />

                  <Text style={styles.infoText}>{item.phone}</Text>
                </View>

                {/* EMAIL */}

                <View style={styles.infoRow}>
                  <Ionicons name="mail" size={16} color="#777" />

                  <Text style={styles.infoText}>{item.email}</Text>
                </View>

                {/* BATCH */}

                <View style={styles.batchRow}>
                  <Ionicons name="layers" size={17} color="#4CAF50" />

                  <Text style={styles.batchText}>
                    {item.batch_name || "No Batch Assigned"}
                  </Text>
                </View>
              </View>
            </View>

            {/* BUTTONS */}

            <View style={styles.footer}>
              {/* ASSIGN */}

              <TouchableOpacity
                style={styles.assignBtn}
                onPress={() => openAssign(item.user_id)}
              >
                <Ionicons name="layers" size={16} color="#fff" />

                <Text style={styles.btnText}>Assign</Text>
              </TouchableOpacity>

              {/* ACTIVATE / DEACTIVATE */}

              <TouchableOpacity
                style={[
                  styles.actionBtn,
                  {
                    backgroundColor: item.is_active ? "#F44336" : "#4CAF50",
                  },
                ]}
                onPress={() => toggleStatus(item.user_id, item.is_active)}
              >
                <Text style={styles.btnText}>
                  {item.is_active ? "Deactivate" : "Activate"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* ASSIGN BATCH MODAL */}

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modal}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Assign Batch</Text>

            {batches.map((b) => (
              <TouchableOpacity
                key={b.batch_id}
                style={styles.batchItem}
                onPress={() => assignBatch(b.batch_id)}
              >
                <Text style={styles.modalBatchText}>{b.name}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity onPress={() => setModalVisible(false)}>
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

  searchBox: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#fff",

    borderRadius: 20,

    paddingHorizontal: 16,

    marginBottom: 20,

    height: 56,

    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,

    elevation: 2,
  },

  search: {
    flex: 1,

    marginLeft: 10,

    fontSize: 15,

    borderWidth: 0,

    outlineStyle: "none",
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

  avatar: {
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

  batchRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 12,
  },

  batchText: {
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

  assignBtn: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#2196F3",

    paddingVertical: 12,
    paddingHorizontal: 18,

    borderRadius: 18,

    marginRight: 12,
  },

  actionBtn: {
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

  batchItem: {
    backgroundColor: "#f5f7f4",

    padding: 16,

    borderRadius: 16,

    marginBottom: 12,
  },

  modalBatchText: {
    fontWeight: "600",

    fontSize: 15,
  },

  cancel: {
    textAlign: "center",

    marginTop: 10,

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
