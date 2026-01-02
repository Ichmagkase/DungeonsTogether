import FormFactory from "@/components/shared/formfactory";
import { LOGIN_FORM_CONFIG } from "@/forms/auth.configs";
import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useNavigate, Link } from "react-router-dom";
import { errorHandler } from "@/utils/errors";
import { doSignInWithEmailAndPassword, doSignInWithGoogle } from "@/services/firebase/firebase-auth-api";
import { FcGoogle } from 'react-icons/fc';
import AddUser from "@/services/server/adduser";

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

      const thisUser = await doSignInWithEmailAndPassword(email, password);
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
      const token = await thisUser.user.getIdToken();
      await AddUser(token)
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
        <div>
          <FormFactory
            config={LOGIN_FORM_CONFIG}
            onSubmit={onSubmit}
          />
          <br />
          <div className="flex justify-center gap-5">
            <Link to="/auth/signup" className="text-white underline">Sign up</Link>
            <Link to="/auth/forgot-password" className="text-white underline">Forgot Password</Link>
          </div>
          <div className="flex justify-center" >
            <button
              type="button"
              onClick={onGoogleSignIn}
              className="border-(--theme-hl3) border-2 rounded-3xl mt-5 outline bg-(--theme-hl2) p-2"
            >
              {/* {isSigningIn ? 'Signing in ...' : "Sign in with Google"} */}

              <FcGoogle size={30} />
            </button >


          </div>
        </div>
      )
      }
      {
        error && (
          <span className='text-red-600 font-bold'>{error}</span>
        )
      }
    </div >
  )
}
