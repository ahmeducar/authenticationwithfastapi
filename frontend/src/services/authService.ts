import api from './api'

export interface SignInData {
  name: string
  surname: string
  email: string
  password: string
}

export interface LoginData {
  email: string
  password: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
}

export interface UserResponse {
  id: number
  name: string
  surname: string
  email: string
}

export const authService = {
  signIn: async (data: SignInData): Promise<UserResponse> => {
    const response = await api.post<UserResponse>('/auth/signin', data)
    return response.data
  },

  login: async (data: LoginData): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', data)
    return response.data
  },

  getCurrentUser: async (): Promise<UserResponse> => {
    const response = await api.get<UserResponse>('/auth/me')
    return response.data
  },
}

