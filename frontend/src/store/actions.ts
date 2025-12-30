import {
  AUTH_ACTION_TYPES,
  LoginRequestAction,
  LoginSuccessAction,
  LoginFailureAction,
  SignInRequestAction,
  SignInSuccessAction,
  SignInFailureAction,
  LogoutAction,
  GetUserRequestAction,
  GetUserSuccessAction,
  GetUserFailureAction,
  ClearErrorAction,
} from './types'

export const loginRequest = (): LoginRequestAction => ({
  type: AUTH_ACTION_TYPES.LOGIN_REQUEST,
})

export const loginSuccess = (token: string): LoginSuccessAction => ({
  type: AUTH_ACTION_TYPES.LOGIN_SUCCESS,
  payload: token,   // artık direkt string
})



export const loginFailure = (error: string): LoginFailureAction => ({
  type: AUTH_ACTION_TYPES.LOGIN_FAILURE,
  payload: error,
})

export const signInRequest = (): SignInRequestAction => ({
  type: AUTH_ACTION_TYPES.SIGNIN_REQUEST,
})

export const signInSuccess = (): SignInSuccessAction => ({
  type: AUTH_ACTION_TYPES.SIGNIN_SUCCESS,
})

export const signInFailure = (error: string): SignInFailureAction => ({
  type: AUTH_ACTION_TYPES.SIGNIN_FAILURE,
  payload: error,
})

export const logout = (): LogoutAction => ({
  type: AUTH_ACTION_TYPES.LOGOUT,
})

export const getUserRequest = (): GetUserRequestAction => ({
  type: AUTH_ACTION_TYPES.GET_USER_REQUEST,
})

export const getUserSuccess = (user: {
  id: number
  name: string
  surname: string
  email: string
}): GetUserSuccessAction => ({
  type: AUTH_ACTION_TYPES.GET_USER_SUCCESS,
  payload: user,
})

export const getUserFailure = (error: string): GetUserFailureAction => ({
  type: AUTH_ACTION_TYPES.GET_USER_FAILURE,
  payload: error,
})

export const clearError = (): ClearErrorAction => ({
  type: AUTH_ACTION_TYPES.CLEAR_ERROR,
})

