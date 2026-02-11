import { Ionicons } from "@expo/vector-icons";
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../assets/constants/colors";

// Example data
const userReports = [
  { id: "1", title: "Broken Streetlight", status: "Pending", severity: "moderate" },
  { id: "2", title: "Garbage Pile", status: "Resolved", severity: "low" },
  { id: "3", title: "Flooding on Main St.", status: "High", severity: "high" },
];

export default function Home() {
  // Calculate summary
  const totalReports = userReports.length;
  const pending = userReports.filter((r) => r.status === "Pending").length;
  const resolved = userReports.filter((r) => r.status === "Resolved").length;
  const urgent = userReports.filter((r) => r.severity === "high").length;

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Welcome Header */}
        <View style={styles.header}>
          <Text style={styles.welcome}>Welcome to ILLVOICE</Text>
          <Text style={styles.subText}>Hi Gian!</Text>
        </View>

        {/* Trend Summary */}
        <View style={styles.trends}>
          <View style={[styles.trendCard, { backgroundColor: Colors.primary }]}>
            <Text style={styles.trendNumber}>{totalReports}</Text>
            <Text style={styles.trendLabel}>Total Reports</Text>
          </View>
          <View style={[styles.trendCard, { backgroundColor: Colors.moderate }]}>
            <Text style={styles.trendNumber}>{pending}</Text>
            <Text style={styles.trendLabel}>Pending</Text>
          </View>
          <View style={[styles.trendCard, { backgroundColor: Colors.low }]}>
            <Text style={styles.trendNumber}>{resolved}</Text>
            <Text style={styles.trendLabel}>Resolved</Text>
          </View>
          <View style={[styles.trendCard, { backgroundColor: Colors.high }]}>
            <Text style={styles.trendNumber}>{urgent}</Text>
            <Text style={styles.trendLabel}>Urgent</Text>
          </View>
        </View>

        {/* Recent Reports */}
        <Text style={styles.sectionTitle}>My Reports</Text>
        <FlatList
          data={userReports}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.reportCard}>
              <Text style={styles.reportTitle}>{item.title}</Text>
              <View
                style={[
                  styles.severityBadge,
                  item.severity === "low"
                    ? { backgroundColor: Colors.low }
                    : item.severity === "moderate"
                    ? { backgroundColor: Colors.moderate }
                    : { backgroundColor: Colors.high },
                ]}
              >
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </View>
          )}
        />
      </ScrollView>

      {/* Floating Submit Report Button */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20 },
  welcome: { fontSize: 54, fontWeight: "bold", color: Colors.text },
  subText: { fontSize: 36, color: Colors.textMuted, marginTop: 4 },

  trends: { flexDirection: "row", justifyContent: "space-around", paddingHorizontal: 10, marginBottom: 15 },
  trendCard: { width: "22%", borderRadius: 10, padding: 10, alignItems: "center" },
  trendNumber: { fontSize: 18, fontWeight: "bold", color: "#fff" },
  trendLabel: { fontSize: 12, color: "#fff", textAlign: "center" },

  sectionTitle: { fontSize: 18, fontWeight: "bold", paddingHorizontal: 20, marginBottom: 10 },
  reportCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 10,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  reportTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 8, color: Colors.text},
  severityBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, width: "30%", alignSelf: "flex-end"},
  badgeText: { color: "#fff", fontWeight: "bold" },

  fab: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: Colors.secondary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
});
