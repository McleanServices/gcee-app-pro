import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { TripBottomSheet } from "@/components/TripBottomSheet";
import { TripHeader } from "@/components/TripHeader";
import { TripMap } from "@/components/TripMap";
import type { TripLocation } from "@/constants/popularLocations";
import {
  DEFAULT_DROPOFF,
  DEFAULT_PICKUP,
  findLocationByName,
} from "@/constants/popularLocations";

export default function HomeScreen() {
  const [pickup, setPickup] = useState<TripLocation>(() => {
    const defaultPickup = findLocationByName(DEFAULT_PICKUP);

    return {
      name: DEFAULT_PICKUP,
      coordinate: defaultPickup?.coordinate ?? null,
    };
  });
  const [dropoff, setDropoff] = useState<TripLocation>(() => {
    const defaultDropoff = findLocationByName(DEFAULT_DROPOFF);

    return {
      name: DEFAULT_DROPOFF,
      coordinate: defaultDropoff?.coordinate ?? null,
    };
  });

  return (
    <View style={styles.container}>
      <TripMap
        pickupCoordinate={pickup.coordinate}
        dropoffCoordinate={dropoff.coordinate}
      />
      <TripHeader />
      <TripBottomSheet
        pickup={pickup}
        dropoff={dropoff}
        onPickupChange={setPickup}
        onDropoffChange={setDropoff}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
