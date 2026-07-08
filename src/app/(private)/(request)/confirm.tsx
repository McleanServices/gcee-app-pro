import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FeatherIcon } from "@/components/FeatherIcon";
import { RequestDetailContent } from "@/components/RequestDetailContent";
import { tripRequestsStorage } from "@/services/trip-requests";
import { colors } from "@/theme/colors";
import type { TripType } from "@/types/trip";

const HOLD_DURATION_MS = 2000;

type HoldToSendButtonProps = {
  onConfirm: () => void;
  disabled?: boolean;
};

function HoldToSendButton({
  onConfirm,
  disabled = false,
}: HoldToSendButtonProps) {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const holdStartRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);
  const lastTickSecondRef = useRef<number | null>(null);

  const stopHold = useCallback((resetProgress: boolean) => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    holdStartRef.current = null;
    lastTickSecondRef.current = null;
    setIsHolding(false);
    if (resetProgress) {
      setProgress(0);
    }
  }, []);

  const tick = useCallback(() => {
    if (holdStartRef.current === null) {
      return;
    }

    const elapsed = Date.now() - holdStartRef.current;
    const nextProgress = Math.min(elapsed / HOLD_DURATION_MS, 1);
    setProgress(nextProgress);

    const secondsLeft = Math.ceil((HOLD_DURATION_MS - elapsed) / 1000);
    if (
      secondsLeft > 0 &&
      secondsLeft !== lastTickSecondRef.current &&
      elapsed >= 1000
    ) {
      lastTickSecondRef.current = secondsLeft;
      void Haptics.selectionAsync();
    }

    if (nextProgress >= 1) {
      stopHold(false);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onConfirm();
      return;
    }

    frameRef.current = requestAnimationFrame(tick);
  }, [onConfirm, stopHold]);

  const startHold = useCallback(() => {
    if (disabled) {
      return;
    }

    stopHold(true);
    holdStartRef.current = Date.now();
    setIsHolding(true);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    frameRef.current = requestAnimationFrame(tick);
  }, [disabled, stopHold, tick]);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const secondsLeft = Math.max(
    1,
    Math.ceil((1 - progress) * (HOLD_DURATION_MS / 1000)),
  );
  const label = disabled
    ? "Request sent"
    : isHolding
      ? `Keep holding… ${secondsLeft}`
      : "Hold to send request";

  return (
    <Pressable
      style={[styles.sendButton, disabled && styles.sendButtonDisabled]}
      onPressIn={startHold}
      onPressOut={() => stopHold(true)}
      disabled={disabled}
      accessibilityLabel="Hold to send request"
      accessibilityHint="Press and hold for two seconds to confirm"
    >
      <View
        style={[styles.sendButtonProgress, { width: `${progress * 100}%` }]}
      />
      <Text style={styles.sendButtonText}>{label}</Text>
    </Pressable>
  );
}

type RequestSentModalProps = {
  visible: boolean;
  onDismiss: () => void;
};

function RequestSentModal({ visible, onDismiss }: RequestSentModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onDismiss}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <View style={styles.modalIcon}>
            <FeatherIcon name="check-circle" size={48} color={colors.mint} />
          </View>

          <Text style={styles.modalTitle}>Request sent</Text>
          <Text style={styles.modalSubtitle}>
            We've received your ride request. Our team will review the details
            and email you a confirmation shortly.
          </Text>

          <Pressable
            style={styles.modalButton}
            onPress={onDismiss}
            accessibilityLabel="Done"
          >
            <Text style={styles.modalButtonText}>Done</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

export default function ConfirmRequestScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [requestSent, setRequestSent] = useState(false);
  const {
    pickupName = "",
    dropoffName = "",
    passengerName = "",
    passengerPhone = "",
    tripType = "one-way",
    pickupDateTime = "",
    returnDateTime = "",
  } = useLocalSearchParams<{
    pickupName: string;
    dropoffName: string;
    passengerName: string;
    passengerPhone: string;
    tripType: TripType;
    pickupDateTime: string;
    returnDateTime: string;
  }>();

  const handleSendRequest = useCallback(() => {
    tripRequestsStorage.add({
      pickupName,
      dropoffName,
      passengerName,
      passengerPhone,
      tripType,
      pickupDateTime,
      returnDateTime,
    });
    setRequestSent(true);
  }, [
    dropoffName,
    passengerName,
    passengerPhone,
    pickupDateTime,
    pickupName,
    returnDateTime,
    tripType,
  ]);

  const handleDismissSuccess = useCallback(() => {
    router.replace("/(private)/(requests)");
  }, [router]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        contentInsetAdjustmentBehavior="automatic"
      >
        <RequestDetailContent
          pickupName={pickupName}
          dropoffName={dropoffName}
          passengerName={passengerName}
          passengerPhone={passengerPhone}
          tripType={tripType}
          pickupDateTime={pickupDateTime}
          returnDateTime={returnDateTime}
          showDisclaimer
        />
      </ScrollView>

      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}
      >
        <HoldToSendButton
          onConfirm={handleSendRequest}
          disabled={requestSent}
        />
      </View>

      <RequestSentModal
        visible={requestSent}
        onDismiss={handleDismissSuccess}
      />
    </View>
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
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: colors.white,
  },
  sendButton: {
    backgroundColor: colors.mint,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: "center",
    overflow: "hidden",
  },
  sendButtonDisabled: {
    backgroundColor: colors.mintDisabled,
  },
  sendButtonProgress: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
  },
  sendButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  modalCard: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
  modalIcon: {
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.textDark,
    textAlign: "center",
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.labelGray,
    textAlign: "center",
    marginBottom: 24,
  },
  modalButton: {
    width: "100%",
    backgroundColor: colors.mint,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  modalButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
