import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { checkIsSignInWithEmailLink, doSignInWithEmailLink } from "../api/auth";
import { updatePassword, updateProfile, type User } from "firebase/auth";
import { errorHandler } from "@/utils/errors";
import FormFactory from "@/components/shared/formfactory";
import { FINISH_SIGN_UP_FORM_CONFIG } from "@/forms/auth.configs";

export default function FinishSignup() {
  const auth = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = window.localStorage.getItem('emailForSignIn');
  const [error, setErrorMessage] = useState('');
  const [user, setUser] = useState<User | null>(null);

  // TODO: Consider throwing an error instead and asking the user to go back to login
  if (!email) {
    navigate("/auth/signup");
    return;
  }

  useEffect(() => {
    const verifyCode = async () => {
      const oobCode = searchParams.get('oobCode');

      // TODO: Consider throwing an error isntead and prompting the user to return to login
      if (!oobCode) {
        navigate("/auth/signup");
        return;
      }

      try {
        const userCredential = await doSignInWithEmailLink(email);
        console.log(userCredential.user);
        setUser(userCredential.user);
        console.log(user);
      } catch (e) {
        console.error(e);
        setErrorMessage("Link is either invalid or expired");
      }
    }

    verifyCode()
  }, [auth, navigate, searchParams])

  const onSubmit = async (data: any) => {
    const password = data.password;
    const displayname = data.displayName;
    console.log("MY SECRET MESSAGE");

    if (checkIsSignInWithEmailLink()) {
      // TODO: Use a more helpful error message here
      if (!user) {
        return;
      }

      try {
        await updatePassword(user, password);
        await updateProfile(user, {
          displayName: displayname
        })
        console.log("Account Created");
        navigate('/dashboard');

      } catch (e) {
        const message = errorHandler(e);
        setErrorMessage(message);
      }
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
