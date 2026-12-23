import { useState } from "react";

type UseHandleSubmitProps = {
  onSave: (value: string) => Promise<void>
}

export function useHandleSubmit({ onSave }: UseHandleSubmitProps) {
  const [title, setTitle] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    const trimmed = title.trim()
    if (!trimmed || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onSave(trimmed);
      setTitle("");
      setIsEditing(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка сохранения')
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    title,
    setTitle,
    isEditing,
    setIsEditing,
    isSubmitting,
    setIsSubmitting,
    handleSubmit,
    error
  }
}
