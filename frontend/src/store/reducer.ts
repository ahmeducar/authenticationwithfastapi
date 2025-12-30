import {
  AuthState,
  AuthAction,
  AUTH_ACTION_TYPES,
} from './types'

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
}

const authReducer = (state: AuthState = initialState, action: AuthAction): AuthState => {
  switch (action.type) {
    case AUTH_ACTION_TYPES.LOGIN_REQUEST:
    case AUTH_ACTION_TYPES.SIGNIN_REQUEST:
    case AUTH_ACTION_TYPES.GET_USER_REQUEST:
      return {
        ...state,
        loading: true,
      }

      case AUTH_ACTION_TYPES.LOGIN_SUCCESS:
        return {
          ...state,
          token: action.payload,
          loading: false,
          error: null,
        }
      

    case AUTH_ACTION_TYPES.SIGNIN_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
      }

    case AUTH_ACTION_TYPES.GET_USER_SUCCESS:
      return {
        ...state,
        user: action.payload,
        loading: false,
        error: null,
      }

    case AUTH_ACTION_TYPES.LOGIN_FAILURE:
    case AUTH_ACTION_TYPES.SIGNIN_FAILURE:
    case AUTH_ACTION_TYPES.GET_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }

    case AUTH_ACTION_TYPES.LOGOUT:
      localStorage.removeItem('token')
      return {
        ...state,
        user: null,
        token: null,
        error: null,
      }

    case AUTH_ACTION_TYPES.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      }

    default:
      return state
  }
}

export default authReducer

