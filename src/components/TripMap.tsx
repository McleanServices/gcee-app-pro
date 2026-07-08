import { Ionicons } from "@expo/vector-icons";
import Mapbox, { type Camera } from "@rnmapbox/maps";
import { useEffect, useMemo, useRef, useState } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";

import { MARIGOT_CENTER } from "@/constants/popularLocations";
import { fetchDrivingRoute } from "@/services/directions";
import { colors } from "@/theme/colors";

Mapbox.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN ?? "");

type Coordinate = [number, number];

type TripMapProps = {
  pickupCoordinate: Coordinate | null;
  dropoffCoordinate: Coordinate | null;
};

const SHEET_BOTTOM_PADDING = 0.24;

function getBounds(coordinates: Coordinate[]) {
  const longitudes = coordinates.map(([longitude]) => longitude);
  const latitudes = coordinates.map(([, latitude]) => latitude);

  return {
    ne: [Math.max(...longitudes), Math.max(...latitudes)] as Coordinate,
    sw: [Math.min(...longitudes), Math.min(...latitudes)] as Coordinate,
  };
}

export function TripMap({
  pickupCoordinate,
  dropoffCoordinate,
}: TripMapProps) {
  const cameraRef = useRef<Camera>(null);
  const { height } = useWindowDimensions();
  const [routeCoordinates, setRouteCoordinates] = useState<Coordinate[]>([]);

  useEffect(() => {
    if (!pickupCoordinate || !dropoffCoordinate) {
      setRouteCoordinates([]);
      return;
    }

    const pickup = pickupCoordinate;
    const dropoff = dropoffCoordinate;
    const controller = new AbortController();

    async function loadRoute() {
      try {
        const route = await fetchDrivingRoute(
          pickup,
          dropoff,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setRouteCoordinates(route ?? []);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setRouteCoordinates([]);
        }
      }
    }

    loadRoute();

    return () => {
      controller.abort();
    };
  }, [dropoffCoordinate, pickupCoordinate]);

  const routeFeature = useMemo<GeoJSON.Feature<GeoJSON.LineString> | null>(
    () => {
      if (routeCoordinates.length === 0) {
        return null;
      }

      return {
        type: "Feature",
        properties: {},
        geometry: {
          type: "LineString",
          coordinates: routeCoordinates,
        },
      };
    },
    [routeCoordinates],
  );

  useEffect(() => {
    const coordinates =
      routeCoordinates.length > 0
        ? routeCoordinates
        : [pickupCoordinate, dropoffCoordinate].filter(
            (coordinate): coordinate is Coordinate => coordinate !== null,
          );

    if (coordinates.length >= 2) {
      const bounds = getBounds(coordinates);

      cameraRef.current?.fitBounds(
        bounds.ne,
        bounds.sw,
        [
          80,
          40,
          Math.round(height * SHEET_BOTTOM_PADDING),
          40,
        ],
        800,
      );
    } else if (coordinates.length === 1) {
      cameraRef.current?.setCamera({
        centerCoordinate: coordinates[0],
        zoomLevel: 14,
        animationDuration: 600,
      });
    }
  }, [dropoffCoordinate, height, pickupCoordinate, routeCoordinates]);

  return (
    <Mapbox.MapView style={styles.map} styleURL={Mapbox.StyleURL.Street}>
      <Mapbox.Camera
        ref={cameraRef}
        zoomLevel={13}
        centerCoordinate={MARIGOT_CENTER}
        animationMode="none"
      />

      {routeFeature ? (
        <Mapbox.ShapeSource id="route" shape={routeFeature}>
          <Mapbox.LineLayer
            id="route-line"
            style={{
              lineColor: colors.mint,
              lineWidth: 4,
              lineCap: "round",
              lineJoin: "round",
            }}
          />
        </Mapbox.ShapeSource>
      ) : null}

      {pickupCoordinate ? (
        <Mapbox.PointAnnotation
          id="pickup"
          title="Pickup"
          coordinate={pickupCoordinate}
        >
          <View style={styles.pickupMarker}>
            <View style={styles.pickupMarkerInner} />
          </View>
        </Mapbox.PointAnnotation>
      ) : null}

      {dropoffCoordinate ? (
        <Mapbox.PointAnnotation
          id="dropoff"
          title="Drop-off"
          coordinate={dropoffCoordinate}
        >
          <View style={styles.dropoffMarker}>
            <Ionicons name="location-sharp" size={28} color={colors.pinRed} />
          </View>
        </Mapbox.PointAnnotation>
      ) : null}
    </Mapbox.MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFill,
  },
  pickupMarker: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.pickupGreen,
    borderColor: colors.white,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  pickupMarkerInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.white,
  },
  dropoffMarker: {
    alignItems: "center",
    justifyContent: "center",
  },
});
