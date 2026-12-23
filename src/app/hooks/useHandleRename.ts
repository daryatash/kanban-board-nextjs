import { useState } from "react";

type UseHandleRenameProps = {
  onRename: (value: string) => Promise<void>;
  initialValue: string;
};

export function useHandleRename({ onRename, initialValue }: UseHandleRenameProps) {
  const [title, setTitle] = useState(initialValue);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState<string | null>(null)
  
  async function handleRename() {
    const trimmed = title.trim()
    if (!trimmed || isSaving) return;
    setIsSaving(true);
    try {
      await onRename(trimmed);
      setIsEditing(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка сохранения')
    } finally {
      setIsSaving(false);
    }
  }

  return {
    title,
    setTitle,
    isEditing,
    setIsEditing,
    isSaving,
    setIsSaving,
    handleRename,
    error
  };
}
