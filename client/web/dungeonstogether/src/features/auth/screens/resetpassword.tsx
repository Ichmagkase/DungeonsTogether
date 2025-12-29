import FormFactory from "@/components/shared/formfactory";
import { useAuth } from "@/context/AuthProvider";
import { RESET_PASSWORD_FORM_CONFIG } from "@/forms/auth.configs";
import { errorHandler } from "@/utils/errors";
import { updatePassword, type User } from "firebase/auth";
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { doSignInWithEmailLink } from "@/services/firebase/firebase-auth-api";

export default function ResetPassword() {
  const auth = useAuth();
  const searchParams = useSearchParams();
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const link = window.localStorage.getItem("verifyUserLink");
    window.localStorage.removeItem("verifyUserLink");
    const email = window.localStorage.getItem('emailForSignIn');
    window.localStorage.removeItem('emailForSignIn');

    const verifyCode = async () => {
      if (!email) {
        setError("Session expired. Please use the same device/browser you requested the link from.");
        return;
      }

      if (link == null) {
        setError("Invalid session. Please use the same device/browser you requested the link from.")
        return;
      }

      try {
        const userCredential = await doSignInWithEmailLink(email, link);
        setUser(userCredential.user);
      } catch (e) {
        console.error(e);
        setError("Link is either invalid or expired");
      }
    };

    verifyCode();
  }, [auth, navigate, searchParams])

  const onSubmit = async (data: any) => {
    if (!user) {
      // this happens if the user was not logged in properly
      console.error("Error: Null user on ResetPassword")
      setError("Invalid user session: No sign in");
      return;
    }

    try {
      const password = data.password;
      if (password == null) {
        console.error("Error: Null password on ResetPassword");
        setError("Invalid user session: Please use the same device and browser as you requested the code from")
        return;
      }
      await updatePassword(user, password);
      navigate("/dashboard")
    } catch (e) {
      console.log(e);
      const message = errorHandler(e);
      setError(message);
      return;
    }
  }

  return (
    <div>
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
      <FormFactory config={RESET_PASSWORD_FORM_CONFIG} onSubmit={onSubmit} />
    </div>
  )
}
