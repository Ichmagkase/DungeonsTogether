import FormFactory from "@/components/shared/formfactory";
import { FORGOT_PASSWORD_FORM_CONFIG } from "@/forms/auth.configs";
import { doSendSignInLinkToEmail } from "../api/auth";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [submitted, setSubmit] = useState(false);
  const [email, setEmail] = useState('');

  const onSubmit = (data: any) => {
    const email = data.email;
    setEmail(email);

    window.localStorage.setItem('emailForSignIn', email);
    if (import.meta.env.DEV) {
      doSendSignInLinkToEmail(email, "http://localhost:5172/auth/reset-password");
    } else {
      doSendSignInLinkToEmail(email, "https://dungeonstogether.web.app/auth/reset-password");
    }
    setSubmit(true);
  }

  if (submitted) {
    return (
      <div>
        <p>A password reset link has been sent to {email}. You may close this page or return to login</p>
        <Link to="/auth/login">Return to login</Link>
      </div>
    )
  }

  return (
    <div>
      <FormFactory config={FORGOT_PASSWORD_FORM_CONFIG} onSubmit={onSubmit} />
    </div>
  )
}
