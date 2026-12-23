'use client'

import { updateCard } from "@/app/actions/actions"
import { Card } from "@/generated/prisma/client"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@radix-ui/react-dialog"
import { useState } from "react"

type EditCardModalProps = {
  card: Card
  boardId: string
  onClose: () => void
}

export default function EditCardModal({ card, boardId, onClose }: EditCardModalProps) {
  const [title, setTitle] = useState(card.title)
  const [description, setDescription] = useState(card.description ?? '')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSave() {
    if (!title.trim() || isSaving) return
    setIsSaving(true)
    try {
      await updateCard(card.id, title.trim(), description.trim() || null, boardId)
      onClose()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка сохранения')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Dialog open={true} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-40 bg-black/50" />
        <DialogContent className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-xl">
          <DialogTitle className="text-lg font-semibold text-gray-800">
            Редактировать карточку
          </DialogTitle>
          <DialogDescription className="mt-1 text-sm text-gray-500">
            Измените название и описание задачи
          </DialogDescription>

          <div className="mt-4 flex flex-col gap-3">
            <div>
              <label htmlFor="card-title" className="mb-1 block text-sm font-medium text-gray-700">
                Название
              </label>
              <input
                id="card-title"
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleSave()
                  }
                }}
                placeholder="Название карточки"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="card-description" className="mb-1 block text-sm font-medium text-gray-700">
                Описание
              </label>
              <textarea
                id="card-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSave()
                  }
                }}
                placeholder="Описание задачи..."
                rows={4}
                className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none"
              />
              <p className="mt-1 text-xs text-gray-400">
                Enter — сохранить, Shift+Enter — новая строка
              </p>
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-2">
            <DialogClose asChild>
              <button
                type="button"
                className="rounded-lg px-3 py-2 text-sm text-gray-500 transition hover:bg-gray-100"
              >
                Отмена
              </button>
            </DialogClose>
            <button
              type="button"
              onClick={handleSave}
              disabled={!title.trim() || isSaving}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              {isSaving ? 'Сохранение...' : 'Сохранить'}
            </button>
            {error && <span className="text-xs text-red-600">{error}</span>}
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}