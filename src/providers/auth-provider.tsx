import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  getCurrentProfile,
  getSession,
  login,
  logout,
  type UserProfile,
} from "@/lib/auth";
import { supabase } from "@/lib/supabase";

export type AuthUser = {
  name: string | null;
  email: string;
  photo: string | null;
};

type AuthContextValue = {
  user: AuthUser | null;
  roleName: string | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  signInWithEmail: (
    email: string,
    password: string,
  ) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function toAuthUser(profile: UserProfile): AuthUser {
  return {
    name: profile.full_name,
    email: profile.email ?? "",
    photo: profile.avatar_url,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [roleName, setRoleName] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const applyProfile = useCallback((profile: UserProfile | null) => {
    if (profile) {
      setUser(toAuthUser(profile));
      setRoleName(profile.roleName);
      setIsLoggedIn(true);
      return;
    }

    setUser(null);
    setRoleName(null);
    setIsLoggedIn(false);
  }, []);

  const loadProfileForSession = useCallback(async () => {
    const session = await getSession();

    if (!session) {
      applyProfile(null);
      return;
    }

    try {
      const profile = await getCurrentProfile();
      applyProfile(profile);
    } catch (error) {
      console.error("Failed to load profile:", error);
      applyProfile(null);
    }
  }, [applyProfile]);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        await loadProfileForSession();
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    restoreSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!session) {
        applyProfile(null);
        return;
      }

      try {
        const profile = await getCurrentProfile();
        applyProfile(profile);
      } catch (error) {
        console.error("Failed to load profile after auth change:", error);
        applyProfile(null);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [applyProfile, loadProfileForSession]);

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      const result = await login(email, password);

      if (!result.success) {
        return { success: false, error: result.error };
      }

      try {
        const profile = await getCurrentProfile();
        applyProfile(profile);
        return { success: true };
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Failed to load profile";
        await logout();
        applyProfile(null);
        return { success: false, error: message };
      }
    },
    [applyProfile],
  );

  const signOut = useCallback(async () => {
    await logout();
    applyProfile(null);
  }, [applyProfile]);

  const value = useMemo(
    () => ({
      user,
      roleName,
      isLoggedIn,
      isLoading,
      signInWithEmail,
      signOut,
    }),
    [user, roleName, isLoggedIn, isLoading, signInWithEmail, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
