import { type PropsWithChildren } from 'react'

export const AppLayout = ({ children }: PropsWithChildren) => {
  return <div className="min-h-screen bg-zinc-900 text-white">{children}</div>
}

export default AppLayout
