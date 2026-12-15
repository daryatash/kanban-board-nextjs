"use client";

import { ColumnWithCards, deleteColumn, renameColumn } from "@/app/actions";
import AddCard from "./AddCard";
import SortableCard from "./SortableCard";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import type { Card } from "@/generated/prisma/client";
import DeleteButton from "./DeleteButton";
import EditButton from "./EditButton";
import { useState } from "react";

type ColumnProps = {
  column: ColumnWithCards;
  boardId: string;
  onEdit: (card: Card) => void;
};
export default function Column({ column, boardId, onEdit }: ColumnProps) {
  const { setNodeRef } = useDroppable({ id: column.id });

  const [title, setTitle] = useState(column.title);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  async function handleRename() {
    if (!title.trim() || isSaving) return;
    setIsSaving(true);
    try {
      await renameColumn(column.id, boardId, title);
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div
      ref={setNodeRef}
      className="group flex w-72 shrink-0 flex-col rounded-xl bg-gray-100 p-3"
    >
      <div className="mb-3 flex items-center gap-2 px-1">
        {isEditing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleRename();
              }
              if (e.key === "Escape") {
                setIsEditing(false);
                setTitle(column.title);
              }
            }}
            onBlur={() => {
              setIsEditing(false);
              setTitle(column.title);
            }}
            className="w-full rounded border border-blue-500 px-1 py-0.5 text-sm font-semibold uppercase tracking-wide text-gray-600 focus:outline-none"
          />
        ) : (
          <>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
              {column.title}
            </h2>
            <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">
              {column.cards.length}
            </span>
          </>
        )}

        <div className="ml-auto flex shrink-0 items-center gap-1 opacity-0 transition group-hover:opacity-100">
          {!isEditing && (
            <EditButton
              onEdit={() => {
                setTitle(column.title);
                setIsEditing(true);
              }}
              ariaLabel="Изменить название колонки"
            />
          )}
          {!isEditing && (
            <DeleteButton
              onDelete={() => deleteColumn(column.id)}
              ariaLabel="Удалить колонку"
            />
          )}
        </div>
      </div>
      <SortableContext
        items={column.cards.map((card) => card.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul className="flex flex-col gap-2">
          {column.cards.map((card) => (
            <SortableCard
              key={card.id}
              card={card}
              boardId={boardId}
              onEdit={onEdit}
            />
          ))}
        </ul>
      </SortableContext>

      <AddCard columnId={column.id} boardId={boardId} />
    </div>
  );
}
