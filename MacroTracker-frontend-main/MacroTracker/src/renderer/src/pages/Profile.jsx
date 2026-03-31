import { useContext } from 'react'
import AuthContext from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import ConfirmToast from '../components/ConfirmToast'
import '../styles/Profile.css'

function Profile() {
  const { user, logout } = useContext(AuthContext)

  const navigate = useNavigate()

  const handleLogout = () => {
    toast.warn(
      <ConfirmToast
        message="Are you sure you want to log out?"
        onConfirm={() => {
          logout
          navigate('/sign-in')
          toast.dismiss()
        }}
        onCancel={() => toast.dismiss()}
        confirmText="Yes, Log Out"
        cancelText="Cancel"
      />,
      { autoClose: false }
    )
  }

  const getInitials = () => {
    const first = user?.name?.[0] || ''
    const last = user?.lastname?.[0] || ''
    return `${first}${last}`.toUpperCase()
  }

  if (!user) return <p>Loading user data...</p>

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">{getInitials()}</div>
        <h2>
          {user.name} {user.lastname}
        </h2>
        <hr />
        <p>
          <strong>Username:</strong> {user.username}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <button className="logout-btn" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  )
}

export default Profile
