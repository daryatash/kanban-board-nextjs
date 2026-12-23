'use client'

import { Dialog, DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@radix-ui/react-dialog"
import { useState, useTransition } from "react"

type ConfirmDialogProps = {
  title: string
  description: string
  confirmLabel?: string
  onConfirm: () => Promise<void>
  onClose: () => void
}

export default function ConfirmDialog({
  title,
  description,
  confirmLabel = 'Удалить',
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function handleConfirm() {
    startTransition(async () => {
      try {
        await onConfirm()
        onClose()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Ошибка')
      }
    })
  }

  return (
    <Dialog open={true} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-40 bg-black/50" />
        <DialogContent className="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-xl">
          <DialogTitle className="text-lg font-semibold text-gray-800">
            {title}
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm text-gray-500">
            {description}
          </DialogDescription>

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
              onClick={handleConfirm}
              disabled={isPending}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              {isPending ? 'Удаление...' : confirmLabel}
            </button>
            {error && <span className="text-xs text-red-600">{error}</span>}
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}