import { useLocation, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Home from './pages/Home'
import Ingredients from './pages/Ingredients'
import Recipes from './pages/Recipes'
import Profile from './pages/Profile'
import BottomNav from './components/BottomNav'
import PrivateRoute from './components/PrivateRoute'
import RecipeDetails from './pages/RecipeDetails'

function App() {
  const location = useLocation()
  const hideNav =
    location.pathname.startsWith('/sign-in') ||
    location.pathname.startsWith('/sign-up') ||
    /^\/recipes\/\d+$/.test(location.pathname)

  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        {/* Public */}
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />

        {/* Private */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/ingredients"
          element={
            <PrivateRoute>
              <Ingredients />
            </PrivateRoute>
          }
        />
        <Route
          path="/recipes"
          element={
            <PrivateRoute>
              <Recipes />
            </PrivateRoute>
          }
        />
        <Route
          path="/recipes/:id"
          element={
            <PrivateRoute>
              <RecipeDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
      </Routes>

      {!hideNav && <BottomNav />}
    </>
  )
}

export default App
