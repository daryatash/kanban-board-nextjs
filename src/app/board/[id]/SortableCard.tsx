import type { Card } from "@/generated/prisma/client";
import DeleteCard from "./DeleteCard";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type SortableCardProps = {
  card: Card;
  boardId: string;
};

export default function SortableCard({ card, boardId }: SortableCardProps) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className="group cursor-grab rounded-lg bg-white p-3 shadow-sm transition hover:shadow-md active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <p 
          {...attributes} 
          {...listeners} 
          className="text-sm text-gray-800"
        >
          {card.title}
        </p>
        <DeleteCard cardId={card.id} boardId={boardId} />
      </div>
      {card.description && (
        <p className="mt-1 text-xs text-gray-500 line-clamp-2">
          {card.description}
        </p>
      )}
    </li>
  );
}
