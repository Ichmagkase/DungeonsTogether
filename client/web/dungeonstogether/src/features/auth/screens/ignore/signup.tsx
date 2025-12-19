import { doSendSignInLinkToEmail } from "@/features/auth/api/auth";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { errorHandler } from "@/utils/errors"

const emailLink = 'https://localhost:5173/auth/finish-signup';

export default function SignUp() {
  const [emailLinkSent, setEmailLinkSent] = useState(false);
  const [email, setEmail] = useState('');
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const validateAndCreateAccount = async (e: React.FormEvent<HTMLFormElement>) => {
    // This line is very important. VERY important. It will not redirect the user if it is not there.
    e.preventDefault();
    setIsCreatingAccount(true);
    try {
      doSendSignInLinkToEmail(email, emailLink);
      window.localStorage.setItem('emailForSignIn', email);
      setEmailLinkSent(true);

    } catch (e) {
      const message = errorHandler(e)
      setErrorMessage(message);
    }
  }

  // Sign in using Google for authentication then redirect to dashboard as logged in user 
  const onGoogleSignIn = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    try {
      // const thisUser = await doSignInWithGoogle();
      navigate('/dashboard')
    } catch (e: any) {
      const message = errorHandler(e);
      setErrorMessage(message);
    }
  }

  if (!emailLinkSent) {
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

          <button
            type="submit"
            disabled={isCreatingAccount}
            className="outline"
          >
            Verify email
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
  } else {
    return (
      <>
        <h1>Email Link Sent</h1>
        <Link to="/auth/login" className="outline">
          Return to login
        </Link>
      </>
    )
  }
} 
