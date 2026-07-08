import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { useMemo } from "react";
import { Platform, Pressable } from "react-native";

import { colors } from "@/theme/colors";

export const unstable_settings = {
  initialRouteName: "index",
};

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

function HeaderHomeButton() {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.dismiss(1)}
      accessibilityLabel="Back to map"
      hitSlop={8}
      style={{ paddingRight: 8 }}
    >
      <Ionicons name="chevron-back" size={24} color={colors.textDark} />
    </Pressable>
  );
}

// Layout for viewing submitted trip requests — wraps all screens under (requests)/
export default function RequestsLayout() {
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
          title: "My requests",
          headerShown: true,
          headerLeft: () => <HeaderHomeButton />,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Request details",
          headerShown: true,
        }}
      />
    </Stack>
  );
}
