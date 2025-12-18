import { updatePassword, type User } from "firebase/auth"
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useNavigate, useSearchParams } from "react-router-dom";
import { errorHandler } from "@/utils/errors";
import { doSignInWithEmailLink } from "@/features/auth/api/auth";

export default function ResetPassword() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const email = window.localStorage.getItem('emailForSignIn');

  if (!email) {
    return <p>Session has expired. Try logging in and resetting password again</p>
  }

  useEffect(() => {
    const verifyCode = async () => {
      const oobCode = searchParams.get('oobCode');

      if (!oobCode) {
        navigate('/auth/signup');
        return;
      }

      if (!email) {
        setErrorMessage("Session expired. Please use the same device/browser you requested the link from.");
        setIsLoading(false);
        return;
      }

      try {
        const result = await doSignInWithEmailLink(email);
        setUser(result.user);
      } catch (e) {
        console.error(e);
        setErrorMessage("Link is either invalid or expired");
      } finally {
        setIsLoading(false);
      }
    };

    verifyCode();
  }, [auth, navigate, searchParams])

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password != confirmPassword) {
      setErrorMessage("Password and password confirmation do not match");
      return;
    }
    if (!user) {
      setErrorMessage("Invalid auth session");
      return;
    }
    console.log("checkpoint1");

    try {
      await updatePassword(user, password);
      window.localStorage.removeItem('emailForSignIn')
      navigate("/dashboard");
    } catch (e) {
      const message = errorHandler(e);
      setErrorMessage(message);
    }
  }
  // 1. If we are still checking the link, show a loader
  if (isLoading) {
    return <p>Verifying link...</p>;
  }

  // 2. If we finished loading but have no user (error happened), show error
  if (!user) {
    return (
      <div className="text-center">
        <p className="text-red-600 font-bold mb-4">{errorMessage || "Authentication failed"}</p>
        <button onClick={() => navigate('/auth/login')}>Go to Login</button>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={onSubmit}>
        <label htmlFor="password">
          Enter new password
        </label>
        <input
          name="password"
          type="password"
          className="outline"
          value={password} onChange={(e) => { setPassword(e.target.value) }}
        />

        <label htmlFor="confirmPassword">
          ConfirmPassword
        </label>
        <input
          name="confirmpassword"
          type="password"
          className="outline"
          value={confirmPassword} onChange={(e) => { setConfirmPassword(e.target.value) }}
        />

        <button
          type="submit"
          className="outline"
        >
          Reset Password
        </button>

      </form>
      {errorMessage && (
        <span className='text-red-600 font-bold'>{errorMessage}</span>
      )}
    </>
  )
}
