import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  User as FirebaseUser,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { auth, db } from '../services/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface AuthContextType {
  user: FirebaseUser | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, name: string) => Promise<void>;
  loginAsTrainer: (passcode: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Ensure user document exists in Firestore
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        try {
          const userDoc = await getDoc(userDocRef);
          
          if (!userDoc.exists()) {
            await setDoc(userDocRef, {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || 'Afrominds Learner',
              email: firebaseUser.email,
              photoURL: firebaseUser.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${firebaseUser.uid}`,
              greencoins: 1000, // Welcome bonus
              skills: [],
              interests: [],
              headline: "New Afrominds Member",
              createdAt: new Date()
            });
          }
        } catch (e) {
          console.log("Firestore error or mock database skipped:", e);
        }
      }
      setUser(firebaseUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    // If we're in AI Studio and Firebase isn't fully set up, provide a demo bypass
    const isMock = auth.config.apiKey === 'mock-key';
    
    if (isMock) {
      console.log("Demo mode: Signing in with mock user...");
      setLoading(true);
      setTimeout(() => {
        const mockUser = {
          uid: 'mock-user-123',
          displayName: 'Afrominds Pioneer',
          email: 'pioneer@afrominds.af',
          photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pioneer',
          emailVerified: true
        } as any;
        setUser(mockUser);
        setLoading(false);
      }, 1000);
      return;
    }

    const provider = new GoogleAuthProvider();
    console.log("Initiating Google Sign-In...");
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Sign-in successful:", result.user.email);
    } catch (error: any) {
      console.error("Auth Error Code:", error.code);
      console.error("Auth Error Message:", error.message);
      if (error.code === 'auth/popup-blocked') {
        alert("Sign-in popup was blocked. Please allow popups for this site.");
      } else if (error.code === 'auth/configuration-not-found') {
        alert("Firebase is not fully configured. Please ensure you have accepted the Firebase terms in the setup UI.");
      }
    }
  };

  const signInWithEmail = async (email: string, pass: string) => {
    const isMock = auth.config.apiKey === 'mock-key';
    if (isMock) {
      setLoading(true);
      setTimeout(() => {
        const mockUser = {
          uid: 'mock-user-email',
          displayName: email.split('@')[0],
          email: email,
          photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          emailVerified: true
        } as any;
        setUser(mockUser);
        setLoading(false);
      }, 1000);
      return;
    }

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (error: any) {
      setLoading(false);
      alert(error.message || "Login failed. Check your credentials.");
      throw error;
    }
  };

  const signUpWithEmail = async (email: string, pass: string, name: string) => {
    const isMock = auth.config.apiKey === 'mock-key';
    if (isMock) {
      setLoading(true);
      setTimeout(() => {
        const mockUser = {
          uid: 'mock-user-' + Math.random().toString(36).substr(2, 9),
          displayName: name,
          email: email,
          photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
          emailVerified: true
        } as any;
        setUser(mockUser);
        setLoading(false);
      }, 1000);
      return;
    }

    try {
      setLoading(true);
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      if (userCredential.user) {
        await updateProfile(userCredential.user, { displayName: name });
      }
    } catch (error: any) {
      setLoading(false);
      alert(error.message || "Sign-up failed.");
      throw error;
    }
  };

  const loginAsTrainer = async (passcode: string) => {
    if (passcode === "AFRO-MASTER-2026") {
      setLoading(true);
      setTimeout(() => {
        const mockTrainer = {
          uid: 'trainer-master',
          displayName: 'Master Trainer (Accredited)',
          email: 'trainer@afrominds.com',
          photoURL: 'https://images.unsplash.com/photo-1590086782957-93c06ef217b4?q=80&w=200&h=200&fit=crop', // Professional male/female portrait representation
          emailVerified: true
        } as any;
        setUser(mockTrainer);
        localStorage.setItem("afrominds_is_trainer", "true");
        setLoading(false);
      }, 500);
    } else {
      throw new Error("Invalid institutional passkey. Authority rejected.");
    }
  };

  const logout = () => {
    localStorage.removeItem("afrominds_is_trainer");
    if (auth.config.apiKey === 'mock-key') {
      setUser(null);
      return Promise.resolve();
    }
    return signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signInWithEmail, signUpWithEmail, loginAsTrainer, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
