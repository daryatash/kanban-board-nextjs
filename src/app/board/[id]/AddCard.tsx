'use client'

import { createCard } from "@/app/actions"
import { useState } from "react"

type AddCardProps = {
  columnId: string, 
  boardId: string
}

export default function AddCard({ columnId, boardId }: AddCardProps) {
  const [title, setTitle] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!title.trim() || isSubmitting) return
    setIsSubmitting(true)
    try {
      await createCard(columnId, title.trim(), boardId)
      setTitle('')
      setIsEditing(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isEditing) return (
    <button 
      onClick={() => setIsEditing(true)}
      className="mt-2 w-full rounded-lg border border-dashed border-gray-300 px-3 py-2 text-left text-sm text-gray-500 transition hover:border-gray-400 hover:bg-white hover:text-gray-700"
    >
      + Добавить карточку
    </button>
  )
  
  return (
    <div className="mt-2">
      <textarea
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit()
          }
          if (e.key === 'Escape') {
            setIsEditing(false)
            setTitle('')
          }
        }}
        placeholder="Введите название карточки..."
        className="w-full resize-none rounded-lg border border-gray-300 p-2 text-sm focus:border-blue-500 focus:outline-none"
        rows={2}
      />
      <div className="mt-2 flex gap-2">
        <button
          disabled={isSubmitting}
          onClick={handleSubmit}
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          {isSubmitting ? 'Добавление...' : 'Добавить'}
        </button>
        <button
          onClick={() => {
            setIsEditing(false)
            setTitle('')
          }}
          className="rounded-lg px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-200"
        >
          Отмена
        </button>
      </div>
    </div>
  )
}