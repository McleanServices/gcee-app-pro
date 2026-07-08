import { forwardRef } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { FeatherIcon } from "@/components/FeatherIcon";
import { colors } from "@/theme/colors";

type LocationFieldBaseProps = {
  label: "PICKUP" | "DROP-OFF";
  value: string;
  variant: "pickup" | "dropoff";
};

type LocationFieldSummaryProps = LocationFieldBaseProps & {
  mode?: "summary";
  onPress: () => void;
};

type LocationFieldInputProps = LocationFieldBaseProps & {
  mode: "input";
  onChangeText: (text: string) => void;
  onClear?: () => void;
  autoFocus?: boolean;
  onFocus?: () => void;
};

type LocationFieldProps = LocationFieldSummaryProps | LocationFieldInputProps;

const placeholderFor = (variant: "pickup" | "dropoff") =>
  variant === "pickup" ? "Pickup location" : "Drop-off location";

export const LocationField = forwardRef<TextInput, LocationFieldProps>(
  function LocationField(props, ref) {
    const { label, value, variant } = props;
    const isInput = props.mode === "input";
    const showClear = isInput && value.length > 0;

    const content = (
      <>
        <View style={styles.iconColumn}>
          {variant === "pickup" ? (
            <View style={styles.pickupDot}>
              <View style={styles.pickupDotInner} />
            </View>
          ) : (
            <FeatherIcon name="map-pin" size={22} color={colors.pinRed} />
          )}
        </View>

        <View style={styles.content}>
          <Text style={styles.label}>{label}</Text>
          {isInput ? (
            <TextInput
              ref={ref}
              style={styles.input}
              value={value}
              onChangeText={props.onChangeText}
              placeholder={placeholderFor(variant)}
              placeholderTextColor={colors.labelGray}
              autoFocus={props.autoFocus}
              autoCorrect={false}
              onFocus={props.onFocus}
            />
          ) : (
            <Text
              style={[styles.input, !value && styles.placeholder]}
              numberOfLines={1}
            >
              {value || placeholderFor(variant)}
            </Text>
          )}
        </View>

        {showClear && (
          <View style={styles.actions}>
            <Pressable
              onPress={props.onClear}
              hitSlop={8}
              style={styles.clearButton}
            >
              <FeatherIcon name="x" size={18} color={colors.labelGray} />
            </Pressable>
          </View>
        )}
      </>
    );

    if (isInput) {
      return <View style={styles.row}>{content}</View>;
    }

    return (
      <Pressable style={styles.row} onPress={props.onPress}>
        {content}
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 4,
    borderRadius: 8,
    marginHorizontal: -8,
    paddingHorizontal: 8,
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
  placeholder: {
    color: colors.labelGray,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 16,
  },
  clearButton: {
    padding: 4,
  },
});
