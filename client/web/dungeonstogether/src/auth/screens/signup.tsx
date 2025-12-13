import { doCreateUserWithEmailAndPassword, doSignInWithEmailAndPassword, doSignInWithGoogle } from "../auth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { errorHandler, PasswordsDoNotMatch } from "../errors.ts"

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayname, setDisplayName] = useState('');
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  // const [error, setError] = useState(null);

  const validateAndCreateAccount = async (e: React.FormEvent<HTMLFormElement>) => {
    // This line is very important. VERY important. It will not redirect the user if it is not there.
    e.preventDefault();
    if (confirmPassword != password) {
      const error = errorHandler(PasswordsDoNotMatch);
      setErrorMessage(error);
    } else {
      setIsCreatingAccount(true);
      try {
        await doCreateUserWithEmailAndPassword(email, password);
        navigate("/dashboard");
      } catch (e: any) {
        const error = errorHandler(e);
        setErrorMessage(error);
      }
      setIsCreatingAccount(false);
    }
  }

  // Sign in using Google for authentication then redirect to dashboard as logged in user 
  const onGoogleSignIn = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    try {
      const thisUser = await doSignInWithGoogle();
      navigate('/dashboard')
    } catch (e: any) {
      const message = errorHandler(e);
      setErrorMessage(message);
    }
  }

  return (
    <>
      <form method="" onSubmit={validateAndCreateAccount}>
        <label htmlFor="email">
          Enter Email
        </label>
        <input
          name="email"
          type="email"
          autoComplete='email'
          required
          value={email} onChange={(e) => { setEmail(e.target.value) }}
          className="outline"
        />

        <br />

        <label htmlFor="displayname">
          Enter Display name
        </label>
        <input
          name="displayname"
          required
          value={displayname} onChange={(e) => { setDisplayName(e.target.value) }}
          className="outline"
        />

        <br />

        <label htmlFor="password">
          Enter Password
        </label>
        <input
          name="password"
          type="password"
          autoComplete='password'
          required
          value={password} onChange={(e) => { setPassword(e.target.value) }}
          className="outline"
        />

        <br />

        <label htmlFor="passwordConfirm">
          Confirm Password
        </label>
        <input
          name="passwordConfirm"
          type="password"
          autoComplete='password'
          required
          value={confirmPassword} onChange={(e) => { setConfirmPassword(e.target.value) }}
          className="outline"
        />

        <br />

        <button
          type="submit"
          disabled={isCreatingAccount}
          className="outline"
        >
          Create Account
        </button>
      </form>
      {errorMessage && (
        <span className='text-red-600 font-bold'>{errorMessage}</span>
      )}
      <br />
      <button
        type="button"
        onClick={onGoogleSignIn}
        className="outline"
      >
        Sign up with Google
      </button>
    </>
  )
} 
