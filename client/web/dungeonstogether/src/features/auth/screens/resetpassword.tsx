import FormFactory from "@/components/shared/formfactory";
import { useAuth } from "@/context/AuthProvider";
import { RESET_PASSWORD_FORM_CONFIG } from "@/forms/auth.configs";
import { errorHandler } from "@/utils/errors";
import { updatePassword, type User } from "firebase/auth";
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { doSignInWithEmailLink } from "../api/auth";

export default function ResetPassword() {
  const auth = useAuth();
  const searchParams = useSearchParams();
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const email = window.localStorage.getItem('emailForSignIn');

  useEffect(() => {
    const verifyCode = async () => {
      if (!email) {
        setError("Session expired. Please use the same device/browser you requested the link from.");
        return;
      }

      const link = window.localStorage.getItem("verifyUserLink")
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
    const password = data.password;

    // TODO: add a more helpful error message here
    if (!user) {
      setError("Invalid user session");
      return;
    }

    try {
      await updatePassword(user, password);
      window.localStorage.removeItem('emailForSignIn');
      navigate("/dashboard")
    } catch (e) {
      console.log(e);
      const message = errorHandler(e);
      setError(message);
    }
  }

  return (
    <div>
      <FormFactory config={RESET_PASSWORD_FORM_CONFIG} onSubmit={onSubmit} />
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div>
  )
}
