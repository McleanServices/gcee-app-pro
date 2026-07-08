import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Linking, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const handleCallSupport = () => {
  const phoneNumber = '0690000000'; // no spaces
  Linking.openURL(`tel:${phoneNumber}`);
};


import { colors } from "@/theme/colors";

export function TripHeader() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { top: insets.top + 8 }]}>
      

      {/* <Pressable style={styles.button} accessibilityLabel="Call support">
        <Ionicons name="call-outline" size={22} color={colors.phoneBlue} />
      </Pressable> */}

<Pressable style={styles.button} accessibilityLabel="Call support" onPress={handleCallSupport}>
  <Ionicons name="call-outline" size={22} color={colors.phoneBlue} />
</Pressable>

      <Pressable
        style={styles.button}
        accessibilityLabel="Open profile menu"
        onPress={() => router.navigate("/(private)/(profile)")}
      >
        <Ionicons name="menu-outline" size={22} color={colors.textDark} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    zIndex: 10,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
});
