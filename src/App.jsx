import { Routes, Route } from 'react-router-dom'
import AuthenticateUser from './pages/AuthenticateUser'
import VerifyEmail from './pages/VerifyEmail'
import NotFound from './pages/NotFound'
import RecoverAccount from './pages/RecoverAccount'

function App() {
  return (
    <Routes>
      <Route path="/authenticate-user/:authCode/:state" element={<AuthenticateUser />} />
      <Route path="/verify-email/:emailToken" element={<VerifyEmail />} />
       <Route path="/recover-account/:recoveryToken" element={<RecoverAccount />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
