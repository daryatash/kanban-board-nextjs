import type { Card } from "@/generated/prisma/client";
import DeleteCard from "./DeleteCard";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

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
        <div className="flex shrink-0 gap-1">
          <button onClick={() => onEdit(card)} className="shrink-0 rounded p-1 text-xs text-gray-400 opacity-0 transition group-hover:opacity-100 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 32 32" data-name="Layer 1" id="Layer_1" xmlns="http://www.w3.org/2000/svg"><title/><path d="M14.13,12.48H7.4a.94.94,0,1,0,0,1.87h6.73a.94.94,0,0,0,0-1.87Z"/><path d="M11.6,16.69H7.4a.93.93,0,1,0,0,1.86h4.2a.93.93,0,1,0,0-1.86Z"/><path d="M28.48,6.86a.91.91,0,0,0-.28-.66L24.28,2.27a.94.94,0,0,0-1.32,0l-2.3,2.3H6.14A2.63,2.63,0,0,0,3.52,7.19V27.38A2.62,2.62,0,0,0,6.14,30h14.3a2.61,2.61,0,0,0,2.61-2.62V12.67L28.2,7.52A.94.94,0,0,0,28.48,6.86Zm-8,21.27H6.14a.75.75,0,0,1-.75-.75V7.19a.76.76,0,0,1,.75-.75H18.79L16.24,9a.92.92,0,0,0-.21.89v3.69a.92.92,0,0,0,.93.93h3.86a.94.94,0,0,0,.37-.07V27.38A.75.75,0,0,1,20.44,28.13Zm0-15.48H17.89V10l5.73-5.73,2.6,2.61Z"/></svg>
          </button>
          <DeleteCard cardId={card.id} boardId={boardId} />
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
