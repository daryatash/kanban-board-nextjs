import { getAllBoards } from "../actions"
import BoardsListClient from "./BoardsListClient"

export default async function BoardsListContent() {
  const boards = await getAllBoards()
  return <BoardsListClient boards={boards} />
}