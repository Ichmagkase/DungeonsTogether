import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailLink,
  sendSignInLinkToEmail,
  signInWithPopup,
  onAuthStateChanged,
  type UserCredential,
  type Unsubscribe,
  type User,
  updatePassword,
  updateProfile,
  signOut
} from "firebase/auth"
// this is auth directly from firebase auth for this application,
// which is also provided by the context
import { auth } from "@/services/firebase/firebase"

/**
 * Update a user's password stored in Firebase Auth 
 * @param { User } user - User who will have their password updated
 * @param { string } newPassword - New password for the user
 */
export async function doUpdatePassword(user: User, newPassword: string): Promise<void> {
  return updatePassword(user, newPassword)
}

/**
 * Update a user's profile stored in Firebase auth
 * @param { User } user - User who will have their profile updated
 * @param { { displayName?: string | null; photoURL?: string | null; } }
 *  profile - The user's display name and photoURL to update
 */
export async function doUpdateProfile(user: User, { displayName,
  photoURL }: {
    displayName?: string | null;
    photoURL?: string | null;
  }): Promise<void> {
  return updateProfile(user, { displayName, photoURL });
}

/**
 * Subscribe to authentication changes from Firebase
 * @param { any } doFunction - Callback/cleanup function on auth state change
 */
export function doOnAuthStateChanged(doFunction: any): Unsubscribe {
  return onAuthStateChanged(auth, doFunction);
}

export async function doSignOut() {
  await signOut(auth);
  console.log("Sign out");
}

/**
 * Sign in a user with an email and password
 * @param { string } email - The user's email
 * @param { string } password - The user's password
 */
export async function doSignInWithEmailAndPassword(email: string, password: string): Promise<UserCredential> {
  return await signInWithEmailAndPassword(auth, email, password);
};

/**
 * Sign in a user using Google OAuth.
 *
 * Creates and displays the popup for the user to authenticate with
 */
export async function doSignInWithGoogle(): Promise<UserCredential> {
  const provider = new GoogleAuthProvider();
  return await signInWithPopup(auth, provider);
};

/**
 * Sends a sign in link to the user's email
 * @param { string } email - The email to send to 
 * @param { string } link - The link the user will be redirected to
 */
export async function doSendSignInLinkToEmail(email: string, link: string): Promise<void> {
  const actionCodeSettings = {
    url: link,
    handleCodeInApp: true,
  }
  return await sendSignInLinkToEmail(auth, email, actionCodeSettings);
}

/**
 * Signs a user in using the email link
 * @param { string } email - User's email to sign in
 * @param { string } link - Email link that was sent
 * 
 * Email is not stored in the link for security reasons,
 * so the email must be passed separate from the link. 
 * The oobCode in the link is cryptographically linked 
 * to the email by Firebase, so it cannot be spoofed:
 * https://firebase.google.com/docs/auth/web/email-link-auth#complete_sign_in_with_the_email_link
 */
export async function doSignInWithEmailLink(email: string, link: string): Promise<UserCredential> {
  return await signInWithEmailLink(auth, email, link);
}

// UNUSED
// export function checkIsSignInWithEmailLink(link: string): boolean {
//   return isSignInWithEmailLink(auth, link);
// }
// export function doSignOut() {
//   return auth.signOut();
// };
// export function doPasswordReset(email: string) {
//   return sendPasswordResetEmail(auth, email);
// };
// export function doCheckActionCode(oobCode: string) {
//   return checkActionCode(auth, oobCode);
// }
// export async function doCreateUserWithEmailAndPassword(email: string, password: string) {
//   return createUserWithEmailAndPassword(auth, email, password);
// };
