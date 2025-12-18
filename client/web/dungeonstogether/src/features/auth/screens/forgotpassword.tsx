import { doSendSignInLinkToEmail } from "@/features/auth/api/auth"
import { useState } from "react";
import { Link } from "react-router-dom";

const emailLink = "http://dungeonstogether.com/auth/reset-password"

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmit] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!submitted) {
      setSubmit(true);
      window.localStorage.setItem('emailForSignIn', email);
      doSendSignInLinkToEmail(email, emailLink);
    }
  }

  if (submitted) {
    return (
      <>
        <p>A password reset link has been sent to {email}. You may close this page or return to login</p>
        <Link to="/auth/login">Return to login</Link>
      </>
    )
  }

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="email">
        Enter your email
      </label>
      <input
        type="email"
        name="email"
        className="outline"
        value={email} onChange={(e) => { setEmail(e.target.value) }}
      />

      <br />

      <button type="submit" className="outline">
        Send Password Reset
      </button>
    </form >
  )
}
