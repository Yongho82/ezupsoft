
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, onSnapshot } from 'firebase/firestore';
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
    let unsubscribeDoc: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      if (unsubscribeDoc) {
        unsubscribeDoc();
        unsubscribeDoc = null;
      }

      if (firebaseUser) {
        setIsLoading(true);
        const userDocRef = doc(db, "users", firebaseUser.uid);

        unsubscribeDoc = onSnapshot(userDocRef, (docSnap) => {
          let isPremium = false;
          let subscriptionPlan = 'free';
          let expiresAtStr: string | null = null;

          if (docSnap.exists()) {
            const data = docSnap.data();
            subscriptionPlan = data.subscriptionPlan || 'free';
            
            let isValidExpiry = false;
            if (data.expiresAt) {
              const expDate = data.expiresAt.toDate ? data.expiresAt.toDate() : new Date(data.expiresAt);
              isValidExpiry = expDate.getTime() > Date.now();
              expiresAtStr = expDate.toLocaleDateString();
            }

            const hasActivePlan = subscriptionPlan === 'annual' || subscriptionPlan === 'monthly' || subscriptionPlan === 'lifetime';
            const isManualPremium = data.isPremium === true || data.isPremium === 'true';

            // 만료일이 남아있거나, 평생권이거나, 명시적으로 isPremium이 true인 경우 프리미엄(PRO)으로 인정
            isPremium = isValidExpiry || subscriptionPlan === 'lifetime' || (isManualPremium && (data.expiresAt ? isValidExpiry : true));
            
            if (isPremium && subscriptionPlan === 'free') {
              subscriptionPlan = 'annual';
            }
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
          setIsLoading(false);
        }, (error) => {
          console.error("Failed to subscribe user premium info from Firestore:", error);
          setUser({
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'User',
            email: firebaseUser.email || '',
            avatar: firebaseUser.photoURL || 'https://www.gravatar.com/avatar/?d=mp',
            isPremium: false,
            subscriptionPlan: 'free',
            expiresAt: null
          });
          setIsLoading(false);
        });
      } else {
        setUser(null);
        setIsLoading(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeDoc) unsubscribeDoc();
    };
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
