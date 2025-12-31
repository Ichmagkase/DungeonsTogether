// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth"
import { firebaseConfig } from "./config.ts"

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

if (import.meta.env.MODE == 'development') {
  connectAuthEmulator(auth, 'http://localhost:9099');
}

