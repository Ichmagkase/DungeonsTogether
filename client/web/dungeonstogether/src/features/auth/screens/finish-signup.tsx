import { useState, useEffect } from "react";
import { updateProfile, updatePassword, type User } from "firebase/auth";
import { useNavigate, useSearchParams } from "react-router-dom";
import { errorHandler } from "@/utils/errors";
import { doSignInWithEmailLink, checkIsSignInWithEmailLink } from "@/features/auth/api/auth";
import { useAuth } from "@/context/AuthProvider";

export default function FinishSignup() {
  const auth = useAuth();
  const [displayname, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const email = window.localStorage.getItem('emailForSignIn');
  if (!email) {
    navigate("/auth/signup");
    return;
  }

  useEffect(() => {
    const verifyCode = async () => {
      const oobCode = searchParams.get('oobCode');

      if (!oobCode) {
        navigate('/auth/signup');
        return;
      }

      try {
        const userCredential = await doSignInWithEmailLink(email);
        setUser(userCredential.user);
        console.log("successful authentication: ", user);
      } catch (e) {
        console.error(e);
        setErrorMessage("Link is either invalid or expired");
      }
    }

    verifyCode();
  }, [auth, navigate, searchParams])

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsCreatingAccount(true);
    if (password != confirmPassword) {
      setErrorMessage("Password and password confirmation do not match");
      return;
    }

    console.log("email: ", email);
    console.log(checkIsSignInWithEmailLink());

    if (checkIsSignInWithEmailLink()) {
      if (!user) {
        return;
      }

      try {
        await updatePassword(user, password);
        await updateProfile(user, {
          displayName: displayname
        });

        console.log("Account created and fully configured");
        navigate('/dashboard');
      } catch (e) {
        const message = errorHandler(e);
        setErrorMessage(message);
      }
    }
  }

  return (
    <>
      <h1>Finish Creating Your Account</h1>
      <form onSubmit={onSubmit}>
        <label htmlFor="displayname">
          Enter Display name
        </label>
        <input
          name="displayname"
          required
          value={displayname} onChange={(e) => { setDisplayName(e.target.value) }}
          className="outline"
        />

        <br />

        <label htmlFor="password">
          Enter Password
        </label>
        <input
          name="password"
          type="password"
          autoComplete='password'
          required
          value={password} onChange={(e) => { setPassword(e.target.value) }}
          className="outline"
        />

        <br />

        <label htmlFor="passwordConfirm">
          Confirm Password
        </label>
        <input
          name="passwordConfirm"
          type="password"
          autoComplete='password'
          required
          value={confirmPassword} onChange={(e) => { setConfirmPassword(e.target.value) }}
          className="outline"
        />

        <br />

        <button
          type="submit"
          className="outline"
          disabled={isCreatingAccount}
        >
          Create Account
        </button>

      </form >
      {errorMessage && (
        <span className='text-red-600 font-bold'>{errorMessage}</span>
      )
      }
    </>
  )
}
