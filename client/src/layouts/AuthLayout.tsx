import { type PropsWithChildren } from 'react'

export const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen bg-zinc-900 px-6 pt-24 text-white lg:px-8">
      {children}
    </div>
  )
}
