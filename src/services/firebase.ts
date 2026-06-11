import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Fallback mock config if real config is missing
const mockConfig = {
  apiKey: "mock-key",
  authDomain: "afrominds.firebaseapp.com",
  projectId: "afrominds",
  storageBucket: "afrominds.appspot.com",
  messagingSenderId: "123",
  appId: "1:123:web:abc"
};

// Use a more robust initialization pattern
let app;
try {
  // In AI Studio, the config is often provided via environment or a file.
  // We'll try to use the placeholder logic which the platform often replaces.
  app = getApps().length > 0 ? getApp() : initializeApp(mockConfig);
} catch (error) {
  app = initializeApp(mockConfig);
}

export const db = getFirestore(app);
export const auth = getAuth(app);
export { app };
