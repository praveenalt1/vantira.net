import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';
import { UserProfile } from '../types';

const PROFILE_CACHE_KEY = 'vantira_admin_profiles_v1';

function readCachedProfile(uid: string): Partial<UserProfile> | null {
  try {
    const raw = localStorage.getItem(PROFILE_CACHE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, Partial<UserProfile>>;
    return map[uid] || null;
  } catch {
    return null;
  }
}

function writeCachedProfile(profile: UserProfile) {
  try {
    const raw = localStorage.getItem(PROFILE_CACHE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, UserProfile>) : {};
    map[profile.uid] = profile;
    localStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function buildDefaultProfile(user: User, overrides?: Partial<UserProfile>): UserProfile {
  const now = new Date().toISOString();
  const isGoogle = user.providerData.some((p) => p.providerId === 'google.com');
  return {
    uid: user.uid,
    email: user.email || '',
    displayName: overrides?.displayName || user.displayName || user.email?.split('@')[0] || 'Vantira Admin',
    photoURL: overrides?.photoURL ?? user.photoURL ?? '',
    role: 'admin', // Every authenticated dashboard user receives Admin access as requested
    company: overrides?.company || 'Vantira Technologies (Private) Limited',
    department: overrides?.department || 'Operations & Reliability',
    jobTitle: overrides?.jobTitle || 'Platform Administrator',
    phone: overrides?.phone || '+94 77 608 3621',
    location: overrides?.location || 'Colombo, Sri Lanka · San Francisco, USA',
    bio: overrides?.bio || 'Administrator managing centralized equipment assets, inspection records, preventive maintenance schedules, and failure tracking at Vantira.',
    provider: isGoogle ? 'google' : 'password',
    createdAt: overrides?.createdAt || now,
    updatedAt: now,
  };
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  loading: boolean;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (
    name: string,
    email: string,
    password: string,
    company?: string
  ) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const hydrateProfile = useCallback(async (firebaseUser: User, extra?: Partial<UserProfile>) => {
    const cached = readCachedProfile(firebaseUser.uid) || {};
    let merged = buildDefaultProfile(firebaseUser, { ...cached, ...extra });

    try {
      const ref = doc(db, 'users', firebaseUser.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data() as Partial<UserProfile>;
        merged = buildDefaultProfile(firebaseUser, {
          ...data,
          ...extra,
          role: 'admin',
        });
      }
      await setDoc(ref, merged, { merge: true });
    } catch {
      // Fallback cleanly to local profile cache if Firestore rules aren't configured yet
    }

    writeCachedProfile(merged);
    setProfile(merged);
    return merged;
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await hydrateProfile(firebaseUser);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [hydrateProfile]);

  const loginWithEmail = useCallback(
    async (email: string, password: string) => {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      await hydrateProfile(cred.user);
    },
    [hydrateProfile]
  );

  const signupWithEmail = useCallback(
    async (name: string, email: string, password: string, company?: string) => {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const trimmedName = name.trim();
      await updateProfile(cred.user, { displayName: trimmedName });
      await hydrateProfile(cred.user, {
        displayName: trimmedName,
        company: company?.trim() || 'Vantira Industrial',
        role: 'admin',
      });
    },
    [hydrateProfile]
  );

  const loginWithGoogle = useCallback(async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    await hydrateProfile(cred.user, {
      displayName: cred.user.displayName || undefined,
      photoURL: cred.user.photoURL || '',
      role: 'admin',
    });
  }, [hydrateProfile]);

  const resetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setProfile(null);
    setUser(null);
  }, []);

  const updateUserProfile = useCallback(
    async (updates: Partial<UserProfile>) => {
      if (!user || !profile) return;
      const now = new Date().toISOString();
      const updated: UserProfile = {
        ...profile,
        ...updates,
        role: 'admin',
        uid: user.uid,
        email: profile.email,
        updatedAt: now,
      };

      // Update Firebase Auth displayName / photoURL when changed
      if (updates.displayName !== undefined || updates.photoURL !== undefined) {
        await updateProfile(user, {
          displayName: updated.displayName,
          photoURL: updated.photoURL || null,
        });
      }

      // Sync to Firestore if available
      try {
        await setDoc(doc(db, 'users', user.uid), updated, { merge: true });
      } catch {
        // Still persist locally if Firestore rules restrict writes
      }

      writeCachedProfile(updated);
      setProfile(updated);
    },
    [user, profile]
  );

  const isAdmin = profile?.role === 'admin' || Boolean(user);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAdmin,
        loading,
        loginWithEmail,
        signupWithEmail,
        loginWithGoogle,
        resetPassword,
        logout,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
