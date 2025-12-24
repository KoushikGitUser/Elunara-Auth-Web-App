import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function RecoverAccount() {
  const { recoveryToken } = useParams();
  useEffect(() => {
    window.location.href = `elunara://changepass/${recoveryToken}/token`;    
  }, [recoveryToken]);

  return (
    <div className="authenticate-user">
      <p>Redirecting to Elunara app...</p>
    </div>
  );
}
