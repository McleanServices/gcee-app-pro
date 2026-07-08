import { Stack } from "expo-router";

export default function PrivateLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(profile)" />
      <Stack.Screen name="(request)" />
      <Stack.Screen name="(requests)" />
    </Stack>
  );
}
