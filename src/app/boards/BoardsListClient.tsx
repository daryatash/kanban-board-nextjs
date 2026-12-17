'use client'

import { BoardWithCount, createBoard } from "../actions";
import InlineCreateForm from "../components/InlineCreateForm";
import BoardsItem from "./BoardsItem";

type BoardsListClientProps = {
  boards: BoardWithCount[];
};

export default function BoardsListClient({
  boards,
}: BoardsListClientProps) {

  if (boards.length === 0) {
    return (
      <div className="text-center text-gray-500">У вас пока нет досок</div>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {boards.map((board) => (
          <BoardsItem key={board.id} board={board} />
        ))}
      </ul>
      <InlineCreateForm
        buttonLabel="+ Создать доску"
        placeholder="Название доски..."
        onSave={(title) => createBoard(title)}
      />
    </>
  );
}
