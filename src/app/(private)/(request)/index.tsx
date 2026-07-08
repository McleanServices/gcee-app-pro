import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TripRecapCard } from "@/components/TripRecapCard";
import { TripScheduleSection } from "@/components/TripScheduleSection";
import type { TripType } from "@/types/trip";
import { colors } from "@/theme/colors";

function getDefaultReturnDate(pickupDate: Date): Date {
  const returnDate = new Date(pickupDate);
  returnDate.setDate(returnDate.getDate() + 1);
  return returnDate;
}

export default function RequestScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { pickupName = "", dropoffName = "" } = useLocalSearchParams<{
    pickupName: string;
    dropoffName: string;
  }>();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tripType, setTripType] = useState<TripType>("one-way");
  const [pickupDate, setPickupDate] = useState(() => new Date());
  const [returnDate, setReturnDate] = useState(() =>
    getDefaultReturnDate(new Date()),
  );

  const canContinue = name.trim().length > 0 && phone.trim().length > 0;

  const handleNext = () => {
    router.push({
      pathname: "/(private)/(request)/confirm",
      params: {
        pickupName,
        dropoffName,
        passengerName: name.trim(),
        passengerPhone: phone.trim(),
        tripType,
        pickupDateTime: pickupDate.toISOString(),
        returnDateTime:
          tripType === "round-trip" ? returnDate.toISOString() : "",
      },
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic"
      >
        <View style={styles.recapSection}>
          <TripRecapCard
            pickupName={pickupName}
            dropoffName={dropoffName}
            onModify={() => router.back()}
          />
        </View>

        <TripScheduleSection
          tripType={tripType}
          onTripTypeChange={setTripType}
          pickupDate={pickupDate}
          onPickupDateChange={setPickupDate}
          returnDate={returnDate}
          onReturnDateChange={setReturnDate}
        />

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Personal information</Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Tyrece"
              placeholderTextColor={colors.labelGray}
              autoCapitalize="words"
              autoCorrect={false}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Phone number</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="+590 00 00 00"
              placeholderTextColor={colors.labelGray}
              keyboardType="phone-pad"
              autoCorrect={false}
            />
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable
          style={[
            styles.nextButton,
            { backgroundColor: canContinue ? colors.mint : colors.mintDisabled },
          ]}
          disabled={!canContinue}
          onPress={handleNext}
          accessibilityLabel="Next"
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  recapSection: {
    backgroundColor: colors.screenBackground,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  formSection: {
    flex: 1,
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
  fieldGroup: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 15,
    color: colors.textDark,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.separator,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.textDark,
    backgroundColor: colors.white,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: colors.white,
  },
  nextButton: {
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: "center",
  },
  nextButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
