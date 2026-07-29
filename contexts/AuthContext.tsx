
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { User } from '../types';

const firebaseConfig = {
  apiKey: "AIzaSyC9hf5nz4UMUB3v2JC51wimKpk10CYUBrM",
  authDomain: "catch-notes.firebaseapp.com",
  projectId: "catch-notes",
  storageBucket: "catch-notes.firebasestorage.app",
  messagingSenderId: "821293246989",
  appId: "1:821293246989:web:a6dc7b0000000000000000"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        let isPremium = false;
        let subscriptionPlan = 'free';
        let expiresAtStr = null;

        try {
          const userDocRef = doc(db, "users", firebaseUser.uid);
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            const data = userDocSnap.data();
            isPremium = !!data.isPremium;
            subscriptionPlan = data.subscriptionPlan || 'free';
            if (data.expiresAt) {
              const date = data.expiresAt.toDate ? data.expiresAt.toDate() : new Date(data.expiresAt);
              expiresAtStr = date.toLocaleDateString();
            }
          }
        } catch (error) {
          console.error("Failed to fetch user premium info from Firestore:", error);
        }

        setUser({
          id: firebaseUser.uid,
          name: firebaseUser.displayName || 'User',
          email: firebaseUser.email || '',
          avatar: firebaseUser.photoURL || 'https://www.gravatar.com/avatar/?d=mp',
          isPremium,
          subscriptionPlan,
          expiresAt: expiresAtStr
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    provider.addScope('profile');
    provider.addScope('email');
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign-Out Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
