import { ExpoConfig, ConfigContext } from "expo/config";

const mapboxToken = process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN ?? "";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "gcee-app",
  slug: "gcee-app",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  scheme: "gceeapp",
  userInterfaceStyle: "automatic",
  ios: {
    icon: "./assets/expo.icon",
    infoPlist: {
      MBXAccessToken: mapboxToken,
    },
  },
  android: {
    "package": "com.anonymous.gceeapp",
    adaptiveIcon: {
      backgroundColor: "#E6F4FE",
      foregroundImage: "./assets/images/android-icon-foreground.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },
    predictiveBackGestureEnabled: false,
    // @ts-expect-error Expo types omit stringResource used by @rnmapbox/maps
    stringResource: {
      mapbox_access_token: mapboxToken,
    },
  },
  web: {
    output: "static",
    favicon: "./assets/images/favicon.png",
  },
  plugins: [
    "expo-router",
    [
      "expo-splash-screen",
      {
        backgroundColor: "#208AEF",
        image: "./assets/images/splash-icon.png",
        imageWidth: 76,
      },
    ],
    [
      "@rnmapbox/maps",
      {
        RNMapboxMapsVersion: "11.20.1",
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
});
