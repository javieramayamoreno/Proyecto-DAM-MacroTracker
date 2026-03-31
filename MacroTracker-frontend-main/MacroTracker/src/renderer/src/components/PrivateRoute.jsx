import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import AuthContext from '../context/AuthContext'
import PropTypes from 'prop-types'

//Guard Component
function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext)
  //if user logged in show the content (children)
  //if not navigate to sign-in
  return user ? children : <Navigate to="/sign-in" replace />
}

PrivateRoute.propTypes = {
  children: PropTypes.node.isRequired
}

export default PrivateRoute
