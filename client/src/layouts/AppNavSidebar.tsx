import { Link } from 'react-router-dom'
import { House } from 'lucide-react'

export const AppNavSidebar = () => {
  return (
    <aside className="flex w-64 flex-col border-r border-white/10 bg-zinc-900">
      <div className="flex h-16 items-center px-6">
        <span className="text-2xl font-extrabold">Friend App</span>
      </div>

      <div className="flex-1 px-3 py-4">
        <nav>
          <ul className="space-y-1">
            <li>
              <Link
                to="/"
                className="
                  flex items-center gap-3 rounded-md
                  px-3 py-2 text-sm font-medium
                  text-zinc-300 transition

                  hover:bg-white/5
                  hover:text-white
                "
              >
                <House size={18} />

                <span>Home</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  )
}
