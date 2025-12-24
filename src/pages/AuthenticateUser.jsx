import { useEffect } from 'react'
import { useParams } from 'react-router-dom'

function AuthenticateUser() {
  const { authCode, state } = useParams()

  useEffect(() => {
    window.location.href = `elunara://auth-using-provider/${authCode}/${state}`
  }, [authCode, state])

  return (
    <div className="authenticate-user">
      <p>Redirecting to Elunara app...</p>
    </div>
  )
}

export default AuthenticateUser
