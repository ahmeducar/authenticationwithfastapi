export interface User {
  id: number
  name: string
  surname: string
  email: string
}

export interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
  error: string | null
}

export const AUTH_ACTION_TYPES = {
  LOGIN_REQUEST: 'AUTH/LOGIN_REQUEST',
  LOGIN_SUCCESS: 'AUTH/LOGIN_SUCCESS',
  LOGIN_FAILURE: 'AUTH/LOGIN_FAILURE',
  SIGNIN_REQUEST: 'AUTH/SIGNIN_REQUEST',
  SIGNIN_SUCCESS: 'AUTH/SIGNIN_SUCCESS',
  SIGNIN_FAILURE: 'AUTH/SIGNIN_FAILURE',
  LOGOUT: 'AUTH/LOGOUT',
  GET_USER_REQUEST: 'AUTH/GET_USER_REQUEST',
  GET_USER_SUCCESS: 'AUTH/GET_USER_SUCCESS',
  GET_USER_FAILURE: 'AUTH/GET_USER_FAILURE',
  CLEAR_ERROR: 'AUTH/CLEAR_ERROR',
} as const

export interface LoginRequestAction {
  type: typeof AUTH_ACTION_TYPES.LOGIN_REQUEST
}

export interface LoginSuccessAction {
  type: typeof AUTH_ACTION_TYPES.LOGIN_SUCCESS
  payload: string
}


export interface LoginFailureAction {
  type: typeof AUTH_ACTION_TYPES.LOGIN_FAILURE
  payload: string
}

export interface SignInRequestAction {
  type: typeof AUTH_ACTION_TYPES.SIGNIN_REQUEST
}

export interface SignInSuccessAction {
  type: typeof AUTH_ACTION_TYPES.SIGNIN_SUCCESS
}

export interface SignInFailureAction {
  type: typeof AUTH_ACTION_TYPES.SIGNIN_FAILURE
  payload: string
}

export interface LogoutAction {
  type: typeof AUTH_ACTION_TYPES.LOGOUT
}

export interface GetUserRequestAction {
  type: typeof AUTH_ACTION_TYPES.GET_USER_REQUEST
}

export interface GetUserSuccessAction {
  type: typeof AUTH_ACTION_TYPES.GET_USER_SUCCESS
  payload: User
}

export interface GetUserFailureAction {
  type: typeof AUTH_ACTION_TYPES.GET_USER_FAILURE
  payload: string
}

export interface ClearErrorAction {
  type: typeof AUTH_ACTION_TYPES.CLEAR_ERROR
}

export type AuthAction =
  | LoginRequestAction
  | LoginSuccessAction
  | LoginFailureAction
  | SignInRequestAction
  | SignInSuccessAction
  | SignInFailureAction
  | LogoutAction
  | GetUserRequestAction
  | GetUserSuccessAction
  | GetUserFailureAction
  | ClearErrorAction

