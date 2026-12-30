/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react'
import { apiClient, ApiError } from '@/lib/api'

export type ProductRole = 'hr' | 'interviewer' | 'interviewee'

interface User {
  id: string
  name: string
  email: string
  role: ProductRole | string
  profile?: Record<string, string>
  avatar?: string
  status?: 'online' | 'offline' | 'busy' | 'away'
  organizationId?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<User>
  logout: () => Promise<void>
  register: (data: RegisterData) => Promise<User>
  updateProfile: (data: Partial<Pick<User, 'name' | 'profile' | 'avatar' | 'status'>>) => void
}

interface RegisterData {
  name: string
  email: string
  password: string
  role: ProductRole
  organizationName?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

// Role-aware entry (UX-AUTH-002): each authenticated role lands on its
// own dashboard. The backend-assigned role is the source of truth.
export function getRoleDashboardPath(role: string): string {
  if (role === 'hr') return '/hr/dashboard'
  if (role === 'interviewer') return '/interviewer/dashboard'
  if (role === 'interviewee') return '/interviewee/dashboard'
  return '/signin'
}

function persistSession(user: User, token: string) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
  apiClient.setAuthToken(token)
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(USER_KEY)
  apiClient.setAuthToken(null)
}

function toContextUser(role: string, safeUser: { profile?: Record<string, string>; id: string; name: string; email: string }): User {
  return {
    id: safeUser.id,
    profile: safeUser.profile,
    name: safeUser.name,
    email: safeUser.email,
    role,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const restore = async () => {
      const token = localStorage.getItem(TOKEN_KEY)
      if (!token) {
        setIsLoading(false)
        return
      }
      apiClient.setAuthToken(token)
      try {
        const response = await apiClient.me()
        if (cancelled || localStorage.getItem(TOKEN_KEY) !== token) return
        setUser(toContextUser(response.user.role, response.user))
        localStorage.setItem(USER_KEY, JSON.stringify(toContextUser(response.user.role, response.user)))
      } catch (error) {
        if (cancelled || localStorage.getItem(TOKEN_KEY) !== token) return
        if (error instanceof ApiError && error.statusCode === 401) {
          clearSession()
        } else {
          // Keep the stored session for a later refresh, but require verification
          // before using it for any authenticated requests.
          apiClient.setAuthToken(null)
        }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }
    restore()
    return () => { cancelled = true }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const response = await apiClient.login({ email, password })
    const contextUser = toContextUser(response.user.role, response.user)
    persistSession(contextUser, response.token)
    setUser(contextUser)
    return contextUser
  }, [])

  const register = useCallback(async (data: RegisterData) => {
    const response = await apiClient.register({
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
      ...(data.organizationName ? { company: data.organizationName } : {}),
    })
    const contextUser = toContextUser(response.user.role, response.user)
    persistSession(contextUser, response.token)
    setUser(contextUser)
    return contextUser
  }, [])

  const logout = useCallback(async () => {
    try {
      await apiClient.logout()
    } catch {
      // Stateless JWT: server holds no session state; proceed with
      // client-side credential removal regardless of API outcome.
    }
    clearSession()
    setUser(null)
  }, [])

  useEffect(() => {
    if (!user) return
    let lastActivity = Date.now()
    let timeout = 0
    const sync = () => {
      const root = document.documentElement
      let prefs: Record<string, unknown> = {}
      try { prefs = JSON.parse(localStorage.getItem('asip.preferences.' + user.id) || '{}') || {} } catch { /* use defaults */ }
      root.dataset.largeText = String(!!prefs.larger_text)
      root.dataset.reduceMotion = String(!!prefs.reduced_motion)
      root.dataset.highContrast = String(!!prefs.high_contrast)
      root.dataset.focus = String(prefs.focus_indicators ?? true)
      timeout = Number(prefs.timeout) * 60000
    }
    const activity = () => {
      if (timeout > 0 && Date.now() - lastActivity >= timeout) {
        clearSession()
        setUser(null)
      }
      lastActivity = Date.now()
    }
    sync()
    const timer = setInterval(() => {
      if (timeout > 0 && Date.now() - lastActivity >= timeout) activity()
    }, 1000)
    const events = ['pointerdown', 'keydown', 'scroll', 'pointermove']
    events.forEach(event => window.addEventListener(event, activity, true))
    window.addEventListener('asip-preferences', sync)
    return () => {
      clearInterval(timer)
      events.forEach(event => window.removeEventListener(event, activity, true))
      window.removeEventListener('asip-preferences', sync)
      for (const key of ['largeText', 'reduceMotion', 'highContrast', 'focus']) delete document.documentElement.dataset[key]
    }
  }, [user])

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    register,
    updateProfile: (data) => {
      setUser((prev) => {
        if (!prev) return prev
        const next = { ...prev, ...data }
        localStorage.setItem(USER_KEY, JSON.stringify(next))
        return next
      })
    },
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
