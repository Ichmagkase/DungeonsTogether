import { doSignInWithEmailAndPassword, doSignInWithGoogle } from "@/features/auth/api/auth";
import { useAuth } from "@/context/AuthProvider";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { errorHandler } from "@/utils/errors";

/**
 * Provide the login page and authenticate user
 */
export default function Login() {
  const navigate = useNavigate();
  const user = useAuth();
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSigningIn, setIsSigningIn] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!isSigningIn) {
      setIsSigningIn(true)
      try {
        const thisUser = await doSignInWithEmailAndPassword(email, password)
        user.currentUser = thisUser.user;
        user.loading = false;
        user.userLoggedIn = true;
        navigate('/dashboard');
      } catch (e: any) {
        const error = errorHandler(e);
        setErrorMessage(error);
      }

      setIsSigningIn(false)
    }
  }

  // Sign in using Google for authentication then redirect to dashboard as logged in user 
  const onGoogleSignIn = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    console.log("Attemping to Sign in with Google");
    console.log(!isSigningIn);
    if (!isSigningIn) {
      setIsSigningIn(true);

      try {
        const thisUser = await doSignInWithGoogle();
        user.currentUser = thisUser.user;
        user.loading = false;
        user.userLoggedIn = true;
        navigate('/dashboard')
      } catch (e: any) {
        const message = errorHandler(e);
        setErrorMessage(message);
      }
    }
  }

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="space-y-5"
      >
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

        <label htmlFor="password">
          Enter Password:
        </label>
        <input
          name="password"
          type="password"
          autoComplete='current-password'
          required
          value={password} onChange={(e) => { setPassword(e.target.value) }}
          className="outline"
        />

        {errorMessage && (
          <span className='text-red-600 font-bold'>{errorMessage}</span>
        )}

        <br />

        <button
          type="submit"
          disabled={isSigningIn}
          className="outline"
        >
          {isSigningIn ? 'Signing In...' : 'Sign In'}
        </button>

        <br />

        <Link to="/auth/signup" className="border">Sign up</Link>

      </form >
      <br />
      <Link to="/auth/forgot-password" className="border">Forgot Password</Link>
      <br />
      <button
        type="button"
        onClick={onGoogleSignIn}
        disabled={isSigningIn}
        className="outline"
      >
        {isSigningIn ? 'Signing in ...' : "Sign in with Google"}
      </button >

    </>
  );
}
