import { Ionicons } from "@expo/vector-icons";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import React, { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: "285846599734-bht187enrpcuard1rj9sfeodmcfrail5.apps.googleusercontent.com",
    webClientId: "285846599734-ueajjva1cvcrs8q0vp3o69u6i5hvkbmq.apps.googleusercontent.com"
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;
      console.log("Google Auth Success:", authentication);
    }
  }, [response]);

  // Change this to your backend host. For Android emulator use 10.0.2.2, for iOS simulator use localhost.
  const BACKEND_URL = "http://10.0.2.2:5000";

  useEffect(() => {
    if (response?.type === "success") {
      // Expo's Google response may contain the id token on `authentication.idToken` or `response.params.id_token`.
      const idToken = response.authentication?.idToken || response.params?.id_token;
      if (!idToken) {
        console.warn("No idToken returned from Google");
        return;
      }

      (async () => {
        try {
          const res = await fetch(`${BACKEND_URL}/auth/google-login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken })
          });
          const data = await res.json();
          if (res.ok && data.success) {
            console.log("Backend login success:", data);
            // TODO: store `data.token` (app JWT) securely and navigate to app
          } else {
            console.warn("Backend login failed:", data);
          }
        } catch (err) {
          console.error("Error calling backend:", err);
        }
      })();
    }
  }, [response]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ILLVOICE</Text>
      <TouchableOpacity
        style={styles.googleButton}
        disabled={!request}
        onPress={() => promptAsync()}
      >
        <Text style={styles.buttonText}><Ionicons name="logo-google" size={20} color="#fff" /> Sign in with Google</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 40, fontFamily: "Montserrat_600SemiBold" },
  googleButton: {
    backgroundColor: "#4285F4",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
