import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

import { Spinner } from '../common/Spinner'

export const SignUpForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const { signUp, signUpErrors, isLoading } = useAuth()

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const emailValue = e.target.value
    setEmail(emailValue)
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const passwordValue = e.target.value
    setPassword(passwordValue)
  }

  const handlePasswordConfirmationChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const passwordConfirmationValue = e.target.value
    setPasswordConfirmation(passwordConfirmationValue)
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    signUp(email, password, passwordConfirmation)
  }

  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Friend App</h1>

        <p className="mt-2 text-sm text-zinc-400">Sign up to continue</p>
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

        <div>
          <label
            htmlFor="confirm_password"
            className="block text-sm font-medium text-zinc-200"
          >
            Confirm Password
          </label>

          <div className="mt-2">
            <input
              id="password"
              type="password"
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              onChange={handlePasswordConfirmationChange}
              value={passwordConfirmation}
            />
          </div>
        </div>

        <div className="space-y-3">
          <button
            disabled={isLoading}
            type="submit"
            className="flex w-full justify-center rounded-md bg-indigo-500 px-4 py-2 font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-70 disabled:hover:bg-indigo-500"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <Spinner size={16} />
                <span>Signing up</span>
              </div>
            ) : (
              'Sign up'
            )}
          </button>

          <div className="min-h-[48px]">
            {signUpErrors.length > 0 && (
              <ul className="space-y-1 text-sm text-red-400">
                {signUpErrors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </form>

      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="text-sm text-zinc-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-indigo-400 transition hover:text-indigo-300"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}
