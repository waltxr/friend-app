import { useAuth } from '../context/AuthContext'

export const FriendActivity = () => {
  const { logout } = useAuth()

  return (
    <div className="mx-auto w-full max-w-sm">
      <button
        onClick={logout}
        className="flex w-full justify-center rounded-md bg-indigo-500 px-4 py-2 font-semibold text-white transition hover:bg-indigo-400"
      >
        Log out
      </button>
    </div>
  )
}
