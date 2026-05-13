import { AppHeader } from './AppHeader'
import { AppNavSidebar } from './AppNavSidebar'

type Props = {
  children: React.ReactNode
}

export const AppLayout = ({ children }: Props) => {
  return (
    <div className="flex min-h-screen bg-zinc-900 text-white">
      <AppNavSidebar />

      <div className="flex flex-1 flex-col">
        <AppHeader />

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
