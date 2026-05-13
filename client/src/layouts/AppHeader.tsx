import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

import { useAuth } from '../context/AuthContext'

export const AppHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <header className="border-b border-white/10 bg-zinc-900">
      <div className="flex h-16 items-center px-6">
        <div className="relative ml-auto" ref={dropdownRef}>
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 px-3 py-2"
          >
            <span className="text-sm text-zinc-300">{user?.email}</span>

            <ChevronDown size={16} />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 top-12 w-48 rounded-md border border-white/10 bg-zinc-800 p-2 shadow-lg">
              <button
                onClick={logout}
                className="w-full rounded px-3 py-2 text-left text-sm hover:bg-white/5"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
