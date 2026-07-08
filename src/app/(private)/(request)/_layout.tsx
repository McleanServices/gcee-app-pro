import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { useMemo } from "react";
import { Platform, Pressable } from "react-native";

import { colors } from "@/theme/colors";

function HeaderBackButton() {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.back()}
      accessibilityLabel="Go back"
      hitSlop={8}
      style={{ paddingRight: 8 }}
    >
      <Ionicons name="chevron-back" size={24} color={colors.textDark} />
    </Pressable>
  );
}

// Layout for the request/booking flow — wraps all screens under (request)/
export default function RequestLayout() {
  const screenOptions = useMemo(
    () => ({
      headerStyle: { backgroundColor: colors.screenBackground },
      headerTintColor: colors.textDark,
      headerTitleStyle: {
        fontWeight: "600" as const,
        fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
      },
      headerShadowVisible: false,
      headerLeft: () => <HeaderBackButton />,
    }),
    [],
  );

  return (
    <Stack screenOptions={screenOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "Request a ride",
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="confirm"
        options={{
          title: "Review request",
          headerShown: true,
        }}
      />
    </Stack>
  );
}
