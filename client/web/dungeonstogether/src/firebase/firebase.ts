// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, EmailAuthProvider, GoogleAuthProvider } from "firebase/auth"
import { firebaseConfig } from "./config.ts"

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Authenticate to emulator in development
if (import.meta.env.MODE === "development") {
  connectAuthEmulator(auth, "http://localhost:9099");
}

