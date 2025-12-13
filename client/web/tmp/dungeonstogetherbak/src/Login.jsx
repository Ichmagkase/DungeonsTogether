import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase.js"

function deserializeAndValidateLoginAttempt() {

}

function signUpWithEmailAndPassword(e) {
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {

      // Signed up 
      const user = userCredential.user;
      // ...

    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      // handle error appropriately
    })

}

function authenticateUserEmailPassword(e) {
  e.preventDefault();

  deserializeAndValidateLoginAttempt(e);

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.code;
    })
}

export default function Login() {

  return (
    <form method="post" onSubmit={authenticateUserEmailPassword}

  );
}
