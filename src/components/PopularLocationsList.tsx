import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { ReactElement } from "react";

import { FeatherIcon } from "@/components/FeatherIcon";
import { colors } from "@/theme/colors";
import type { SearchResult } from "@/services/geocoding";

type LocationListItemProps = {
  location: SearchResult;
  onPress: () => void;
};

export function LocationListItem({ location, onPress }: LocationListItemProps) {
  return (
    <Pressable style={styles.item} onPress={onPress}>
      <FeatherIcon name="map-pin" size={20} color={colors.pinRed} />
      <View style={styles.itemContent}>
        <Text style={styles.itemText}>{location.name}</Text>
        {location.category || location.address ? (
          <Text style={styles.itemAddress} numberOfLines={1}>
            {[location.category, location.address].filter(Boolean).join(" · ")}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

type LocationsSectionProps = {
  title: string;
  locations: SearchResult[];
  onSelect: (location: SearchResult) => void;
  loading?: boolean;
};

export function LocationsSection({
  title,
  locations,
  onSelect,
  loading = false,
}: LocationsSectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {loading && (
          <ActivityIndicator size="small" color={colors.labelGray} />
        )}
      </View>
      {locations.map((location, index) => (
        <View key={location.id}>
          {index > 0 ? <View style={styles.separator} /> : null}
          <LocationListItem
            location={location}
            onPress={() => onSelect(location)}
          />
        </View>
      ))}
      {!loading && locations.length === 0 ? (
        <Text style={styles.emptyText}>No locations found</Text>
      ) : null}
    </View>
  );
}

type PopularLocationsListProps = {
  locations: SearchResult[];
  onSelect: (location: SearchResult) => void;
  header?: ReactElement;
  title: string;
  loading?: boolean;
};

export function PopularLocationsList({
  locations,
  onSelect,
  header,
  title,
  loading = false,
}: PopularLocationsListProps) {
  return (
    <FlatList
      data={locations}
      keyExtractor={(item) => item.id}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <>
          {header}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{title}</Text>
            {loading && (
              <ActivityIndicator size="small" color={colors.labelGray} />
            )}
          </View>
        </>
      }
      renderItem={({ item }) => (
        <LocationListItem
          location={item}
          onPress={() => onSelect(item)}
        />
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  section: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "500",
    letterSpacing: 0.8,
    color: colors.labelGray,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemText: {
    fontSize: 18,
    color: colors.textDark,
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
  },
  itemAddress: {
    fontSize: 13,
    color: colors.labelGray,
    marginTop: 2,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.separator,
  },
  emptyText: {
    fontSize: 15,
    color: colors.labelGray,
    paddingVertical: 16,
  },
});
