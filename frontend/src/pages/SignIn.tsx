import { useState, FormEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { RootState } from '../store/store'
import { signInRequest, signInSuccess, signInFailure } from '../store/actions'
import { authService } from '../services/authService'
import './Auth.css'

const translateError = (errorMsg: string): string => {
  const lowerMsg = errorMsg.toLowerCase()
  
  if (lowerMsg.includes('email already registered') || lowerMsg.includes('email already exists')) {
    return 'Bu e-posta adresi zaten kayıtlı.'
  }
  
  if (lowerMsg.includes('not a valid email') || lowerMsg.includes('value is not a valid email')) {
    if (lowerMsg.includes('part after the @-sign') || lowerMsg.includes('after the @')) {
      return 'Geçersiz e-posta adresi: "@" işaretinden sonra gelen kısım geçersiz. Bir nokta içermelidir.'
    }
    return 'Geçersiz e-posta adresi formatı.'
  }
  
  if (lowerMsg.includes('field required') || lowerMsg.includes('required')) {
    return 'Bu alan zorunludur.'
  }
  
  if (lowerMsg.includes('string too short') || lowerMsg.includes('too short')) {
    return 'Girilen değer çok kısa.'
  }
  
  if (lowerMsg.includes('string too long') || lowerMsg.includes('too long')) {
    return 'Girilen değer çok uzun.'
  }
  
  return errorMsg
}

const SignIn: React.FC = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state: RootState) => state.auth)

  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  
  const [passwordError, setPasswordError] = useState<string>('')
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      setPasswordError('Şifreler eşleşmiyor')
      return
    }
    
    setPasswordError('')
    dispatch(signInRequest())

    try {
      const { confirmPassword, ...dataToSend } = formData
      await authService.signIn(dataToSend)
      dispatch(signInSuccess())
      navigate('/login')
    } catch (err: any) {
      let errorMessage = 'Kayıt başarısız oldu'
      
      if (err.response?.data?.detail) {
        const detail = err.response.data.detail
        if (Array.isArray(detail)) {
          const messages = detail.map((item: any) => {
            const msg = item.msg || JSON.stringify(item)
            return translateError(msg)
          })
          errorMessage = messages.join(', ')
        } else if (typeof detail === 'string') {
          errorMessage = translateError(detail)
        } else {
          errorMessage = translateError(JSON.stringify(detail))
        }
      }
      
      dispatch(signInFailure(errorMessage))
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    setFormData({
      ...formData,
      [name]: value,
    })
    
    if (name === 'confirmPassword' || name === 'password') {
      setPasswordError('')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Kayıt Ol</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Ad</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="given-name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="surname">Soyad</label>
            <input
              type="text"
              id="surname"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              autoComplete="family-name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">E-posta</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Şifre</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
              <span 
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setShowPassword(!showPassword)
                  }
                }}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </span>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Şifre Doğrulama</label>
            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
                className={passwordError ? "input-error" : ""}
              />
              <span 
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                }}
              >
                {showConfirmPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </span>
            </div>
            {passwordError && <div className="field-error">{passwordError}</div>}
          </div>
          <button type="submit" disabled={loading} className="submit-button">
            {loading ? 'Kaydediliyor...' : 'Kayıt Ol'}
          </button>
        </form>
        <p className="auth-link">
          Zaten hesabınız var mı? <Link to="/login">Giriş yap</Link>
        </p>
      </div>
    </div>
  )
}

export default SignIn

