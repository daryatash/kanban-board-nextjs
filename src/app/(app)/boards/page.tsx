import { Suspense } from "react";
import BoardsListContent from "./BoardsListContent";
import BoardsSkeleton from "./BoardsSkeleton";

export default function BoardsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">Мои доски</h1>
      <Suspense fallback={<BoardsSkeleton />}>
        <BoardsListContent />
      </Suspense>
    </div>
  );
}
