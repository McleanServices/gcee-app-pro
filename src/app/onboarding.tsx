import { useRef, useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

import { ONBOARDING_COMPLETE_KEY, storage } from "@/utils/storage";

const SLIDES = [
  {
    title: "Request Ride",
    subtitle:
      "We drive you anywhere on the island French side, Dutch side, no borders, no limits.",
  },
  {
    title: "Receive Your Confirmation",
    subtitle: "Get a confirmation email the moment your ride is booked.",
  },
  {
    title: "Let's Get You There",
    subtitle: "From booking to pickup, we make every ride simple and fast.",
  },
] as const;

const serif = Platform.select({ ios: "Georgia", android: "serif" });

function completeOnboarding() {
  storage.set(ONBOARDING_COMPLETE_KEY, true);
  router.replace("/");
}

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<(typeof SLIDES)[number]>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isLastSlide = activeIndex === SLIDES.length - 1;

  const handleContinue = () => {
    if (process.env.EXPO_OS === "ios") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    if (isLastSlide) {
      completeOnboarding();
      return;
    }

    listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
  };

  const handleSkip = () => {
    completeOnboarding();
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        style={styles.list}
        data={SLIDES}
        keyExtractor={(item) => item.title}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        bounces={false}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.logoContainer}>
              <Image
                source={require("@/assets/images/logogcee.png")}
                style={styles.logo}
                contentFit="contain"
              />
            </View>

            <View style={styles.textBlock}>
              <Text selectable style={styles.title}>
                {item.title}
              </Text>
              <Text selectable style={styles.subtitle}>
                {item.subtitle}
              </Text>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.continueButton,
            pressed && styles.continueButtonPressed,
          ]}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>CONTINUE</Text>
        </Pressable>

        <Pressable onPress={handleSkip} hitSlop={12}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>

        <View style={styles.progressBar}>
          {SLIDES.map((slide, index) => (
            <View
              key={slide.title}
              style={[
                styles.progressSegment,
                index === activeIndex && styles.progressSegmentActive,
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  list: {
    flex: 1,
  },
  slide: {
    flex: 1,
    alignItems: "center",
    paddingTop: 72,
    paddingHorizontal: 32,
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    maxHeight: 280,
  },
  logo: {
    width: 260,
    height: 200,
  },
  textBlock: {
    flex: 1,
    alignItems: "center",
    gap: 16,
    paddingTop: 24,
  },
  title: {
    fontFamily: serif,
    fontSize: 32,
    fontWeight: "700",
    color: "#000000",
    textAlign: "center",
  },
  subtitle: {
    fontFamily: serif,
    fontSize: 17,
    lineHeight: 26,
    color: "#333333",
    textAlign: "center",
    maxWidth: 320,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 48,
    gap: 20,
    alignItems: "center",
  },
  continueButton: {
    width: "100%",
    backgroundColor: "#FFCC00",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    borderCurve: "continuous",
  },
  continueButtonPressed: {
    opacity: 0.85,
  },
  continueButtonText: {
    fontFamily: serif,
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  skipText: {
    fontFamily: serif,
    fontSize: 16,
    color: "#666666",
    textDecorationLine: "underline",
  },
  progressBar: {
    flexDirection: "row",
    gap: 6,
    width: "100%",
    marginTop: 8,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E5E7EB",
    borderCurve: "continuous",
  },
  progressSegmentActive: {
    backgroundColor: "#4ADE80",
  },
});
