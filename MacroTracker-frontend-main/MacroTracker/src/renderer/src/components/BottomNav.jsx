import { Link, useLocation } from 'react-router-dom'
import '../styles/BottomNav.css'

function BottomNav() {
  const location = useLocation()

  return (
    <nav className="bottom-nav">
      <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
        Home
      </Link>
      <Link to="/ingredients" className={location.pathname === '/ingredients' ? 'active' : ''}>
        Ingredients
      </Link>
      <Link to="/recipes" className={location.pathname === '/recipes' ? 'active' : ''}>
        Recipes
      </Link>
      <Link to="/profile" className={location.pathname === '/profile' ? 'active' : ''}>
        Profile
      </Link>
      {/* <Link to="/sign-in" className={location.pathname === '/sign-in' ? 'active' : ''}>
        SignIn
      </Link>
      <Link to="/sign-up" className={location.pathname === '/sign-up' ? 'active' : ''}>
        SignUp
      </Link> */}
    </nav>
  )
}

export default BottomNav
