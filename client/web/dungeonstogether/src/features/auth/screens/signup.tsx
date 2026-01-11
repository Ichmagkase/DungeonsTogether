import FormFactory from "@/components/shared/formfactory"
import { SIGN_UP_FORM_CONFIG } from "@/forms/auth.configs"
import { doSendSignInLinkToEmail } from "@/services/firebase/firebase-auth-api";
import { errorHandler } from "@/utils/errors";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignUp() {
  const [error, setError] = useState('');
  const [emailLinkSent, setEmailLinkSent] = useState(false);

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

  if (!emailLinkSent) {
    return (
      <div className="space-y-6">
        <div className="text-white text-center">
          <h1>Verify Email</h1>
        </div>
        <div>
          {!error && (
            <>
              <FormFactory
                config={SIGN_UP_FORM_CONFIG}
                onSubmit={onSubmit}
              />

              <Link to="/auth/login" className="text-white underline">Return to login</Link>
            </>
          )}
          {error && (
            <span className='text-red-600 font-bold'>{error}</span>
          )}
        </div>

      </div>
    )
  } else {
    return (
      <div>
        {!error && (
          <div className="text-white">
            <h1>Email Link Sent</h1>
            <Link to="/auth/login" className="underline">
              Return to login
            </Link>
          </div>
        )}
        {error && (
          <span className='text-red-600 font-bold'>{error}</span>
        )}
      </div>
    )
  }
}
