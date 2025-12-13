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
    default:
      return `Unknown error code ${e.code}. Please open a Github issue or report it to administrator`;
  }
}
