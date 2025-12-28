import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { checkIsSignInWithEmailLink, doSignInWithEmailLink } from "../api/auth";
import { updatePassword, updateProfile, type User } from "firebase/auth";
import { errorHandler } from "@/utils/errors";
import FormFactory from "@/components/shared/formfactory";
import { FINISH_SIGN_UP_FORM_CONFIG } from "@/forms/auth.configs";
import AddUser from "@/services/server/adduser";

export default function FinishSignup() {
  const auth = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = window.localStorage.getItem('emailForSignIn');
  const [error, setErrorMessage] = useState('');
  const [user, setUser] = useState<User | null>(null);
  // TODO: DELETE BEFORE PUSH
  const link = window.localStorage.getItem("verifyUserLink")
  useEffect(() => {
    console.log("Email: ", email);
    console.log("Link: ", link);

    if (link == null) {
      setErrorMessage("Invalid user session: no authentication link provided. Make sure you are using the same device and browser you requested the link from.");
      console.error("finish-signup.tsx: no link");
      return;
    }

    if (!email) {
      setErrorMessage("Invlaid user session: no email provided. Make sure you are using the same device and browser you requested the link from.");
      console.error("finish-signup.tsx: no email")
      return;
    }

    const verifyCode = async () => {
      const oobCode = searchParams.get('oobCode');

      if (!oobCode) {
        setErrorMessage("Invlaid user session: no code provided.");
        console.error("finish-signup.tsx: no code");
        return;
      }

      try {
        const userCredential = await doSignInWithEmailLink(email, link);
        console.log("User: ", userCredential.user);
        setUser(userCredential.user);
      } catch (e) {
        console.error(e);
        setErrorMessage("Link is either invalid or expired");
      }
    }

    verifyCode()
  }, [email, auth, navigate, searchParams])

  const onSubmit = async (data: any) => {
    const password = data.password;
    const displayname = data.displayName;
    console.log(user)

    if (link == null) {
      setErrorMessage("Invalid user session: no authentication link provided. Make sure you are using the same device and browser you requested the link from.");
      console.error("finish-signup.tsx: no link");
      return;
    }

    if (checkIsSignInWithEmailLink(link)) {
      console.log("logged in");
      if (!user) {
        setErrorMessage("Invalid user session: failed to log in")
        console.error("finish-signup.tsx: no user")
        return;
      }

      try {
        await updatePassword(user, password);
        await updateProfile(user, {
          displayName: displayname
        })
        await AddUser(user.uid)
        console.log("Account Created");
        navigate('/dashboard');

      } catch (e) {
        const message = errorHandler(e);
        setErrorMessage(message);
      }
    } else {
      setErrorMessage("Invalid user session: failed to log in")
      console.error("finish-signup.tsx: no user")
      return;
    }
  }

  return (
    <div>
      <FormFactory
        config={FINISH_SIGN_UP_FORM_CONFIG}
        onSubmit={onSubmit}
      />

      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div>
  )
}
