import Mapbox from "@rnmapbox/maps";
import { StyleSheet } from "react-native";

import { MARIGOT_CENTER } from "@/constants/popularLocations";

Mapbox.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN ?? "");

export function TripMap() {
  return (
    <Mapbox.MapView style={styles.map} styleURL={Mapbox.StyleURL.Street}>
      <Mapbox.Camera
        zoomLevel={13}
        centerCoordinate={MARIGOT_CENTER}
        animationMode="none"
      />
    </Mapbox.MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFill,
  },
});
