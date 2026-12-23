export default function BoardSkeleton() {
  return (
    <div 
      className="min-h-screen bg-gray-50 p-6"
      aria-busy="true"
      aria-label="Загрузка доски"
    >
      <div className="mb-6 h-8 w-64 animate-pulse rounded bg-gray-200" />
      <div className="flex gap-4 overflow-x-auto pb-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex w-72 shrink-0 flex-col rounded-xl bg-gray-100 p-3">
            <div className="mb-3 h-5 w-24 animate-pulse rounded bg-gray-200" />
            <div className="flex flex-col gap-2">
              {Array.from({ length: 2 }).map((_, j) => (
                <div key={j} className="h-20 animate-pulse rounded-lg bg-white p-3">
                  <div className="mb-2 h-4 w-full rounded bg-gray-200" />
                  <div className="h-3 w-2/3 rounded bg-gray-200" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}