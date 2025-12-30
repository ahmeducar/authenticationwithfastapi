import { Navigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { RootState } from "../store/store"

interface Props {
  children: React.ReactElement
}

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  const token = useSelector((state: RootState) => state.auth.token)
  const saved = localStorage.getItem("token")

  if (!token && !saved) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
