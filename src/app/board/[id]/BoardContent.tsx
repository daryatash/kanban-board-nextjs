import { getBoard } from "@/app/actions"
import BoardClientWrapper from "./BoardClientWrapper";

type BoardContentProps = {
  params: Promise<{ id: string }>
};

export default async function BoardContent({ params }: BoardContentProps) {
  const { id } = await params
  const board = await getBoard(id)

  if (!board) return <div className="p-8 text-center text-gray-500">Доска не найдена</div>

  return (
    <BoardClientWrapper board={board} />
  )
}
