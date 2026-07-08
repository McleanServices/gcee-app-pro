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
  GoogleSignin,
  type User,
} from "@react-native-google-signin/google-signin";

export type AuthUser = {
  name: string | null;
  email: string;
  photo: string | null;
};

type AuthContextValue = {
  user: AuthUser | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  signIn: (googleUser: User) => void;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function toAuthUser(googleUser: User): AuthUser {
  return {
    name: googleUser.user.name,
    email: googleUser.user.email,
    photo: googleUser.user.photo,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        GoogleSignin.configure({
          iosClientId:
            "995711906616-anicc28dj1fqrsj4oqdenelg00th4gsf.apps.googleusercontent.com",
          webClientId:
            "995711906616-9k8lkhpkhfg51d1qh4onb2rfvsojd2d9.apps.googleusercontent.com",
          profileImageSize: 120,
        });

        const silentResponse = await GoogleSignin.signInSilently();

        if (silentResponse.type === "success") {
          setUser(toAuthUser(silentResponse.data));
          return;
        }

        const currentUser = GoogleSignin.getCurrentUser();
        if (currentUser) {
          setUser(toAuthUser(currentUser));
        }
      } catch (error) {
        console.error("Failed to restore Google session:", error);
      } finally {
        setIsLoading(false);
      }
    }

    restoreSession();
  }, []);

  const signIn = useCallback((googleUser: User) => {
    const authUser = toAuthUser(googleUser);
    setUser(authUser);
    console.log("Signed in as", authUser.name);
  }, []);

  const signOut = useCallback(async () => {
    await GoogleSignin.signOut();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: user !== null,
      isLoading,
      signIn,
      signOut,
    }),
    [user, isLoading, signIn, signOut],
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
