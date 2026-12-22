import type { Card } from "@/generated/prisma/client";
import DeleteButton from "./DeleteButton";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { deleteCard } from "@/app/actions/actions";
import EditButton from "../../../components/EditButton";

type SortableCardProps = {
  card: Card;
  boardId: string;
  onEdit: (card: Card) => void
};

export default function SortableCard({ card, boardId, onEdit }: SortableCardProps) {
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
      className="group/card cursor-grab rounded-lg bg-white p-3 shadow-sm transition hover:shadow-md active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <p 
          {...attributes} 
          {...listeners} 
          className="text-sm text-gray-800"
        >
          {card.title}
        </p>
        <div className="flex shrink-0 gap-1 opacity-0 transition group-hover/card:opacity-100">
          <EditButton onEdit={() => onEdit(card)} ariaLabel="Редактировать карточку" />
          <DeleteButton ariaLabel="Удалить карточку" onDelete={() => deleteCard(card.id, boardId)} />
        </div>
      </div>
      {card.description && (
        <p className="mt-1 text-xs text-gray-500 line-clamp-2">
          {card.description}
        </p>
      )}
    </li>
  );
}
