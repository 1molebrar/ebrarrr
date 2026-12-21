import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  getIdTokenResult,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        try {
          const tokenResult = await getIdTokenResult(u, true);
          // Custom claim set from backend/admin scripts: { admin: true }
          setAdmin(Boolean(tokenResult?.claims?.admin) || String(tokenResult?.claims?.role || "").toLowerCase() === "admin");
        } catch {
          setAdmin(false);
        }
      } else {
        setAdmin(false);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const api = useMemo(
    () => ({
      user,
      admin,
      loading,
      loginWithEmail: (email, password) => signInWithEmailAndPassword(auth, email, password),
      registerWithEmail: async (email, password, displayName) => {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName });
        return credential;
      },
      loginWithGoogle: () => signInWithPopup(auth, googleProvider),
      logout: () => signOut(auth),
      // helper
      getToken: async () => (auth.currentUser ? auth.currentUser.getIdToken() : null),
    }),
    [user, admin, loading]
  );

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
