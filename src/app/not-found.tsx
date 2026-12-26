import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md rounded-xl bg-white p-8 text-center shadow-md">
        <p className="mb-2 text-6xl font-bold text-gray-200">404</p>
        <h1 className="mb-2 text-xl font-semibold text-gray-800">
          Страница не найдена
        </h1>
        <p className="mb-6 text-sm text-gray-500">
          Возможно, она была удалена или вы ввели неверный адрес.
        </p>
        <Link
          href="/boards"
          className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Вернуться к доскам
        </Link>
      </div>
    </div>
  )
}