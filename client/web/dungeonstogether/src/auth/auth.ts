import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, GoogleAuthProvider } from "firebase/auth"
import { auth } from "../firebase/firebase"
import { signInWithPopup } from "firebase/auth";

// TODO: Verify passing passwords as strings is safe

export async function doCreateUserWithEmailAndPassword(email: string, password: string) {
  return createUserWithEmailAndPassword(auth, email, password);
};

export async function doSignInWithEmailAndPassword(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password);
};

export async function doSignInWithGoogle() {
  const provider = new GoogleAuthProvider();
  return await signInWithPopup(auth, provider);
};

export function doSignOut() {
  return auth.signOut();
};

export function doPasswordReset(email: string) {
  return sendPasswordResetEmail(auth, email);
};

// Verify email the first time user signs up and if user has MFA enabled 

// export function doSendEmailVerification() {
//   return sendEmailVerification(auth.currentUser, {
//     url: `${window.location.origin}/home`,
//   });
// };

