import { useNavigate, useSearchParams } from "react-router-dom"

// TODO: Separate this into a UI component and an API component

export default function AuthActionHandler() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const mode = searchParams.get('mode');
  const oobCode = searchParams.get('oobCode');

  if (!oobCode) {
    return <p>Invalid link: Missing code.</p>;
  }
  switch (mode) {
    case 'resetPassword':
      navigate(`/auth/reset-password?oobCode=${oobCode}`);
      break;

    case 'verifyEmail':
      navigate(`/auth/verify-email?oobCode=${oobCode}`);
      break;

    default:
      return <p> Redirecting... </p>
  }

}
