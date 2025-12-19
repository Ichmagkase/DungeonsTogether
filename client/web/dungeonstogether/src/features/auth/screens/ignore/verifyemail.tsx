import { applyActionCode } from "firebase/auth";
import { Link, useSearchParams } from "react-router-dom"
import { auth } from "@/services/firebase/firebase"
import { useEffect, useState } from "react";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('loading');

  const oobCode = searchParams.get('oobCode');
  if (!oobCode) {
    return <p>Invalid link: no verification code provided</p>
  }

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        await applyActionCode(auth, oobCode);
        setStatus('success');
      } catch (e) {
        console.error("verification failed", e);
        setStatus('error');
      }
    }

    verifyEmail();
  }, [oobCode])

  if (status === 'loading') {
    return (
      <p>Please wait a moment.</p>
    );
  }

  if (status === 'success') {
    return (
      <>
        <p>Thank you for verifying your email address.</p>
        <Link
          to="/dashboard"
          className="outline"
        >
          Continue to App
        </Link>
      </>
    );
  }

  return (
    <>
      <p className="mt-2">The link is invalid or has expired.</p>
      <Link to="/auth/login" className="outline">
        Back to Login
      </Link>

    </>
  );

  // return (
  //   <>
  //     <h1>Email Verified!</h1>
  //     <p>You may now return to your dashboard</p>
  //     <Link to="/dashboard" className="outline">
  //       Dashboard
  //     </Link>
  //   </>
  // )
}

export default VerifyEmail;
