import { useState, useEffect, createContext, useContext } from "react";

const DUMMY_EMAIL = "admin@ac10.gov.in";
const DUMMY_PASSWORD = "Admin@1234";
const STORAGE_KEY = "auth_user";

interface AuthUser {
  email: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    if (email === DUMMY_EMAIL && password === DUMMY_PASSWORD) {
      const u = { email };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      setUser(u);
      return { error: null };
    }
    return { error: "Invalid email or password." };
  };

  const signOut = async () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
