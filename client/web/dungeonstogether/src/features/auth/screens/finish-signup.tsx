import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { doSignInWithEmailLink, doUpdatePassword, doUpdateProfile } from "@/services/firebase/firebase-auth-api";
import { errorHandler } from "@/utils/errors";
import FormFactory from "@/components/shared/formfactory";
import { FINISH_SIGN_UP_FORM_CONFIG } from "@/forms/auth.configs";
import AddUser from "@/services/server/adduser";
import type { User } from "firebase/auth";

export default function FinishSignup() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState('');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const email = window.localStorage.getItem("emailForSignIn");
    const link = window.localStorage.getItem("verifyUserLink"); // ? window.localStorage.getItem("verifyUserLink") : window.location.href;

    if (link == null) {
      // Link was never set by the AuthActionHandler component in this browser or device. It was either bypassed or never routed to, thus causing an invalid session
      console.error("finish-signup.tsx: no link. Using current link");
      return;
    }

    if (!email) {
      // Email was never set by the SignUp component in this browser or device. The user never submitted /auth/signup
      setError("Invlaid user session: no email provided. Make sure you are using the same device and browser you requested the link from.");
      console.error("finish-signup.tsx: no email")
      return;
    }

    const verifyCode = async () => {
      const oobCode = searchParams.get('oobCode');

      if (!oobCode) {
        // The only way there would be no oobCode is if there was either not one set by firebase,
        setError("Invlaid user session: no code provided.");
        console.error("finish-signup.tsx: no code");
        return;
      }

      try {
        console.log(email, link);
        const userCredential = await doSignInWithEmailLink(email, link);
        // TODO: Check if user account exists here
        console.log("User credential:", userCredential);
        setUser(userCredential.user);
        if (user?.displayName != null || user?.displayName != undefined) {
          setError("User already exists. Return to login and log in.");
          console.error("Account already exists");
          return;
        }
        window.localStorage.removeItem("emailForSignIn");
        window.localStorage.removeItem("verifyUserLink");
      } catch (e) {
        // The email was not a cryptoggraphic match with the url, 
        // or the code was invalid or expired. 
        console.error(e);
        setError("Link is either invalid or expired");
      }
    }

    verifyCode()
  }, [navigate, searchParams])

  const onSubmit = async (data: any) => {
    if (!user) {
      setError("Invalid user session: failed to log in")
      console.error("finish-signup.tsx: no user")
      return;
    }

    try {
      const password = data.password;
      const displayname = data.displayName;

      if (password == null || displayname == null) {
        setError("No password or display name were submitted")
        console.error("finish-signup.tsx: no displayname or password")
        return;
      }

      await doUpdatePassword(user, password);
      await doUpdateProfile(user, {
        displayName: displayname
      });
      await AddUser(user.uid);
      navigate('/dashboard');
    } catch (e) {
      const message = errorHandler(e);
      setError(message);
    }
  }

  return (
    <div>
      {!error && (
        <FormFactory
          config={FINISH_SIGN_UP_FORM_CONFIG}
          onSubmit={onSubmit}
        />
      )}
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div>
  )
}
