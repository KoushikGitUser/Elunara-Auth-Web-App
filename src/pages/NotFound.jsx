import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="not-found">
      <div className="error-code">
        <span className="digit">4</span>
        <span className="digit zero">0</span>
        <span className="digit">4</span>
      </div>
      <h1>Page Not Found</h1>
      <p>Oops! The page you're looking for doesn't exist.</p>
    </div>
  )
}

export default NotFound
