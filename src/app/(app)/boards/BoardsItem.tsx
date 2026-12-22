import Link from "next/link";
import { BoardWithCount, deleteBoard, renameBoard } from "../../actions/actions";
import { useState } from "react";
import { useHandleRename } from "../../hooks/useHandleRename";
import EditButton from "../../components/EditButton";
import ConfirmDialog from "../../components/ConfirmDialog";

type BoardsItemProps = {
  board: BoardWithCount;
};

export default function BoardsItem({ board }: BoardsItemProps) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const {
    title,
    setTitle,
    isEditing,
    setIsEditing,
    isSaving,
    setIsSaving,
    handleRename,
  } = useHandleRename({
    onRename: (title) => renameBoard(board.id, title),
    initialValue: board.title,
  });

  return (
    <>
      <li className="group relative rounded-xl bg-white p-4 shadow-sm transition hover:shadow-md">
        {isEditing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleRename();
              }
              if (e.key === "Escape") {
                setIsEditing(false);
                setTitle(board.title);
              }
            }}
            onBlur={() => {
              setIsEditing(false);
              setTitle(board.title);
            }}
            className="w-full rounded border border-blue-500 px-1 py-0.5 text-lg font-medium text-gray-800 focus:outline-none"
          />
        ) : (
          <Link href={`/board/${board.id}`} className="block">
            <h2 className="text-lg font-medium text-gray-800">{board.title}</h2>
          </Link>
        )}
        <p className="mt-1 text-sm text-gray-500">
          {board._count.columns} колонок
        </p>
        <div className="absolute right-2 top-2 flex shrink-0 items-center gap-1 opacity-0 transition group-hover:opacity-100">
          {!isEditing && (
            <EditButton
              onEdit={() => {
                setTitle(board.title);
                setIsEditing(true);
              }}
              ariaLabel="Изменить название доски"
            />
          )}
          {!isEditing && (
            <button
              onClick={() => setIsConfirmOpen(true)}
              className="shrink-0 rounded p-1 text-xs text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              aria-label="Удалить доску"
            >
              ✕
            </button>
          )}
        </div>
      </li>
      {isConfirmOpen && (
        <ConfirmDialog
          title="Удалить доску?"
          description={`Доска «${board.title}» и все её колонки (${board._count.columns}) будут удалены безвозвратно.`}
          onConfirm={() => deleteBoard(board.id)}
          onClose={() => setIsConfirmOpen(false)}
        />
      )}
    </>
  );
}
