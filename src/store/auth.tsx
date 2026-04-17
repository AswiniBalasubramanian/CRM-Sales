import { createContext, useContext, useState, ReactNode } from 'react'

export type Role = 'sales-rep' | 'sales-manager'
export type User = { name: string; email: string; role: Role; title: string }

type Ctx = {
  user: User | null
  login: (u: User) => void
  logout: () => void
}

const AuthCtx = createContext<Ctx>({ user: null, login: () => {}, logout: () => {} })

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem('ais-crm-user')
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser)

  const login = (u: User) => {
    localStorage.setItem('ais-crm-user', JSON.stringify(u))
    setUser(u)
  }
  const logout = () => {
    localStorage.removeItem('ais-crm-user')
    setUser(null)
  }

  return <AuthCtx.Provider value={{ user, login, logout }}>{children}</AuthCtx.Provider>
}

export const useAuth = () => useContext(AuthCtx)
