import Link from 'next/link'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-3">
            <Link href="/boards" className="text-lg font-semibold text-gray-800">
              Kanban Board
            </Link>
            <nav className="flex gap-4">
              <Link href="/boards" className="text-sm text-gray-600 hover:text-gray-900">
                Мои доски
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
