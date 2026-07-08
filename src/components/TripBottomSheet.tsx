import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { LocationField } from "@/components/LocationField";
import { LocationPickerModal } from "@/components/LocationPickerModal";
import type { TripLocation } from "@/constants/popularLocations";
import type { SearchResult } from "@/services/geocoding";
import { colors } from "@/theme/colors";

type ActiveField = "pickup" | "dropoff" | null;

type CtaState = {
  label: string;
  enabled: boolean;
  action: () => void;
};

function getCtaState(
  pickup: TripLocation,
  dropoff: TripLocation,
  openModal: (field: Exclude<ActiveField, null>) => void,
  onRequest: () => void,
): CtaState {
  if (!pickup.coordinate) {
    return {
      label: "Select pickup",
      enabled: false,
      action: () => openModal("pickup"),
    };
  }

  if (!dropoff.coordinate) {
    return {
      label: "Select drop-off",
      enabled: false,
      action: () => openModal("dropoff"),
    };
  }

  return {
    label: "Request",
    enabled: true,
    action: onRequest,
  };
}

type TripBottomSheetProps = {
  pickup: TripLocation;
  dropoff: TripLocation;
  onPickupChange: (location: TripLocation) => void;
  onDropoffChange: (location: TripLocation) => void;
};

export function TripBottomSheet({
  pickup,
  dropoff,
  onPickupChange,
  onDropoffChange,
}: TripBottomSheetProps) {
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["24%"], []);

  const [modalField, setModalField] = useState<ActiveField>(null);
  const [modalQuery, setModalQuery] = useState("");

  const openModal = useCallback(
    (field: Exclude<ActiveField, null>) => {
      setModalField(field);
      const currentValue = field === "pickup" ? pickup.name : dropoff.name;
      setModalQuery(currentValue.trim());
    },
    [dropoff.name, pickup.name],
  );

  const closeModal = useCallback(() => {
    setModalField(null);
    setModalQuery("");
  }, []);

  const handleModalChangeText = useCallback(
    (text: string) => {
      setModalQuery(text);
      if (modalField === "pickup") {
        onPickupChange({ name: text, coordinate: null });
      } else if (modalField === "dropoff") {
        onDropoffChange({ name: text, coordinate: null });
      }
    },
    [modalField, onDropoffChange, onPickupChange],
  );

  const handleSelectLocation = useCallback(
    (location: SearchResult) => {
      const selectedLocation = {
        name: location.name,
        coordinate: location.coordinate,
      };

      if (modalField === "pickup") {
        onPickupChange(selectedLocation);
        closeModal();

        if (!dropoff.coordinate) {
          setTimeout(() => openModal("dropoff"), 300);
        }
        return;
      }

      if (modalField === "dropoff") {
        onDropoffChange(selectedLocation);
        closeModal();
      }
    },
    [
      closeModal,
      dropoff.coordinate,
      modalField,
      onDropoffChange,
      onPickupChange,
      openModal,
    ],
  );

  const onRequest = useCallback(() => {
    router.push({
      pathname: "/(private)/(request)",
      params: {
        pickupName: pickup.name,
        dropoffName: dropoff.name,
      },
    });
  }, [dropoff.name, pickup.name, router]);

  const ctaState = useMemo(
    () => getCtaState(pickup, dropoff, openModal, onRequest),
    [dropoff, onRequest, openModal, pickup],
  );

  return (
    <>
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleIndicatorStyle={styles.handleIndicator}
        backgroundStyle={styles.sheetBackground}
      >
        <BottomSheetView style={styles.content}>
          <View style={styles.fieldsContainer}>
            <View style={styles.connectorLine} />

            <LocationField
              label="PICKUP"
              variant="pickup"
              value={pickup.name}
              onPress={() => openModal("pickup")}
            />

            <LocationField
              label="DROP-OFF"
              variant="dropoff"
              value={dropoff.name}
              onPress={() => openModal("dropoff")}
            />
          </View>

          <Pressable
            style={[
              styles.requestButton,
              {
                backgroundColor: ctaState.enabled
                  ? colors.mint
                  : colors.mintDisabled,
              },
            ]}
            onPress={ctaState.action}
          >
            <Text style={styles.requestButtonText}>{ctaState.label}</Text>
          </Pressable>
        </BottomSheetView>
      </BottomSheet>

      {modalField ? (
        <LocationPickerModal
          visible={modalField !== null}
          field={modalField}
          value={modalQuery}
          onChangeText={handleModalChangeText}
          onSelect={handleSelectLocation}
          onDismiss={closeModal}
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  sheetBackground: {
    backgroundColor: colors.sheetBackground,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  handleIndicator: {
    backgroundColor: colors.handleGray,
    width: 40,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  fieldsContainer: {
    position: "relative",
    paddingBottom: 8,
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
  requestButton: {
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 16,
  },
  requestButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
