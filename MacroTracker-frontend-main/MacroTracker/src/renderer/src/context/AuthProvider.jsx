import { useReducer, useEffect } from 'react'
import PropTypes from 'prop-types'
import AuthContext from './AuthContext'

//Sets the default auth initial state
const initialState = {
  user: null,
  token: localStorage.getItem('token') || null
}

//Defining how the state changes when certain actions happen
function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN': //Sets user and token from the payload
      return { user: action.payload.user, token: action.payload.token }
    case 'LOGOUT': //Clears user and token
      return { user: null, token: null }
    default:
      return state
  }
}
//children refers to the nested components or elements inside a component when it's used.
function AuthProvider({ children }) {
  //state is the current state and dispatch is a function to trigger actions (LOGIN, LOGOUT)
  const [state, dispatch] = useReducer(reducer, initialState)

  //Sync with local storage. This useEffect runs every time the token changes
  //If logged in --> store token __ If logged out --> remove token
  useEffect(() => {
    if (state.token) {
      localStorage.setItem('token', state.token)
    } else {
      localStorage.removeItem('token')
    }
  }, [state.token])
  //Function that will be called by components to update state and trigger the useEffect
  const login = (user, token) => dispatch({ type: 'LOGIN', payload: { user, token } })
  const logout = () => dispatch({ type: 'LOGOUT' })

  //Wraps children components wiht AuthContext.Provider
  //Makes{user, token, login, logout} available globally via useContext(AuthContext)
  return <AuthContext.Provider value={{ ...state, login, logout }}>{children}</AuthContext.Provider>
}

//Enforces that the component must receive React children as props.
AuthProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export default AuthProvider
