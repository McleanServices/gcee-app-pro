import { Ionicons } from "@expo/vector-icons";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/colors";

type LocationFieldProps = {
  label: "PICKUP" | "DROP-OFF";
  value: string;
  onChangeText: (text: string) => void;
  onFocus: () => void;
  variant: "pickup" | "dropoff";
  expanded?: boolean;
  onClear?: () => void;
};

export function LocationField({
  label,
  value,
  onChangeText,
  onFocus,
  variant,
  expanded = false,
  onClear,
}: LocationFieldProps) {
  const showActions = expanded && variant === "dropoff";

  return (
    <View style={styles.row}>
      <View style={styles.iconColumn}>
        {variant === "pickup" ? (
          <View style={styles.pickupDot}>
            <View style={styles.pickupDotInner} />
          </View>
        ) : (
          <Ionicons name="location-sharp" size={22} color={colors.pinRed} />
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>{label}</Text>
        <BottomSheetTextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          onFocus={onFocus}
          placeholder={variant === "pickup" ? "Pickup location" : "Drop-off location"}
          placeholderTextColor={colors.labelGray}
        />
      </View>

      {showActions && (
        <View style={styles.actions}>
          {value.length > 0 && (
            <Pressable onPress={onClear} hitSlop={8} style={styles.clearButton}>
              <Ionicons name="close" size={18} color={colors.labelGray} />
            </Pressable>
          )}
          <View style={styles.mapPinButton}>
            <Ionicons name="navigate" size={16} color={colors.white} />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 4,
  },
  iconColumn: {
    width: 28,
    alignItems: "center",
    paddingTop: 4,
  },
  pickupDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.pickupGreen,
    alignItems: "center",
    justifyContent: "center",
  },
  pickupDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    marginLeft: 8,
  },
  label: {
    fontSize: 11,
    fontWeight: "500",
    letterSpacing: 0.8,
    color: colors.labelGray,
    marginBottom: 2,
  },
  input: {
    fontSize: 20,
    color: colors.textDark,
    padding: 0,
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingTop: 16,
  },
  clearButton: {
    padding: 4,
  },
  mapPinButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.phoneBlue,
    alignItems: "center",
    justifyContent: "center",
  },
});
