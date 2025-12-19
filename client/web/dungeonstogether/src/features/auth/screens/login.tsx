import FormFactory from "@/components/shared/formfactory";
import { LOGIN_FORM_CONFIG } from "@/forms/auth.configs";
import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useNavigate, Link } from "react-router-dom";
import { errorHandler } from "@/utils/errors";
import { doSignInWithEmailAndPassword, doSignInWithGoogle } from "@/features/auth/api/auth";

export default function Login() {
  const [error, setErrorMessage] = useState("");
  const user = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    const email = data.email
    const password = data.password
    console.log("MY SECRET MESSAGE");

    try {
      const thisUser = await doSignInWithEmailAndPassword(email, password)
      user.currentUser = thisUser.user;
      user.loading = false;
      user.userLoggedIn = true;
      navigate('/dashboard');
    } catch (e: any) {
      console.log(e.code);
      const error = errorHandler(e);
      setErrorMessage(error);
    }
  }

  // Sign in using Google for authentication then redirect to dashboard as logged in user 
  const onGoogleSignIn = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    try {
      const thisUser = await doSignInWithGoogle();
      user.currentUser = thisUser.user;
      user.loading = false;
      user.userLoggedIn = true;
      navigate('/dashboard')
    } catch (e: any) {
      const message = errorHandler(e);
      setErrorMessage(message);
    }
  }

  return (
    <div>
      <FormFactory
        config={LOGIN_FORM_CONFIG}
        onSubmit={onSubmit}
      />

      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}

      <Link to="/auth/signup" className="border">Sign up</Link>
      <Link to="/auth/forgot-password" className="border">Forgot Password</Link>

      <button
        type="button"
        onClick={onGoogleSignIn}
        // disabled={isSigningIn}
        className="outline"
      >
        {/* {isSigningIn ? 'Signing in ...' : "Sign in with Google"} */}
        Sign in with Google
      </button >

    </div>
  )
}
