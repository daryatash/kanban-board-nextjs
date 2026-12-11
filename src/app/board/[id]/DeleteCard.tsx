'use client'

import { deleteCard } from "@/app/actions"
import { useTransition } from "react"

type DeleteCardProps = {
  cardId: string, 
  boardId: string
}

export default function DeleteCard({ cardId, boardId }: DeleteCardProps) {
  const [isPending, startTransition] = useTransition()

  const handleDelete = () => {
    startTransition(async () => {
      await deleteCard(cardId, boardId)
    })
  }

  return (
    <button
      disabled={isPending}
      className="shrink-0 rounded p-1 text-xs text-gray-400 opacity-0 transition group-hover:opacity-100 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
      onClick={handleDelete}
      aria-label="Удалить карточку"
    >
      ✕
    </button>
  )
}