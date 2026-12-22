import Link from 'next/link'
import { getCurrentUser } from '../actions/actionsHelpers';
import { logout } from '../actions/authActions';

export default async function Header() {
  const user = await getCurrentUser()
  
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-3">
        <Link href="/boards" className="text-lg font-semibold text-gray-800">
          Kanban Board
        </Link>
        <nav className="flex gap-4">
          <Link
            href="/boards"
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Мои доски
          </Link>
        </nav>

        {user && (
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm text-gray-600">{user.username}</span>
            <form action={logout}>
              <button
                type="submit"
                className="rounded-lg px-3 py-1.5 text-sm text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
              >
                Выйти
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  )
}
