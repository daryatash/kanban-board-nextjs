import { requireUserOrRedirect } from "@/app/actions/actionsHelpers"
import { getAllBoards } from "../../actions/actions"
import BoardsListClient from "./BoardsListClient"

export default async function BoardsListContent() {
  await requireUserOrRedirect()
  const boards = await getAllBoards()
  return <BoardsListClient boards={boards} />
}