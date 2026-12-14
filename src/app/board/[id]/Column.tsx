'use client'

import { ColumnWithCards } from "@/app/actions";
import AddCard from "./AddCard";
import SortableCard from "./SortableCard";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import type { Card } from "@/generated/prisma/client";

type ColumnProps = {
  column: ColumnWithCards;
  boardId: string;
  onEdit: (card: Card) => void
};
export default function Column({ column, boardId, onEdit }: ColumnProps) {
  const { setNodeRef } = useDroppable({ id: column.id })

  return (
    <div 
      ref={setNodeRef}
      className="flex w-72 shrink-0 flex-col rounded-xl bg-gray-100 p-3"
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
          {column.title}
        </h2>
        <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">
          {column.cards.length}
        </span>
      </div>
      <SortableContext
        items={column.cards.map((card) => card.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul className="flex flex-col gap-2">
          {column.cards.map((card) => (
            <SortableCard key={card.id} card={card} boardId={boardId} onEdit={onEdit} />
          ))}
        </ul>
      </SortableContext>

      <AddCard columnId={column.id} boardId={boardId} />
    </div>
  );
}
