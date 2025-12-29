import FormFactory from "@/components/shared/formfactory"
import { SIGN_UP_FORM_CONFIG } from "@/forms/auth.configs"
import { doSendSignInLinkToEmail } from "@/services/firebase/firebase-auth-api";
import { errorHandler } from "@/utils/errors";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const [error, setError] = useState('');
  const [emailLinkSent, setEmailLinkSent] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      const email = data.email;
      if (email == null) {
        console.error("signup.tsx: null email")
        setError("Invalid form submission: Email not provided");
        return;
      }
      const clientPrefix = import.meta.env.VITE_CLIENT_PREFIX;
      if (clientPrefix == null) {
        console.error("signup.tsx: client prefix not defined");
        setError("Error: Bad environment. Contact administrator");
        return;
      }
      doSendSignInLinkToEmail(email, clientPrefix + "/auth/auth-action-handler"); // DEBUG: originally /auth/finish-signup
      window.localStorage.setItem('emailForSignIn', email);
      setEmailLinkSent(true);
    } catch (e) {
      console.error(e);
      const message = errorHandler(e);
      setError(message);
    }
  }

  // Sign in using Google for authentication then redirect to dashboard as logged in user 
  // TODO: Implement this
  const onGoogleSignIn = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    try {
      // const thisUser = await doSignInWithGoogle();
      navigate('/dashboard')
    } catch (e: any) {
      const message = errorHandler(e);
      setError(message);
    }
  }

  if (!emailLinkSent) {
    return (
      <div>
        {!error && (
          <>
            <FormFactory
              config={SIGN_UP_FORM_CONFIG}
              onSubmit={onSubmit}
            />
            <button
              type="button"
              onClick={onGoogleSignIn}
              className="outline"
            >
              Sign up with Google
            </button>
          </>
        )}
        {error && (
          <span className='text-red-600 font-bold'>{error}</span>
        )}
      </div>
    )
  } else {
    return (
      <div>
        {!error && (
          <>
            <h1>Email Link Sent</h1>
            <Link to="/auth/login" className="outline">
              Return to login
            </Link>
          </>
        )}
        {error && (
          <span className='text-red-600 font-bold'>{error}</span>
        )}
      </div>
    )
  }
}
