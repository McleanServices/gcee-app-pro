import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { RequestDetailContent } from "@/components/RequestDetailContent";
import { useTripRequest } from "@/hooks/use-trip-requests";
import { colors } from "@/theme/colors";

export default function RequestDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id = "" } = useLocalSearchParams<{ id: string }>();

  const request = useTripRequest(id);

  if (!request) {
    return (
      <View style={[styles.notFound, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Text style={styles.notFoundTitle}>Request not found</Text>
        <Text style={styles.notFoundSubtitle}>
          This request may have been removed or the link is invalid.
        </Text>
        <Text
          style={styles.notFoundLink}
          onPress={() => router.replace("/(private)/(requests)")}
        >
          Back to my requests
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        contentInsetAdjustmentBehavior="automatic"
      >
        <RequestDetailContent
          pickupName={request.pickupName}
          dropoffName={request.dropoffName}
          passengerName={request.passengerName}
          passengerPhone={request.passengerPhone}
          tripType={request.tripType}
          pickupDateTime={request.pickupDateTime}
          returnDateTime={request.returnDateTime}
          status={request.status}
          submittedAt={request.submittedAt}
        />
      </ScrollView>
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
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    backgroundColor: colors.white,
    gap: 8,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.textDark,
  },
  notFoundSubtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.labelGray,
    textAlign: "center",
  },
  notFoundLink: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
    color: colors.mint,
  },
});
