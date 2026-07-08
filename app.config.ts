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
    "bundleIdentifier": "com.anonymous.gceeapp",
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
    "@react-native-community/datetimepicker",
    "expo-router",
    "expo-sqlite",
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
    [
      "@react-native-google-signin/google-signin",
      {
        iosUrlScheme:
          "com.googleusercontent.apps.995711906616-anicc28dj1fqrsj4oqdenelg00th4gsf",
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
});
