import FormFactory from "@/components/shared/formfactory";
import { LOGIN_FORM_CONFIG } from "@/forms/auth.configs";
import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useNavigate, Link } from "react-router-dom";
import { errorHandler } from "@/utils/errors";
import { doSignInWithEmailAndPassword, doSignInWithGoogle } from "@/services/firebase/firebase-auth-api";

export default function Login() {
  const [error, setError] = useState("");
  const user = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      const email = data.email
      const password = data.password
      if (email == null || password == null) {
        console.error("Error: Null email or password on login")
        setError("Invalid user session: Please use the same device and browser as you requested the code from")
        return;
      }

      const thisUser = await doSignInWithEmailAndPassword(email, password)
      user.currentUser = thisUser.user;
      user.loading = false;
      user.userLoggedIn = true;
      navigate('/dashboard');
    } catch (e: any) {
      console.log(e.code);
      const error = errorHandler(e);
      setError(error);
      return;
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
      setError(message);
      return;
    }
  }

  return (
    <div>
      {!error && (
        <>
          <FormFactory
            config={LOGIN_FORM_CONFIG}
            onSubmit={onSubmit}
          />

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
        </>
      )}
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div>
  )
}
