import type { PropsWithChildren } from 'react'
import { Navigate } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'

export const PublicRoute = ({ children }: PropsWithChildren) => {
  const { user } = useAuth()

  if (user) return <Navigate to="/" replace />

  return children
}
