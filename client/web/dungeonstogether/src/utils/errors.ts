interface Error {
  code: string;
}

export const PasswordsDoNotMatch: Error = {
  code: "auth/passwords-do-not-match"
}

export function errorHandler(e: any): string {
  switch (e.code) {
    case "auth/email-already-in-use":
      return "Email already in use with another account";
    case "auth/wrong-password":
      return "Incorrect password";
    case "auth/user-not-found":
      return "No user exists with this account. Create an account if you do not have one already";
    case "auth/passwords-do-not-match":
      return "Passwords do not match";
    case "auth/cancelled-popup-request":
      return "Login popup cancelled. Refresh page and try again."
    case "auth/unauthorized-domain":
      return "Error signing in with service. Refresh the page and try again or try again later"
    default:
      return `Unknown error code ${e.code}. Please open a Github issue or report it to administrator`;
  }
}
