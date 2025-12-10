// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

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
const analytics = getAnalytics(app);
