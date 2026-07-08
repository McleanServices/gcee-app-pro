import DateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useCallback, useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import type { TripType } from "@/types/trip";
import { formatDateTime } from "@/utils/formatDateTime";
import { colors } from "@/theme/colors";

type ActivePicker = "pickup" | "return" | null;

type TripScheduleSectionProps = {
  tripType: TripType;
  onTripTypeChange: (tripType: TripType) => void;
  pickupDate: Date;
  onPickupDateChange: (date: Date) => void;
  returnDate: Date;
  onReturnDateChange: (date: Date) => void;
};

type DateTimeFieldProps = {
  label: string;
  value: Date;
  minimumDate?: Date;
  isActive: boolean;
  onPress: () => void;
  onChange: (date: Date) => void;
  onDismiss: () => void;
};

function DateTimeField({
  label,
  value,
  minimumDate,
  isActive,
  onPress,
  onChange,
  onDismiss,
}: DateTimeFieldProps) {
  const handleChange = useCallback(
    (event: DateTimePickerEvent, selectedDate?: Date) => {
      if (Platform.OS === "android") {
        onDismiss();
      }

      if (event.type === "dismissed" || !selectedDate) {
        return;
      }

      onChange(selectedDate);
    },
    [onChange, onDismiss],
  );

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Pressable
        style={styles.dateTimeRow}
        onPress={onPress}
        accessibilityLabel={`Select ${label.toLowerCase()} date and time`}
      >
        <Text style={styles.dateTimeText}>{formatDateTime(value)}</Text>
      </Pressable>

      {isActive ? (
        <DateTimePicker
          value={value}
          mode="datetime"
          display={Platform.OS === "ios" ? "inline" : "default"}
          minimumDate={minimumDate}
          onChange={handleChange}
        />
      ) : null}
    </View>
  );
}

export function TripScheduleSection({
  tripType,
  onTripTypeChange,
  pickupDate,
  onPickupDateChange,
  returnDate,
  onReturnDateChange,
}: TripScheduleSectionProps) {
  const [activePicker, setActivePicker] = useState<ActivePicker>(null);

  const handleTripTypeChange = useCallback(
    (nextTripType: TripType) => {
      onTripTypeChange(nextTripType);

      if (nextTripType === "round-trip" && returnDate < pickupDate) {
        const adjustedReturn = new Date(pickupDate);
        adjustedReturn.setDate(adjustedReturn.getDate() + 1);
        onReturnDateChange(adjustedReturn);
      }
    },
    [onReturnDateChange, onTripTypeChange, pickupDate, returnDate],
  );

  const handlePickupDateChange = useCallback(
    (date: Date) => {
      onPickupDateChange(date);

      if (tripType === "round-trip" && returnDate < date) {
        const adjustedReturn = new Date(date);
        adjustedReturn.setDate(adjustedReturn.getDate() + 1);
        onReturnDateChange(adjustedReturn);
      }
    },
    [onPickupDateChange, onReturnDateChange, returnDate, tripType],
  );

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Trip options</Text>

      <View style={styles.tripTypeToggle}>
        <Pressable
          style={[
            styles.tripTypeButton,
            tripType === "one-way" && styles.tripTypeButtonActive,
          ]}
          onPress={() => handleTripTypeChange("one-way")}
          accessibilityLabel="One-way trip"
        >
          <Text
            style={[
              styles.tripTypeButtonText,
              tripType === "one-way" && styles.tripTypeButtonTextActive,
            ]}
          >
            One-way
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.tripTypeButton,
            tripType === "round-trip" && styles.tripTypeButtonActive,
          ]}
          onPress={() => handleTripTypeChange("round-trip")}
          accessibilityLabel="Round trip"
        >
          <Text
            style={[
              styles.tripTypeButtonText,
              tripType === "round-trip" && styles.tripTypeButtonTextActive,
            ]}
          >
            Round trip
          </Text>
        </Pressable>
      </View>

      <DateTimeField
        label="Pickup"
        value={pickupDate}
        minimumDate={new Date()}
        isActive={activePicker === "pickup"}
        onPress={() =>
          setActivePicker((current) => (current === "pickup" ? null : "pickup"))
        }
        onChange={handlePickupDateChange}
        onDismiss={() => setActivePicker(null)}
      />

      {tripType === "round-trip" ? (
        <DateTimeField
          label="Return"
          value={returnDate}
          minimumDate={pickupDate}
          isActive={activePicker === "return"}
          onPress={() =>
            setActivePicker((current) =>
              current === "return" ? null : "return",
            )
          }
          onChange={onReturnDateChange}
          onDismiss={() => setActivePicker(null)}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    color: colors.textDark,
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
    marginBottom: 20,
  },
  tripTypeToggle: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  tripTypeButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.separator,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    backgroundColor: colors.white,
  },
  tripTypeButtonActive: {
    borderColor: colors.mint,
    backgroundColor: "rgba(74, 222, 173, 0.12)",
  },
  tripTypeButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.textDark,
  },
  tripTypeButtonTextActive: {
    color: colors.mint,
  },
  fieldGroup: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 15,
    color: colors.textDark,
    marginBottom: 8,
  },
  dateTimeRow: {
    borderWidth: 1,
    borderColor: colors.separator,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: colors.white,
  },
  dateTimeText: {
    fontSize: 16,
    color: colors.textDark,
  },
});
