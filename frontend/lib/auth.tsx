'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { authAPI } from './api'

interface User {
  id: string
  email: string
  role: string
  organization_id: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem('auth_token')
    if (token) {
      // Validate token by fetching user
      authAPI.getCurrentUser()
        .then((response) => {
          setUser(response.data)
          setIsAuthenticated(true)
        })
        .catch(() => {
          // Token is invalid, clear it
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user_email')
        })
        .finally(() => {
          setIsLoading(false)
        })
    } else {
      setIsLoading(false)
    }
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const response = await authAPI.login(email, password)
      const { access_token } = response.data

      localStorage.setItem('auth_token', access_token)
      localStorage.setItem('user_email', email)

      // After login, fetch user data
      try {
        const userResponse = await authAPI.getCurrentUser()
        setUser(userResponse.data)
        setIsAuthenticated(true)
      } catch (userError) {
        // If fetching user fails, still set as authenticated but without user data
        console.warn('Failed to fetch user data after login:', userError)
        setIsAuthenticated(true)
        setUser({ id: '1', email, role: 'user', organization_id: '1' }) // fallback user
      }
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user_email')
    setUser(null)
    setIsAuthenticated(false)
    window.location.href = '/login'
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isLoading,
      login,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
