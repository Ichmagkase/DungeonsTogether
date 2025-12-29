import { useNavigate, useSearchParams } from "react-router-dom"
import { useEffect } from "react";

// TODO: Separate this into a UI component and an API component

export default function AuthActionHandler() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const mode = searchParams.get('mode');
  const oobCode = searchParams.get('oobCode');

  if (!oobCode) {
    return <p>Invalid link: Missing code.</p>;
  }

  useEffect(() => {
    window.localStorage.setItem('verifyUserLink', window.location.href);
    navigate(`/auth/finish-signup?oobCode=${oobCode}`);
  }, [mode, oobCode]);
}
