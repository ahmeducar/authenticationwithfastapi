import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { RootState } from '../store/store'
import { getUserRequest, getUserSuccess, getUserFailure, logout } from '../store/actions'
import { authService } from '../services/authService'
import './Profile.css'

const Profile: React.FC = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, loading, token } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }

    if (!user) {
      dispatch(getUserRequest())
      authService
        .getCurrentUser()
        .then((userData) => {
          dispatch(getUserSuccess(userData))
        })
        .catch((err) => {
          dispatch(getUserFailure(err.response?.data?.detail || 'Kullanıcı bilgileri alınamadı'))
        })
    }
  }, [dispatch, navigate, token, user])

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  if (loading || !user) {
    return (
      <div className="profile-container">
        <div className="profile-card">
          <p>Yükleniyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Profil Bilgileri</h2>
        <div className="profile-info">
          <div className="info-item">
            <span className="info-label">Ad:</span>
            <span className="info-value">{user.name}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Soyad:</span>
            <span className="info-value">{user.surname}</span>
          </div>
          <div className="info-item">
            <span className="info-label">E-posta:</span>
            <span className="info-value">{user.email}</span>
          </div>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Çıkış Yap
        </button>
      </div>
    </div>
  )
}

export default Profile

