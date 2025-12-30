// src/pages/Login.tsx
import { useState, FormEvent, useEffect, useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { RootState } from "../store/store"
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  getUserSuccess,
} from "../store/actions"
import { authService } from "../services/authService"
import "./Auth.css"

const translateError = (errorMsg: string): string => {
  const lowerMsg = errorMsg.toLowerCase()
  if (lowerMsg.includes("incorrect email") || lowerMsg.includes("wrong password") || lowerMsg.includes("invalid credentials")) {
    return "E-posta veya şifre hatalı."
  }
  
  if (lowerMsg.includes("not a valid email") || lowerMsg.includes("value is not a valid email")) {
    if (lowerMsg.includes("part after the @-sign") || lowerMsg.includes("after the @")) {
      return 'Geçersiz e-posta adresi: "@" işaretinden sonra gelen kısım geçersiz. Bir nokta içermelidir.'
    }
    return "Geçersiz e-posta adresi formatı."
  }
  if (lowerMsg.includes("field required") || lowerMsg.includes("required")) {
    return "Bu alan zorunludur."
  }
  if (lowerMsg.includes("string too short") || lowerMsg.includes("too short")) {
    return "Girilen değer çok kısa."
  }
  if (lowerMsg.includes("string too long") || lowerMsg.includes("too long")) {
    return "Girilen değer çok uzun."
  }
  if (
    lowerMsg.includes("invalid credentials") ||
    lowerMsg.includes("incorrect password") ||
    lowerMsg.includes("wrong password")
  ) {
    return "E-posta veya şifre hatalı."
  }
  if (lowerMsg.includes("user not found") || lowerMsg.includes("user does not exist")) {
    return "Bu e-posta adresine kayıtlı kullanıcı bulunamadı."
  }
  return errorMsg
}

const Login: React.FC = () => {
  const dispatch = useDispatch()
  const { loading, error, token } = useSelector((state: RootState) => state.auth)
  const submitButtonRef = useRef<HTMLButtonElement>(null)

  const savedToken = typeof window !== "undefined" ? localStorage.getItem("token") : null

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const [fieldErrors, setFieldErrors] = useState({
    email: "",
    password: "",
  })

  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState<boolean>(false)

  useEffect(() => {
    if (token || savedToken) {
      window.location.href = "/profile"
    }
  }, [token, savedToken])

  useEffect(() => {
    if (!error) return

    const lowerError = error.toLowerCase()

    setFieldErrors((prev) => {
      if (
        lowerError.includes("email") ||
        lowerError.includes("e-posta") ||
        lowerError.includes("user not found")
      ) {
        return {
          email: error,
          password: prev.password,
        }
      } else if (
        lowerError.includes("password") ||
        lowerError.includes("şifre") ||
        lowerError.includes("credentials") ||
        lowerError.includes("hatalı") ||
        lowerError.includes("giriş başarısız")
      ) {
        return {
          email: prev.email,
          password: error,
        }
      } else {
        return {
          email: prev.email,
          password: error,
        }
      }
    })

    if (submitButtonRef.current) {
      submitButtonRef.current.classList.add("shake")
      setTimeout(() => {
        submitButtonRef.current?.classList.remove("shake")
      }, 500)
    }
  }, [error])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    dispatch(loginRequest())

    try {
      const response = await authService.login(formData)

      localStorage.setItem("token", response.access_token)
      dispatch(loginSuccess(response.access_token))

      const user = await authService.getCurrentUser()
      dispatch(getUserSuccess(user))

    } catch (err: any) {
      let errorMessage = "Giriş başarısız oldu"

      if (err.response?.data?.detail) {
        const detail = err.response.data.detail
        if (Array.isArray(detail)) {
          errorMessage = detail
            .map((i: any) => translateError(i.msg || JSON.stringify(i)))
            .join(", ")
        } else {
          errorMessage = translateError(detail)
        }
      }

      dispatch(loginFailure(errorMessage))
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fieldName = e.target.name
    setFormData({
      ...formData,
      [fieldName]: e.target.value,
    })
  }

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName)
  }

  const handleBlur = () => {
    setFocusedField(null)
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Giriş Yap</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">E-posta</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => handleFocus("email")}
              onBlur={handleBlur}
              autoComplete="email"
              required
              className={fieldErrors.email ? "input-error" : ""}
            />
            {focusedField === "email" && !fieldErrors.email && (
              <div className="helper-text">Email adresi formatı: example@domain.com</div>
            )}
            {fieldErrors.email && <div className="field-error">{fieldErrors.email}</div>}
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
                onFocus={() => handleFocus("password")}
                onBlur={handleBlur}
                autoComplete="current-password"
                required
                className={fieldErrors.password ? "input-error" : ""}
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
            {focusedField === "password" && !fieldErrors.password && (
              <div className="helper-text">Şifrenizi girin</div>
            )}
            {fieldErrors.password && (
              <div className="field-error">{fieldErrors.password}</div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="submit-button"
            ref={submitButtonRef}
          >
            {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
          </button>
        </form>
        <p className="auth-link">
          Hesabınız yok mu? <Link to="/signin">Kayıt ol</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
