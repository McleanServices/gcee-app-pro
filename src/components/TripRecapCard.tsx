import { Ionicons } from "@expo/vector-icons";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/colors";

type TripRecapCardProps = {
  pickupName: string;
  dropoffName: string;
  onModify?: () => void;
};

type RecapRowProps = {
  label: "PICKUP" | "DROP-OFF";
  name: string;
  variant: "pickup" | "dropoff";
};

function RecapRow({ label, name, variant }: RecapRowProps) {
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
        <Text style={styles.name}>{name}</Text>
      </View>
    </View>
  );
}

export function TripRecapCard({
  pickupName,
  dropoffName,
  onModify,
}: TripRecapCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.locations}>
        <View style={styles.connectorLine} />
        <RecapRow label="PICKUP" name={pickupName} variant="pickup" />
        <RecapRow label="DROP-OFF" name={dropoffName} variant="dropoff" />
      </View>

      {onModify ? (
        <>
          <View style={styles.divider} />

          <Pressable
            style={styles.modifyButton}
            onPress={onModify}
            accessibilityLabel="Modify trip locations"
          >
            <Text style={styles.modifyText}>Modify</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.mint} />
          </Pressable>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  locations: {
    position: "relative",
    paddingBottom: 4,
  },
  connectorLine: {
    position: "absolute",
    left: 13,
    top: 28,
    bottom: 36,
    width: 1,
    borderLeftWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.separator,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 8,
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
  name: {
    fontSize: 20,
    color: colors.textDark,
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
  },
  divider: {
    height: 1,
    backgroundColor: colors.separator,
    marginTop: 8,
    marginBottom: 4,
  },
  modifyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 2,
    paddingVertical: 8,
  },
  modifyText: {
    color: colors.mint,
    fontSize: 15,
    fontWeight: "600",
  },
});
