import { useEffect } from "react";
import { useParams } from "react-router-dom";

function VerifyEmail() {
  const { emailToken } = useParams();

  useEffect(() => {
    window.location.href = `elunara://verify-email/${emailToken}`;
  }, [emailToken]);

  return (
    <div className="authenticate-user">
      <p>Redirecting to Elunara app...</p>
    </div>
  );
}

export default VerifyEmail;
