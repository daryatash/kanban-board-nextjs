'use client'

import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import { login } from "../actions/authActions"

export default function LoginForm() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    startTransition(async () => {
      const result = await login(username, password)
      if (result.error) {
        setError(result.error)
      } else {
        router.push('/boards')
      }
    })
  }
  
  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-xl bg-white p-6 shadow-md">
      <h1 className="mb-4 text-xl font-semibold text-gray-800">Вход</h1>
      <div className="mb-3">
        <label htmlFor="username" className="mb-1 block text-sm text-gray-700">Логин</label>
        <input 
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          autoComplete="username"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="password" className="mb-1 block text-sm text-gray-700">Пароль</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          autoComplete="current-password"
        />
      </div>
      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? 'Вход...' : 'Войти'}
      </button>
      <p className="mt-4 text-xs text-gray-400">
        Демо-доступ: user / user123, superuser / super123
      </p>
    </form>
  )
}