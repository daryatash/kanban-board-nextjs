"use client";

import { BoardWithColumns, createColumn, updateCardPositions } from "@/app/actions";
import Column from "./Column";
import {
  closestCorners,
  DndContext,
  DragEndEvent,
  DragOverEvent,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useState, useEffect } from "react";
import type { Card } from "@/generated/prisma/client";
import EditCardModal from "./EditCardModal";
import AddColumn from "./AddColumn";
import InlineCreateForm from "@/app/components/InlineCreateForm";

type BoardClientProps = {
  board: BoardWithColumns;
};

export default function BoardClient({ board }: BoardClientProps) {
  const [columns, setColumns] = useState(board.columns);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  useEffect(() => {
    setColumns(board.columns);
  }, [board.columns]);

  function handleEdit(card: Card) {
    setEditingCard(card);
  }

  // function handleCardSaved(updatedCard: Card) {
  //   setColumns(prev => prev.map(col => ({
  //     ...col,
  //     cards: col.cards.map(card => card.id === updatedCard.id ? updatedCard : card)
  //   })))
  //   setEditingCard(null)
  // }

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function findColumn(id: string) {
    const column = columns.find((c) => c.id === id);
    if (column) return column;
    return columns.find((c) => c.cards.some((card) => card.id === id));
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const activeColumn = findColumn(activeId);
    const overColumn = findColumn(overId);

    if (!activeColumn || !overColumn || activeColumn.id === overColumn.id)
      return;

    setColumns((prev) => {
      const activeCards = [...activeColumn.cards];
      const overCards = [...overColumn.cards];

      const cardIndex = activeCards.findIndex((c) => c.id === activeId);
      if (cardIndex === -1) return prev;

      const [movedCard] = activeCards.splice(cardIndex, 1);

      const overIndex = overCards.findIndex((c) => c.id === overId);
      const insertIndex = overIndex >= 0 ? overIndex : overCards.length;

      overCards.splice(insertIndex, 0, movedCard);

      return prev.map((col) => {
        if (col.id === activeColumn.id) return { ...col, cards: activeCards };
        if (col.id === overColumn.id) return { ...col, cards: overCards };
        return col;
      });
    });
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const activeColumn = findColumn(activeId);
    const overColumn = findColumn(overId);

    if (!activeColumn || !overColumn) return;

    // Случай 1: over — колонка
    if (overId === overColumn.id) {
      const activeCards = activeColumn.cards.filter((c) => c.id !== activeId);
      const overCards = [...overColumn.cards];

      // Если карточка уже в колонке — перемещаем в конец
      if (activeColumn.id === overColumn.id) {
        const movedCard = activeColumn.cards.find((c) => c.id === activeId);
        if (!movedCard) return;
        const newCards = [...activeCards, movedCard];
        setColumns((prev) =>
          prev.map((col) =>
            col.id === activeColumn.id ? { ...col, cards: newCards } : col,
          ),
        );
        await updateCardPositions(
          activeColumn.id,
          activeColumn.id,
          newCards.map((c, i) => ({ id: c.id, position: i })),
          [],
          board.id,
        );
        return;
      }

      // Карточка из другой колонки — добавляем в конец
      const movedCard = activeColumn.cards.find((c) => c.id === activeId);
      if (!movedCard) return;
      const newOverCards = [...overCards, movedCard];
      setColumns((prev) =>
        prev.map((col) => {
          if (col.id === activeColumn.id) return { ...col, cards: activeCards };
          if (col.id === overColumn.id) return { ...col, cards: newOverCards };
          return col;
        }),
      );
      await updateCardPositions(
        activeColumn.id,
        overColumn.id,
        activeCards.map((c, i) => ({ id: c.id, position: i })),
        newOverCards.map((c, i) => ({ id: c.id, position: i })),
        board.id,
      );
      return;
    }

    // Случай 2: over — карточка
    if (activeColumn.id === overColumn.id) {
      const cards = [...activeColumn.cards];
      const oldIndex = cards.findIndex((c) => c.id === activeId);
      const newIndex = cards.findIndex((c) => c.id === overId);
      if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return;
      const newCards = arrayMove(cards, oldIndex, newIndex);
      setColumns((prev) =>
        prev.map((col) =>
          col.id === activeColumn.id ? { ...col, cards: newCards } : col,
        ),
      );
      await updateCardPositions(
        activeColumn.id,
        activeColumn.id,
        newCards.map((c, i) => ({ id: c.id, position: i })),
        [],
        board.id,
      );
      return;
    }

    // Случай 3: over — карточка из другой колонки
    const activeCards = activeColumn.cards.map((c, i) => ({
      id: c.id,
      position: i,
    }));
    const overCards = overColumn.cards.map((c, i) => ({
      id: c.id,
      position: i,
    }));
    await updateCardPositions(
      activeColumn.id,
      overColumn.id,
      activeCards,
      overCards,
      board.id,
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">
        {board.title}
      </h1>

      <DndContext
        sensors={sensors}
        collisionDetection={(args) => {
          const pointerCollisions = pointerWithin(args);
          // Исключаем саму перетаскиваемую карточку из коллизий
          const filtered = pointerCollisions.filter(
            (collision) => collision.id !== args.active.id,
          );
          if (filtered.length > 0) return filtered;
          return closestCorners(args);
        }}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        {" "}
        {/* closestCorners находит ближайшую колонку по расстоянию между углами, а не требует прямого наложения */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => (
            <Column
              key={column.id}
              column={column}
              boardId={board.id}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </DndContext>
      {editingCard && (
        <EditCardModal
          card={editingCard}
          boardId={board.id}
          onClose={() => setEditingCard(null)}
        />
      )}
      <InlineCreateForm
        buttonLabel="+ Добавить колонку"
        placeholder="Введите название колонки..."
        onSave={(title) => createColumn(board.id, title)}
      />
    </div>
  );
}
