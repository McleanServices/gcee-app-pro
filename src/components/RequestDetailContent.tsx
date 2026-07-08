import { Ionicons } from "@expo/vector-icons";
import { Platform, StyleSheet, Text, View } from "react-native";

import { RequestStatusBadge } from "@/components/RequestStatusBadge";
import { TripRecapCard } from "@/components/TripRecapCard";
import type { RequestStatus, TripType } from "@/types/trip";
import { formatDateTime, formatTripType } from "@/utils/formatDateTime";
import { getRequestStatusMessage } from "@/utils/request-status";
import { colors } from "@/theme/colors";

const BUSINESS_NAME = "GCEE Taxi Transport";

type DetailRowProps = {
  label: string;
  value: string;
};

function DetailRow({ label, value }: DetailRowProps) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

export type RequestDetailContentProps = {
  pickupName: string;
  dropoffName: string;
  passengerName: string;
  passengerPhone: string;
  tripType: TripType;
  pickupDateTime: string;
  returnDateTime: string;
  status?: RequestStatus;
  showDisclaimer?: boolean;
  submittedAt?: string;
};

export function RequestDetailContent({
  pickupName,
  dropoffName,
  passengerName,
  passengerPhone,
  tripType,
  pickupDateTime,
  returnDateTime,
  status,
  showDisclaimer = false,
  submittedAt,
}: RequestDetailContentProps) {
  const pickupLabel = pickupDateTime
    ? formatDateTime(new Date(pickupDateTime))
    : "Not set";
  const returnLabel = returnDateTime
    ? formatDateTime(new Date(returnDateTime))
    : "Not set";
  const submittedLabel = submittedAt
    ? formatDateTime(new Date(submittedAt))
    : null;

  return (
    <>
      <View style={styles.topSection}>
        <View style={styles.businessCard}>
          <View style={styles.businessIcon}>
            <Ionicons name="car" size={22} color={colors.mint} />
          </View>
          <View style={styles.businessInfo}>
            <Text style={styles.businessName}>{BUSINESS_NAME}</Text>
            <Text style={styles.businessSubtitle}>
              Licensed taxi service · Saint Martin
            </Text>
          </View>
        </View>

        {status ? (
          <View style={styles.statusRow}>
            <RequestStatusBadge status={status} />
            {submittedLabel ? (
              <Text style={styles.submittedAt}>Submitted {submittedLabel}</Text>
            ) : null}
          </View>
        ) : null}

        <TripRecapCard pickupName={pickupName} dropoffName={dropoffName} />
      </View>

      <View style={styles.detailsSection}>
        <Text style={styles.sectionTitle}>Passenger</Text>
        <View style={styles.detailsCard}>
          <DetailRow label="Name" value={passengerName} />
          <View style={styles.detailDivider} />
          <DetailRow label="Phone" value={passengerPhone} />
        </View>

        <Text style={styles.sectionTitle}>Ride details</Text>
        <View style={styles.detailsCard}>
          <DetailRow label="Trip type" value={formatTripType(tripType)} />
          <View style={styles.detailDivider} />
          <DetailRow label="Service" value="Standard taxi" />
          <View style={styles.detailDivider} />
          <DetailRow label="Payment" value="Pay driver on arrival" />
          <View style={styles.detailDivider} />
          <DetailRow label="Pickup" value={pickupLabel} />
          {tripType === "round-trip" ? (
            <>
              <View style={styles.detailDivider} />
              <DetailRow label="Return" value={returnLabel} />
            </>
          ) : null}
        </View>

        {status ? (
          <Text style={styles.statusMessage}>
            {getRequestStatusMessage(status)}
          </Text>
        ) : null}

        {showDisclaimer ? (
          <Text style={styles.disclaimer}>
            By sending this request, you agree to be contacted by {BUSINESS_NAME}{" "}
            to confirm your ride.
          </Text>
        ) : null}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  topSection: {
    backgroundColor: colors.screenBackground,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 16,
  },
  businessCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  businessIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(74, 222, 173, 0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  businessInfo: {
    flex: 1,
    marginLeft: 12,
  },
  businessName: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.textDark,
  },
  businessSubtitle: {
    fontSize: 13,
    color: colors.labelGray,
    marginTop: 2,
  },
  statusRow: {
    gap: 8,
  },
  submittedAt: {
    fontSize: 13,
    color: colors.labelGray,
  },
  detailsSection: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    color: colors.textDark,
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
    marginBottom: 12,
    marginTop: 8,
  },
  detailsCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.separator,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  detailRow: {
    paddingVertical: 14,
  },
  detailLabel: {
    fontSize: 13,
    color: colors.labelGray,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    color: colors.textDark,
    fontWeight: "500",
  },
  detailDivider: {
    height: 1,
    backgroundColor: colors.separator,
  },
  statusMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textDark,
    marginTop: 16,
  },
  disclaimer: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.labelGray,
    marginTop: 16,
  },
});
