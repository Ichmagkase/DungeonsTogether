import FormFactory from "@/components/shared/formfactory"
import { SIGN_UP_FORM_CONFIG } from "@/forms/auth.configs"
import { doSendSignInLinkToEmail } from "../api/auth";
import { errorHandler } from "@/utils/errors";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const [errorMessage, setErrorMessage] = useState('');
  const [emailLinkSent, setEmailLinkSent] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    const email = data.email;

    try {
      if (import.meta.env.DEV) {
        doSendSignInLinkToEmail(email, "http://localhost:5173/auth/finish-signup");
      } else {
        doSendSignInLinkToEmail(email, "https://dungeonstogether.web.app/auth/finish-signup");
      }
      window.localStorage.setItem('emailForSignIn', email);
      setEmailLinkSent(true);
    } catch (e) {
      console.error(e);
      const message = errorHandler(e);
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
      <div>
        <FormFactory
          config={SIGN_UP_FORM_CONFIG}
          onSubmit={onSubmit}
        />
        {errorMessage && (
          <span className='text-red-600 font-bold'>{errorMessage}</span>
        )}
        <button
          type="button"
          onClick={onGoogleSignIn}
          className="outline"
        >
          Sign up with Google
        </button>
      </div>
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
