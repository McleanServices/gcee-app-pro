import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { RequestStatusBadge } from "@/components/RequestStatusBadge";
import { useTripRequests } from "@/hooks/use-trip-requests";
import type { TripRequest } from "@/types/trip";
import { formatDateTime } from "@/utils/formatDateTime";
import { colors } from "@/theme/colors";

function RequestListItem({
  request,
  onPress,
}: {
  request: TripRequest;
  onPress: () => void;
}) {
  const pickupLabel = request.pickupDateTime
    ? formatDateTime(new Date(request.pickupDateTime))
    : "Date not set";

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityLabel={`Request from ${request.pickupName} to ${request.dropoffName}`}
    >
      <View style={styles.cardHeader}>
        <RequestStatusBadge status={request.status} />
        <Ionicons name="chevron-forward" size={18} color={colors.labelGray} />
      </View>

      <Text style={styles.route} numberOfLines={2}>
        {request.pickupName} → {request.dropoffName}
      </Text>

      <Text style={styles.meta}>{pickupLabel}</Text>
      <Text style={styles.passenger}>{request.passengerName}</Text>
    </Pressable>
  );
}

function EmptyState({ onBookRide }: { onBookRide: () => void }) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <Ionicons name="document-text-outline" size={32} color={colors.mint} />
      </View>
      <Text style={styles.emptyTitle}>No requests yet</Text>
      <Text style={styles.emptySubtitle}>
        When you send a ride request, it will show up here with its status.
      </Text>
      <Pressable
        style={styles.emptyButton}
        onPress={onBookRide}
        accessibilityLabel="Book a ride"
      >
        <Text style={styles.emptyButtonText}>Book a ride</Text>
      </Pressable>
    </View>
  );
}

export default function RequestsScreen() {
  const router = useRouter();
  const requests = useTripRequests();

  return (
    <FlatList
      data={requests}
      keyExtractor={(item) => item.id}
      contentContainerStyle={[
        styles.listContent,
        requests.length === 0 && styles.listContentEmpty,
      ]}
      contentInsetAdjustmentBehavior="automatic"
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={
        <EmptyState onBookRide={() => router.replace("/(private)")} />
      }
      renderItem={({ item }) => (
        <RequestListItem
          request={item}
          onPress={() =>
            router.push({
              pathname: "/(private)/(requests)/[id]",
              params: { id: item.id },
            })
          }
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  separator: {
    height: 12,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.separator,
    padding: 16,
    gap: 8,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  route: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.textDark,
    lineHeight: 22,
  },
  meta: {
    fontSize: 14,
    color: colors.labelGray,
  },
  passenger: {
    fontSize: 14,
    color: colors.textDark,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(74, 222, 173, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.textDark,
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
  },
  emptySubtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.labelGray,
    textAlign: "center",
  },
  emptyButton: {
    marginTop: 8,
    backgroundColor: colors.mint,
    borderRadius: 10,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  emptyButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
