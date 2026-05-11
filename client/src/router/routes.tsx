import { Navigate } from 'react-router-dom'
import { LoginPage } from '../pages/LoginPage'
import { SignUpPage } from '../pages/SignUpPage'
import { ProtectedRoute } from './ProtectedRoute'
import { PublicRoute } from './PublicRoute'
import { FriendActivityPage } from '../pages/FriendActivityPage'

export const routes = [
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <FriendActivityPage />
      </ProtectedRoute>
    )
  },
  {
    path: '/login',
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    )
  },
  {
    path: '/sign_up',
    element: (
      <PublicRoute>
        <SignUpPage />
      </PublicRoute>
    )
  },
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
]
