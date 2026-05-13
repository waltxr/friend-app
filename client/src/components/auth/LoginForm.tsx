import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

import { Spinner } from '../common/Spinner'

export const LoginForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, loginError, isLoading } = useAuth()

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const emailValue = e.target.value
    setEmail(emailValue)
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const passwordValue = e.target.value
    setPassword(passwordValue)
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    login(email, password)
  }

  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Friend App</h1>

        <p className="mt-2 text-sm text-zinc-400">Log in to continue</p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-zinc-200"
          >
            Email
          </label>

          <div className="mt-2">
            <input
              id="email"
              type="email"
              name="email"
              required
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              onChange={handleEmailChange}
              value={email}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-zinc-200"
          >
            Password
          </label>

          <div className="mt-2">
            <input
              id="password"
              type="password"
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              onChange={handlePasswordChange}
              value={password}
            />
          </div>
        </div>

        <div className="space-y-3">
          <button
            disabled={isLoading}
            type="submit"
            className="flex w-full justify-center rounded-md bg-indigo-500 px-4 py-2 font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-indigo-500"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <Spinner size={16} />
                <span>Logging in...</span>
              </div>
            ) : (
              'Log in'
            )}
          </button>

          <p className="min-h-[20px] text-sm text-red-400">{loginError}</p>
        </div>
      </form>

      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="text-sm text-zinc-400">
          Don&apos;t have an account?{' '}
          <Link
            to="/sign_up"
            className="font-medium text-indigo-400 transition hover:text-indigo-300"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}
