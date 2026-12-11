import { deleteCard, getBoard } from "@/app/actions"
import AddCard from "./AddCard"
import DeleteCard from "./DeleteCard";

type BoardContentProps = {
  params: Promise<{ id: string }>
};

export default async function BoardContent({ params }: BoardContentProps) {
  const { id } = await params
  const board = await getBoard(id)

  if (!board) return <div className="p-8 text-center text-gray-500">Доска не найдена</div>

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">
        {board.title}
      </h1>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {board.columns.map((col) => (
          <div
            key={col.id}
            className="flex w-72 shrink-0 flex-col rounded-xl bg-gray-100 p-3"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
                {col.title}
              </h2>
              <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">
                {col.cards.length}
              </span>
            </div>

            <ul className="flex flex-col gap-2">
              {col.cards.map((card) => (
                <li
                  key={card.id}
                  className="group cursor-grab rounded-lg bg-white p-3 shadow-sm transition hover:shadow-md active:cursor-grabbing"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm text-gray-800">{card.title}</p>
                    <DeleteCard cardId={card.id} boardId={id} />
                  </div>
                  {card.description && (
                    <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                      {card.description}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <AddCard
              columnId={col.id}
              boardId={id}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
