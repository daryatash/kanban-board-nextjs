import { useState } from "react";

type UseHandleRenameProps = {
  onRename: (value: string) => Promise<void>;
  initialValue: string;
};

export function useHandleRename({ onRename, initialValue }: UseHandleRenameProps) {
  const [title, setTitle] = useState(initialValue);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  async function handleRename() {
    const trimmed = title.trim()
    if (!trimmed || isSaving) return;
    setIsSaving(true);
    try {
      await onRename(trimmed);
      setIsEditing(false);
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
  };
}
