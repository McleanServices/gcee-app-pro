import "expo-sqlite/localStorage/install";
import "react-native-gesture-handler";

import { Stack } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { useStorage } from "@/hooks/use-storage";
import { AuthProvider, useAuth } from "@/providers/auth-provider";
import { ONBOARDING_COMPLETE_KEY } from "@/utils/storage";

export const unstable_settings = {
  initialRouteName: "index",
};

function RootNavigator() {
  const { isLoggedIn, isLoading, roleName, user } = useAuth();
  const [hasCompletedOnboarding] = useStorage(ONBOARDING_COMPLETE_KEY, false);

  useEffect(() => {
    console.log("[auth]", {
      isLoggedIn,
      isLoading,
      roleName,
      userEmail: user?.email,
    });
  }, [isLoggedIn, isLoading, roleName, user?.email]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Protected guard={!isLoggedIn && !hasCompletedOnboarding}>
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={!isLoggedIn && hasCompletedOnboarding}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={isLoggedIn && roleName === "passenger"}>
        <Stack.Screen name="(private)" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={isLoggedIn && roleName === "driver"}>
        <Stack.Screen name="(driver)" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={isLoggedIn && roleName === "admin"}>
        <Stack.Screen name="admin-blocked" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <RootNavigator />
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
