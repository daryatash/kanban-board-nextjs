'use client'

import { ReactNode, useTransition } from "react"

type DeleteButtonProps = {
  onDelete: () => Promise<void>
  ariaLabel?: string
  children?: ReactNode
}

export default function DeleteButton({ onDelete, ariaLabel = 'Удалить', children }: DeleteButtonProps) {
  const [isPending, startTransition] = useTransition()

  const handleDelete = () => {
    startTransition(async () => {
      await onDelete()
    })
  }

  return (
    <button
      disabled={isPending}
      className="shrink-0 rounded p-1 text-xs text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
      onClick={handleDelete}
      aria-label={ariaLabel}
    >
      {children ?? '✕'}
    </button>
  )
}