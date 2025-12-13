// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, EmailAuthProvider, GoogleAuthProvider } from "firebase/auth"

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCSOIVi4jV-vXTy2wGj_51Nj0xYqpHhIn4",
  authDomain: "dungeonstogether.firebaseapp.com",
  projectId: "dungeonstogether",
  storageBucket: "dungeonstogether.firebasestorage.app",
  messagingSenderId: "573795966774",
  appId: "1:573795966774:web:05cbaf70ac059dc2d55d97",
  measurementId: "G-0TKTG5JEEN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Authenticate to emulator in development  
if (import.meta.env.MODE === "development") {
  connectAuthEmulator(auth, "http://localhost:9099");
}

// export const uiConfig = {
//   signInOptions: [
//     {
//       provider: EmailAuthProvider.PROVIDER_ID,
//       disableSignUp: {
//         status: false
//       }
//     },
//     GoogleAuthProvider.PROVIDER_ID
//   ],
// };
// other config options...

