import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";

export default function Profile() {
  const router = useRouter();
  const { email } = useLocalSearchParams();

  const emailString = email as string;
  const displayName = emailString && typeof emailString === 'string'
    ? emailString.split('@')[0].charAt(0).toUpperCase() + emailString.split('@')[0].slice(1)
    : "Guest User";

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        
        <View style={styles.headerBackground}>
          <Image 
            source={{ uri: `https://ui-avatars.com/api/?name=${displayName}&backgroundColor=random` }} 
            style={styles.avatar} 
          />
        </View>

        <View style={styles.identitySection}>
          <View style={styles.nameRow}>
            <Text style={styles.userName}>{displayName}</Text>
            <View style={styles.verifiedBadge}>
              <Text style={styles.checkIcon}>✓</Text>
            </View>
          </View>
          
          <Text style={styles.userEmail}>{email || 'No email provided'}</Text>
        </View>

        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 250,
  },
  card: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 24,
    overflow: "hidden",
    paddingBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  headerBackground: {
    height: 100,
    backgroundColor: "#FFF7ED", 
    alignItems: "center",
    justifyContent: "flex-end",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: "#fff",
    marginBottom: -40, 
  },
  identitySection: {
    marginTop: 50,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  userName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1E293B",
  },
  verifiedBadge: {
    backgroundColor: "#3B82F6",
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 6,
  },
  checkIcon: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  userEmail: {
    fontSize: 15,
    color: "#94A3B8",
  },
  backButton: {
    marginTop: 30,
    alignSelf: "center",
  },
  backButtonText: {
    color: "#38BDF8",
    fontWeight: "600",
  },
});