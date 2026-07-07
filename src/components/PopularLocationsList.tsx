import { Ionicons } from "@expo/vector-icons";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { ReactElement } from "react";

import { colors } from "@/theme/colors";
import { SearchResult } from "@/services/geocoding";

type PopularLocationsListProps = {
  locations: SearchResult[];
  onSelect: (location: SearchResult) => void;
  header: ReactElement;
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
    <BottomSheetFlatList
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
        <Pressable style={styles.item} onPress={() => onSelect(item)}>
          <Ionicons name="location-sharp" size={20} color={colors.pinRed} />
          <View style={styles.itemContent}>
            <Text style={styles.itemText}>{item.name}</Text>
            {item.address ? (
              <Text style={styles.itemAddress} numberOfLines={1}>
                {item.address}
              </Text>
            ) : null}
          </View>
        </Pressable>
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
});
