import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    router.replace("/dashboard");
  };

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        
        <Text style={styles.title}>Welcome back !</Text>
        <Text style={styles.subtitle}>
          Enter to get unlimited access to data & information.
        </Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Enter your mail address"
          placeholderTextColor="gray"
          style={styles.input}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter password"
          placeholderTextColor="gray"
          secureTextEntry
          style={styles.input}
          onChangeText={setPassword}
        />

        <View style={styles.row}>
          <TouchableOpacity onPress={() => setRemember(!remember)}>
            <Text>{remember ? "☑ Remember me" : "☐ Remember me"}</Text>
          </TouchableOpacity>

          <Text style={styles.forgot}>Forgot your password?</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            if (email && password) {
              router.replace({
                pathname: "/dashboard",
                params: { email },
              });
            }
          }}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    margin: 300,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5, 
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtitle: {
    color: "#777",
    marginBottom: 20,
  },
  label: {
    marginBottom: 5,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    color: "#000",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  forgot: {
    color: "#38a6ff",
  },
  button: {
    backgroundColor: "#38a6ff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});