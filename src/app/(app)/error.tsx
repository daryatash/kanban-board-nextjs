'use client'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md rounded-xl bg-white p-6 text-center shadow-md">
        <h2 className="mb-2 text-lg font-semibold text-gray-800">Что-то пошло не так</h2>
        <p className="mb-4 text-sm text-gray-500">{error.message}</p>
        <button
          onClick={reset}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Попробовать снова
        </button>
      </div>
    </div>
  )
}