import FormFactory from "@/components/shared/formfactory";
import { FORGOT_PASSWORD_FORM_CONFIG } from "@/forms/auth.configs";
import { doSendSignInLinkToEmail } from "@/services/firebase/firebase-auth-api";
import { useState } from "react";
import { Link } from "react-router-dom";
import { errorHandler } from "@/utils/errors";

export default function ForgotPassword() {
  const [submitted, setSubmit] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('')

  const onSubmit = (data: any) => {
    try {
      const email = data.email;
      if (email == null) {
        console.error("Error: Null email on forgot password")
        setError("Invalid user session: Please use the same device and browser as you requested the code from")
        return;
      }

      setEmail(email);

      window.localStorage.setItem('emailForSignIn', email);
      const clientPrefix = import.meta.env.VITE_CLIENT_PREFIX;
      if (clientPrefix == null) {
        console.error("forgotpassword.tsx: CLIENT_PREFIX not defined");
        setError("Error: Bad environment. Contact administrator");
        return;
      }
      doSendSignInLinkToEmail(email, clientPrefix + "/auth/reset-password");
      setSubmit(true);
    } catch (e) {
      console.error(e);
      const message = errorHandler(e);
      setError(message);
      return;
    }
  }

  if (submitted) {
    return (
      <div>
        {!error && (
          <>
            <p>A password reset link has been sent to {email}. You may close this page or return to login</p>
            <Link to="/auth/login">Return to login</Link>
          </>
        )}
        {error && (
          <span className='text-red-600 font-bold'>{error}</span>
        )}
      </div>
    )
  }

  // You can't possibly mess this part up, but wrap it just in case.
  return (
    <div>
      {!error && (
        <>
          <FormFactory config={FORGOT_PASSWORD_FORM_CONFIG} onSubmit={onSubmit} />
          <Link to="/auth/login" className="text-white underline">Return to login</Link>
        </>
      )}
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div>
  )
}
