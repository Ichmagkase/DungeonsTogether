import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithEmailLink,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  checkActionCode
} from "firebase/auth"
import { auth } from "@/services/firebase/firebase"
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

export function doSendSignInLinkToEmail(email: string, link: string) {
  const actionCodeSettings = {
    url: link,
    handleCodeInApp: true,
  }

  return sendSignInLinkToEmail(auth, email, actionCodeSettings);
}

export function doSignInWithEmailLink(email: string) {
  return signInWithEmailLink(auth, email, window.location.href);
}


export function checkIsSignInWithEmailLink() {
  return isSignInWithEmailLink(auth, window.location.href);
}

export function doCheckActionCode(oobCode: string) {
  return checkActionCode(auth, oobCode);
}


// Verify email the first time user signs up and if user has MFA enabled 

// export function doSendEmailVerification() {
//   return sendEmailVerification(auth.currentUser, {
//     url: `${window.location.origin}/home`,
//   });
// };

