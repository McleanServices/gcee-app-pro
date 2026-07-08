import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LogOutIcon } from "@/components/LogOutIcon";
import { useAuth } from "@/providers/auth-provider";
import { colors } from "@/theme/colors";

type ProfileAction = {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
};

function ProfileHeader({
  name,
  email,
  photo,
}: {
  name: string;
  email: string;
  photo: string | null;
}) {
  return (
    <View style={styles.profileCard}>
      <View style={styles.avatar}>
        {photo ? (
          <Image
            source={{ uri: photo }}
            style={styles.avatarImage}
            contentFit="cover"
            accessibilityLabel={`${name}'s profile photo`}
          />
        ) : (
          <Ionicons name="person-outline" size={42} color={colors.labelGray} />
        )}
      </View>

      <View style={styles.profileText}>
        <Text style={styles.name} numberOfLines={1} selectable>
          {name}
        </Text>
        <Text style={styles.email} numberOfLines={1} selectable>
          {email}
        </Text>
      </View>
    </View>
  );
}

function LogoutButton({
  isSigningOut,
  onPress,
  bottomInset,
}: {
  isSigningOut: boolean;
  onPress: () => void;
  bottomInset: number;
}) {
  return (
    <View style={[styles.logoutFooter, { paddingBottom: Math.max(bottomInset, 16) }]}>
      <Pressable
        style={[styles.logoutButton, isSigningOut && styles.logoutButtonDisabled]}
        onPress={onPress}
        disabled={isSigningOut}
        accessibilityRole="button"
        accessibilityLabel="Log out of your account"
      >
        {isSigningOut ? (
          <ActivityIndicator size="small" color={colors.pinRed} />
        ) : (
          <>
            <LogOutIcon size={20} color={colors.pinRed} />
            <Text style={styles.logoutButtonText}>Logout</Text>
          </>
        )}
      </Pressable>
    </View>
  );
}

function ProfileActionRow({
  action,
  onPress,
}: {
  action: ProfileAction;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={styles.actionRow}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={action.title}
    >
      <View style={styles.actionIcon}>
        <Ionicons name={action.icon} size={22} color={colors.textDark} />
      </View>

      <View style={styles.actionText}>
        <Text style={styles.actionTitle}>{action.title}</Text>
        <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color={colors.labelGray} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, signOut } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const actions = useMemo<ProfileAction[]>(
    () => [
      {
        id: "requests",
        title: "My requests",
        subtitle: "View your submitted trip requests",
        icon: "document-text-outline",
      },
    ],
    [],
  );

  const displayName = user?.name ?? user?.email ?? "Guest";
  const email = user?.email ?? "Signed in with Google";

  function confirmSignOut() {
    if (isSigningOut) {
      return;
    }

    Alert.alert(
      "Log out?",
      "Are you sure you want to log out? You'll need to sign in again to access your account.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Log out",
          style: "destructive",
          onPress: handleSignOut,
        },
      ],
      {
        cancelable: true,
      },
    );
  }

  async function handleSignOut() {
    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);

    try {
      await signOut();
    } catch (error) {
      console.error("Failed to sign out of Google:", error);
      setIsSigningOut(false);
    }
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={actions}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        contentInsetAdjustmentBehavior="automatic"
        ListHeaderComponent={
          <ProfileHeader
            name={displayName}
            email={email}
            photo={user?.photo ?? null}
          />
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <ProfileActionRow
            action={item}
            onPress={() => router.push("/(private)/(requests)")}
          />
        )}
      />

      <LogoutButton
        isSigningOut={isSigningOut}
        onPress={confirmSignOut}
        bottomInset={insets.bottom}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.screenBackground,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 18,
  },
  profileCard: {
    padding: 20,
    alignItems: "center",
    gap: 14,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.screenBackground,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  profileText: {
    alignItems: "center",
    alignSelf: "stretch",
    gap: 4,
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.textDark,
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
  },
  email: {
    fontSize: 15,
    color: colors.labelGray,
  },
  logoutFooter: {
    alignItems: "center",
    paddingTop: 12,
    paddingHorizontal: 20,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  logoutButtonDisabled: {
    opacity: 0.7,
  },
  logoutButtonText: {
    color: colors.pinRed,
    fontSize: 16,
    fontWeight: "600",
  },
  separator: {
    height: 12,
  },
  actionRow: {
    minHeight: 76,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.separator,
    backgroundColor: colors.white,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  actionIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(74, 222, 173, 0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    flex: 1,
    gap: 3,
  },
  actionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.textDark,
  },
  actionSubtitle: {
    fontSize: 14,
    color: colors.labelGray,
  },
});
