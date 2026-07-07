import { StyleSheet, View } from "react-native";

import { TripBottomSheet } from "@/components/TripBottomSheet";
import { TripHeader } from "@/components/TripHeader";
import { TripMap } from "@/components/TripMap";

export default function Index() {
  return (
    <View style={styles.container}>
      <TripMap />
      <TripHeader />
      <TripBottomSheet />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
