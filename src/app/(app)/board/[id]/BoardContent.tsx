import { getBoard } from "@/app/actions/actions"
import BoardClientWrapper from "./BoardClientWrapper";
import { requireUserOrRedirect } from "@/app/actions/actionsHelpers";
import { notFound, redirect } from "next/navigation";

type BoardContentProps = {
  params: Promise<{ id: string }>
};

export default async function BoardContent({ params }: BoardContentProps) {
  await requireUserOrRedirect()
  const { id } = await params

  let board
  try {
    board = await getBoard(id)
  } catch {
    // redirect('/boards')
    notFound()
  }

  if (!board) return <div className="p-8 text-center text-gray-500">Доска не найдена</div>

  return (
    <BoardClientWrapper board={board} />
  )
}
