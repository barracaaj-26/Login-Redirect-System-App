import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Dimensions } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

const { width } = Dimensions.get("window");

export default function Dashboard() {
  const router = useRouter();
  const { email } = useLocalSearchParams();

  // Handle TypeScript string/array ambiguity safely
  const userEmail = Array.isArray(email) ? email[0] : email;
  const displayName = userEmail 
    ? userEmail.split('@')[0].charAt(0).toUpperCase() + userEmail.split('@')[0].slice(1) 
    : "Guest";

  return (
    <SafeAreaView style={styles.screen}>
      {/* MAIN CONTAINER: This acts as the outer shell */}
      <View style={styles.mainContainer}>
        
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Main Dashboard</Text>
          <View style={styles.divider} />
        </View>

        {/* INFO CARD: The "Inner Container" holding user data */}
        <View style={styles.infoCard}>
          <View style={styles.userCircle}>
             <Text style={styles.avatarInitial}>{displayName.charAt(0)}</Text>
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{displayName}</Text>
            <Text style={styles.userEmailText}>{userEmail || 'No email found'}</Text>
          </View>
        </View>

        {/* NAVIGATION CONTAINER */}
        <View style={styles.navContainer}>
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => router.push({ pathname: "/profile", params: { email: userEmail } })}
          >
            <Text style={styles.navButtonText}>View Full Profile</Text>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.navButton, styles.logoutButton]}
            onPress={() => router.replace("/login")}
          >
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 250,
  },
  mainContainer: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center",
  },
  divider: {
    height: 2,
    backgroundColor: "#F1F5F9",
    marginTop: 15,
    borderRadius: 1,
  },
  infoCard: {
    flexDirection: "row",
    backgroundColor: "#F8FAFC",
    padding: 16,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0", 
  },
  userCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#38BDF8",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarInitial: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 20,
  },
  userDetails: {
    marginLeft: 15,
  },
  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E293B",
  },
  userEmailText: {
    fontSize: 13,
    color: "#64748B",
  },
  navContainer: {
    gap: 12, // Space between buttons
  },
  navButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    padding: 18,
    borderRadius: 15,
  },
  navButtonText: {
    fontWeight: "600",
    color: "#0F172A",
  },
  arrow: {
    fontSize: 18,
    color: "#64748B",
  },
  logoutButton: {
    backgroundColor: "#FEF2F2",
    marginTop: 10,
  },
  logoutText: {
    color: "#EF4444",
    fontWeight: "700",
    textAlign: "center",
    width: "100%",
  },
});