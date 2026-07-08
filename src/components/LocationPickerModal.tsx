import { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FeatherIcon } from "@/components/FeatherIcon";
import { LocationField } from "@/components/LocationField";
import { LocationsSection } from "@/components/PopularLocationsList";
import { POPULAR_LOCATIONS } from "@/constants/popularLocations";
import { SearchResult, searchIslandLocations } from "@/services/geocoding";
import { colors } from "@/theme/colors";

const SEARCH_DEBOUNCE_MS = 350;

type LocationPickerModalProps = {
  visible: boolean;
  field: "pickup" | "dropoff";
  value: string;
  onChangeText: (text: string) => void;
  onSelect: (location: SearchResult) => void;
  onDismiss: () => void;
};

export function LocationPickerModal({
  visible,
  field,
  value,
  onChangeText,
  onSelect,
  onDismiss,
}: LocationPickerModalProps) {
  const insets = useSafeAreaInsets();
  const inputRef = useRef<TextInput>(null);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const hasQuery = value.trim().length > 0;
  const fieldLabel = field === "pickup" ? "PICKUP" : "DROP-OFF";

  useEffect(() => {
    if (!visible) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const focusTimer = setTimeout(() => inputRef.current?.focus(), 100);
    return () => clearTimeout(focusTimer);
  }, [visible]);

  useEffect(() => {
    if (!visible || !hasQuery) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);

    const timer = setTimeout(async () => {
      try {
        const results = await searchIslandLocations(value, controller.signal);
        setSearchResults(results);
        setIsSearching(false);
      } catch {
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
  }, [hasQuery, value, visible]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onDismiss}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
          <Pressable onPress={onDismiss} hitSlop={8} style={styles.closeButton}>
            <FeatherIcon name="x" size={24} color={colors.textDark} />
          </Pressable>

          <Pressable onPress={onDismiss} style={styles.viewOnMapButton}>
            <FeatherIcon name="map" size={16} color={colors.phoneBlue} />
            <Text style={styles.viewOnMapText}>View on map</Text>
          </Pressable>
        </View>

        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.content,
            { paddingBottom: insets.bottom + 24 },
          ]}
        >
          <View style={styles.inputContainer}>
            <LocationField
              ref={inputRef}
              mode="input"
              label={fieldLabel}
              variant={field}
              value={value}
              onChangeText={onChangeText}
              autoFocus
              onClear={() => onChangeText("")}
            />
          </View>

          {!hasQuery ? (
            <LocationsSection
              title="POPULAR LOCATIONS"
              locations={POPULAR_LOCATIONS}
              onSelect={onSelect}
            />
          ) : (
            <LocationsSection
              title="SEARCH RESULTS"
              locations={searchResults}
              onSelect={onSelect}
              loading={isSearching}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.sheetBackground,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.separator,
  },
  closeButton: {
    padding: 4,
  },
  viewOnMapButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "rgba(59, 130, 246, 0.08)",
  },
  viewOnMapText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.phoneBlue,
  },
  content: {
    paddingTop: 8,
  },
  inputContainer: {
    paddingHorizontal: 20,
  },
});
