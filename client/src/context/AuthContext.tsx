import { createContext, useContext, useEffect, useState } from 'react'
import type { User } from '../models/user'
import { apiFetch } from '../lib/api'

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  loginError: string | null
  signUp: (
    email: string,
    password: string,
    passwordConfirmation: string
  ) => Promise<void>
  signUpErrors: string[]
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loginError, setLoginError] = useState<string | null>(null)
  const [signUpErrors, setSignUpErrors] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const clearLoginError = () => setLoginError(null)
  const clearSignUpErrors = () => setSignUpErrors([])

  const fetchCurrentUser = async () => {
    setIsLoading(true)
    try {
      const response = await apiFetch('/api/v1/me', {
        credentials: 'include'
      })
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        setUser(null)
      }
    } catch (error) {
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    clearLoginError()
    setIsLoading(true)
    // Fake load time
    await new Promise((resolve) => setTimeout(resolve, 1500))
    try {
      const response = await apiFetch('/users/sign_in', {
        method: 'POST',
        body: JSON.stringify({
          user: {
            email,
            password
          }
        })
      })
      if (response.ok) {
        await fetchCurrentUser()
      } else {
        const data = await response.json()
        setLoginError(data.status.message)
      }
    } catch (error) {
      console.error('Login failed', error)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    setIsLoading(true)
    try {
      const response = await apiFetch('/users/sign_out', {
        method: 'DELETE'
      })
      if (response.ok) {
        setUser(null)
      }
    } catch (error) {
      console.error('Logout failed', error)
    } finally {
      setIsLoading(false)
    }
  }

  const signUp = async (
    email: string,
    password: string,
    passwordConfirmation: string
  ) => {
    clearSignUpErrors()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    try {
      const response = await apiFetch('/users', {
        method: 'POST',
        body: JSON.stringify({
          user: {
            email,
            password,
            password_confirmation: passwordConfirmation
          }
        })
      })

      if (response.ok) {
        await fetchCurrentUser()
      } else {
        const data = await response.json()
        setSignUpErrors(data.status.message)
      }
    } catch {
      setSignUpErrors(['Something went wrong. Please try again.'])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCurrentUser()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loginError,
        signUp,
        signUpErrors,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
