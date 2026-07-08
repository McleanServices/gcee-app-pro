import { StyleSheet, Text, View } from "react-native";

import type { RequestStatus } from "@/types/trip";
import {
  getRequestStatusLabel,
  getRequestStatusStyle,
} from "@/utils/request-status";

type RequestStatusBadgeProps = {
  status: RequestStatus;
};

export function RequestStatusBadge({ status }: RequestStatusBadgeProps) {
  const { backgroundColor, color } = getRequestStatusStyle(status);

  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={[styles.label, { color }]}>
        {getRequestStatusLabel(status)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
  },
});
