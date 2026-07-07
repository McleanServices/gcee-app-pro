import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { LocationField } from "@/components/LocationField";
import { PopularLocationsList } from "@/components/PopularLocationsList";
import {
  DEFAULT_DROPOFF,
  DEFAULT_PICKUP,
  POPULAR_LOCATIONS,
} from "@/constants/popularLocations";
import { SearchResult, searchIslandLocations } from "@/services/geocoding";
import { colors } from "@/theme/colors";

type ActiveField = "pickup" | "dropoff" | null;

const SEARCH_DEBOUNCE_MS = 350;

export function TripBottomSheet() {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["32%", "88%"], []);

  const [pickup, setPickup] = useState(DEFAULT_PICKUP);
  const [dropoff, setDropoff] = useState(DEFAULT_DROPOFF);
  const [activeField, setActiveField] = useState<ActiveField>(null);
  const [sheetIndex, setSheetIndex] = useState(0);

  // Text the user has typed since focusing a field; empty = show popular locations
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const isExpanded = sheetIndex === 1;
  const hasQuery = query.trim().length > 0;

  useEffect(() => {
    if (!hasQuery) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);

    const timer = setTimeout(async () => {
      try {
        const results = await searchIslandLocations(query, controller.signal);
        setSearchResults(results);
        setIsSearching(false);
      } catch (error) {
        if (!controller.signal.aborted) {
          setSearchResults([]);
          setIsSearching(false);
        }
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [query, hasQuery]);

  const handleFieldFocus = useCallback((field: ActiveField) => {
    setActiveField(field);
    setQuery("");
    bottomSheetRef.current?.snapToIndex(1);
  }, []);

  const handleFieldChange = useCallback(
    (field: ActiveField, text: string) => {
      if (field === "pickup") {
        setPickup(text);
      } else {
        setDropoff(text);
      }
      setQuery(text);
    },
    [],
  );

  const handleSelectLocation = useCallback(
    (location: SearchResult) => {
      if (activeField === "pickup") {
        setPickup(location.name);
      } else if (activeField === "dropoff") {
        setDropoff(location.name);
      }
      setQuery("");
      Keyboard.dismiss();
      bottomSheetRef.current?.snapToIndex(0);
      setActiveField(null);
    },
    [activeField],
  );

  const handleSheetChange = useCallback((index: number) => {
    setSheetIndex(index);
    if (index === 0) {
      setActiveField(null);
      setQuery("");
      Keyboard.dismiss();
    }
  }, []);

  const displayedLocations = hasQuery ? searchResults : POPULAR_LOCATIONS;
  const listTitle = hasQuery ? "SEARCH RESULTS" : "POPULAR LOCATIONS";

  const fieldsHeader = (
    <View style={styles.fieldsContainer}>
      <View style={styles.connectorLine} />

      <LocationField
        label="PICKUP"
        variant="pickup"
        value={pickup}
        onChangeText={(text) => handleFieldChange("pickup", text)}
        onFocus={() => handleFieldFocus("pickup")}
        expanded={isExpanded}
      />

      <LocationField
        label="DROP-OFF"
        variant="dropoff"
        value={dropoff}
        onChangeText={(text) => handleFieldChange("dropoff", text)}
        onFocus={() => handleFieldFocus("dropoff")}
        expanded={isExpanded}
        onClear={() => {
          setDropoff("");
          if (activeField === "dropoff") {
            setQuery("");
          }
        }}
      />
    </View>
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      onChange={handleSheetChange}
      keyboardBehavior="interactive"
      android_keyboardInputMode="adjustResize"
      handleIndicatorStyle={styles.handleIndicator}
      backgroundStyle={styles.sheetBackground}
    >
      {isExpanded ? (
        <PopularLocationsList
          locations={displayedLocations}
          onSelect={handleSelectLocation}
          header={fieldsHeader}
          title={listTitle}
          loading={isSearching}
        />
      ) : (
        <BottomSheetView style={styles.collapsedContent}>
          {fieldsHeader}
          <Pressable style={styles.requestButton} disabled>
            <Text style={styles.requestButtonText}>Request</Text>
          </Pressable>
        </BottomSheetView>
      )}
    </BottomSheet>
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
  collapsedContent: {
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
    backgroundColor: colors.mintDisabled,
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
