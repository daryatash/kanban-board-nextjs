'use client'

import { createCard } from "@/app/actions"

type AddCardButtonProps = {
  columnId: string, 
  title: string,
  boardId: string
}

export default function AddCardButton({ columnId, title, boardId}: AddCardButtonProps) {
  return (
    <button 
      onClick={() => createCard(columnId, title, boardId)}
      className="mt-2 w-full rounded-lg border border-dashed border-gray-300 px-3 py-2 text-left text-sm text-gray-500 transition hover:border-gray-400 hover:bg-white hover:text-gray-700"
    >
      + Добавить карточку
    </button>
  )
}