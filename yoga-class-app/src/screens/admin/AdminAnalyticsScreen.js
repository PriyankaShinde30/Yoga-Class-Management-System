import React, { useEffect, useState } from "react";

import { View, Text, ScrollView, StyleSheet } from "react-native";

import { PieChart, LineChart } from "react-native-gifted-charts";

import { Ionicons } from "@expo/vector-icons";

import API from "../../services/api";

export default function AnalyticsScreen() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeStudents: 0,
    totalBatches: 0,
    revenue: 0,
  });

  // ===================================
  // FETCH ANALYTICS
  // ===================================

  const fetchAnalytics = async () => {
    try {
      const studentsRes = await API.get("/students");

      const batchesRes = await API.get("/batches");

      const feesRes = await API.get("/fees");

      const totalStudents = studentsRes.data.length;

      const activeStudents = studentsRes.data.filter((s) => s.is_active).length;

      const totalBatches = batchesRes.data.length;

      const revenue = feesRes.data
        .filter((f) => f.payment_status?.toLowerCase() === "verified")
        .reduce((sum, item) => sum + Number(item.amount || 0), 0);

      setStats({
        totalStudents,
        activeStudents,
        totalBatches,
        revenue,
      });
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  // ===================================
  // PIE CHART DATA
  // ===================================

  const pieData = [
    {
      value: stats.activeStudents,

      color: "#4CAF50",
    },

    {
      value: stats.totalStudents - stats.activeStudents,

      color: "#F44336",
    },
  ];

  // ===================================
  // LINE CHART DATA
  // ===================================

  const lineData = [
    { value: 5 },
    { value: 10 },
    { value: 15 },
    { value: 20 },
    {
      value: stats.totalStudents,
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}

      <Text style={styles.title}>Analytics</Text>

      <Text style={styles.subtitle}>Yoga Business Insights</Text>

      {/* STATS GRID */}

      <View style={styles.grid}>
        {/* STUDENTS */}

        <View style={styles.card}>
          <Ionicons name="people" size={28} color="#4CAF50" />

          <Text style={styles.number}>{stats.totalStudents}</Text>

          <Text style={styles.label}>Students</Text>
        </View>

        {/* BATCHES */}

        <View style={styles.card}>
          <Ionicons name="layers" size={28} color="#2196F3" />

          <Text style={styles.number}>{stats.totalBatches}</Text>

          <Text style={styles.label}>Batches</Text>
        </View>

        {/* ACTIVE */}

        <View style={styles.card}>
          <Ionicons name="checkmark-circle" size={28} color="#FF9800" />

          <Text style={styles.number}>{stats.activeStudents}</Text>

          <Text style={styles.label}>Active</Text>
        </View>

        {/* REVENUE */}

        <View style={styles.card}>
          <Ionicons name="cash" size={28} color="#9C27B0" />

          <Text style={styles.number}>₹{stats.revenue}</Text>

          <Text style={styles.label}>Revenue</Text>
        </View>
      </View>

      {/* STUDENT GROWTH */}

      <Text style={styles.sectionTitle}>Student Growth</Text>

      <View style={styles.premiumCard}>
        <LineChart
          areaChart
          curved
          data={lineData}
          thickness={4}
          color="#4CAF50"
          hideDataPoints={false}
          dataPointsColor="#4CAF50"
          startFillColor="#4CAF50"
          endFillColor="#4CAF50"
          startOpacity={0.25}
          endOpacity={0.02}
          hideRules
          yAxisThickness={0}
          xAxisThickness={0}
          hideYAxisText
          hideAxesAndRules
          spacing={55}
          initialSpacing={20}
        />

        <View style={styles.chartBottom}>
          <Text style={styles.chartStat}>+24%</Text>

          <Text style={styles.chartDesc}>Student growth this month</Text>
        </View>
      </View>

      {/* STUDENT ACTIVITY */}

      <Text style={styles.sectionTitle}>Student Activity</Text>

      <View style={styles.premiumCard}>
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PieChart
            donut
            radius={95}
            innerRadius={65}
            data={pieData}
            centerLabelComponent={() => {
              return (
                <View
                  style={{
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 30,
                      fontWeight: "bold",
                      color: "#222",
                    }}
                  >
                    {stats.activeStudents}
                  </Text>

                  <Text
                    style={{
                      fontSize: 13,
                      color: "#777",
                    }}
                  >
                    Active
                  </Text>
                </View>
              );
            }}
          />
        </View>

        {/* LEGENDS */}

        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                {
                  backgroundColor: "#4CAF50",
                },
              ]}
            />

            <Text style={styles.legendText}>Active Students</Text>
          </View>

          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                {
                  backgroundColor: "#F44336",
                },
              ]}
            />

            <Text style={styles.legendText}>Inactive Students</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

// ===================================
// STYLES
// ===================================

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#f5f7f4",

    paddingTop: 60,

    paddingHorizontal: 18,
  },

  title: {
    fontSize: 34,

    fontWeight: "bold",

    color: "#222",
  },

  subtitle: {
    fontSize: 15,

    color: "#777",

    marginTop: 4,

    marginBottom: 24,
  },

  grid: {
    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",
  },

  card: {
    width: "48%",

    backgroundColor: "#fff",

    borderRadius: 24,

    padding: 22,

    marginBottom: 16,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 3,
  },

  number: {
    fontSize: 28,

    fontWeight: "bold",

    marginTop: 10,

    color: "#222",
  },

  label: {
    color: "#777",

    marginTop: 6,
  },

  sectionTitle: {
    fontSize: 24,

    fontWeight: "bold",

    color: "#222",

    marginBottom: 16,

    marginTop: 10,
  },

  premiumCard: {
    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 24,

    marginBottom: 24,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 3,
  },

  chartBottom: {
    marginTop: 15,
  },

  chartStat: {
    fontSize: 28,

    fontWeight: "bold",

    color: "#4CAF50",
  },

  chartDesc: {
    color: "#777",

    marginTop: 4,
  },

  legendContainer: {
    marginTop: 30,
  },

  legendItem: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 12,
  },

  legendDot: {
    width: 14,

    height: 14,

    borderRadius: 7,

    marginRight: 10,
  },

  legendText: {
    color: "#444",

    fontSize: 15,
  },
});
