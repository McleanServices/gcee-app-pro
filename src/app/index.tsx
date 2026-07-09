import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "@/providers/auth-provider";
import { colors } from "@/theme/colors";

type AuthMode = "signup" | "signin";

export default function LoginScreen() {
  const { signInWithEmail } = useAuth();
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isSignUp = authMode === "signup";

  async function handleEmailSignIn() {
    if (isSignUp) {
      return;
    }

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setErrorMessage("Please enter your email and password.");
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const result = await signInWithEmail(trimmedEmail, password);

      if (!result.success) {
        setErrorMessage(result.error ?? "Sign in failed. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Image
            source={require("@/assets/images/logogcee.png")}
            style={styles.logo}
            contentFit="contain"
          />

          <View style={styles.card}>
            <View style={styles.tabs}>
              <Pressable
                style={styles.tab}
                onPress={() => {
                  setAuthMode("signup");
                  setErrorMessage(null);
                }}
              >
                <Text style={[styles.tabText, isSignUp && styles.tabTextActive]}>
                  Sign Up
                </Text>
                {isSignUp && <View style={styles.tabIndicator} />}
              </Pressable>

              <Pressable
                style={styles.tab}
                onPress={() => {
                  setAuthMode("signin");
                  setErrorMessage(null);
                }}
              >
                <Text
                  style={[styles.tabText, !isSignUp && styles.tabTextActive]}
                >
                  Sign In
                </Text>
                {!isSignUp && <View style={styles.tabIndicator} />}
              </Pressable>
            </View>

            <TextInput
              style={styles.input}
              placeholder="name@example.com"
              placeholderTextColor={colors.labelGray}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />

            {isSignUp ? (
              <View style={styles.phoneRow}>
                <Pressable style={styles.countryCode}>
                  <Text style={styles.flag}>🇻🇳</Text>
                  <Ionicons
                    name="chevron-down"
                    size={14}
                    color={colors.labelGray}
                  />
                </Pressable>
                <View style={styles.phoneInputWrapper}>
                  <Text style={styles.phonePrefix}>+84</Text>
                  <TextInput
                    style={styles.phoneInput}
                    placeholder="Mobile Number"
                    placeholderTextColor={colors.labelGray}
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={setPhone}
                  />
                </View>
              </View>
            ) : (
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor={colors.labelGray}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                value={password}
                onChangeText={setPassword}
              />
            )}

            {errorMessage ? (
              <Text style={styles.errorText}>{errorMessage}</Text>
            ) : null}

            <TouchableOpacity
              style={[
                styles.primaryButton,
                isSubmitting && styles.primaryButtonDisabled,
              ]}
              onPress={handleEmailSignIn}
              disabled={isSubmitting}
              activeOpacity={0.85}
            >
              {isSubmitting && !isSignUp ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.primaryButtonText}>
                  {isSignUp ? "Sign Up" : "Sign In"}
                </Text>
              )}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.googleButton}
            activeOpacity={0.85}
            disabled
          >
            <Ionicons name="logo-google" size={20} color={colors.white} />
            <Text style={styles.googleButtonText}>Connect with Google</Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            By clicking start, you agree to our{" "}
            <Text style={styles.footerLink}>Terms and Conditions</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.screenBackground,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
    alignItems: "center",
  },
  logo: {
    width: 220,
    height: 140,
    marginBottom: 28,
  },
  card: {
    width: "100%",
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  tabs: {
    flexDirection: "row",
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingBottom: 10,
  },
  tabText: {
    fontSize: 16,
    color: colors.labelGray,
    fontWeight: "500",
    marginBottom: 8,
  },
  tabTextActive: {
    color: colors.textDark,
    fontWeight: "700",
  },
  tabIndicator: {
    width: 72,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.mint,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: colors.separator,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === "ios" ? 14 : 12,
    fontSize: 15,
    color: colors.textDark,
    marginBottom: 14,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },
  countryCode: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: colors.separator,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: Platform.OS === "ios" ? 14 : 12,
    minWidth: 72,
    justifyContent: "center",
  },
  flag: {
    fontSize: 18,
  },
  phoneInputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.separator,
    borderRadius: 8,
    paddingLeft: 14,
    paddingRight: 4,
  },
  phonePrefix: {
    fontSize: 15,
    color: colors.textDark,
    marginRight: 8,
  },
  phoneInput: {
    flex: 1,
    paddingVertical: Platform.OS === "ios" ? 14 : 12,
    fontSize: 15,
    color: colors.textDark,
  },
  errorText: {
    color: colors.pinRed,
    fontSize: 14,
    marginBottom: 10,
    textAlign: "center",
  },
  primaryButton: {
    width: "100%",
    backgroundColor: "#F5CC8B",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 6,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  googleButton: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#4285F4",
    borderRadius: 8,
    paddingVertical: 14,
    marginTop: 20,
    opacity: 0.6,
  },
  googleButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    marginTop: 24,
    fontSize: 13,
    color: colors.labelGray,
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 12,
  },
  footerLink: {
    color: colors.textDark,
    fontWeight: "600",
  },
});
