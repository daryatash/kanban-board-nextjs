import { createBoard, getAllBoards } from "../actions";
import Link from "next/link";
import InlineCreateForm from "../components/InlineCreateForm";
import AddBoard from "./AddBoard";

export default async function BoardsList() {
  const boards = await getAllBoards();

  if (boards.length === 0) {
    return (
      <div className="text-center text-gray-500">У вас пока нет досок</div>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {boards.map((board) => (
          <li key={board.id}>
            <Link
              href={`/board/${board.id}`}
              className="block rounded-xl bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <h2 className="text-lg font-medium text-gray-800">
                {board.title}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {board._count.columns} колонок
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <AddBoard />
    </>
  );
}
