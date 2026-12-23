export default function BoardsSkeleton() {
  return (
    <div 
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      aria-busy="true"
      aria-label="Загрузка списка досок"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-xl bg-white p-4 shadow-sm">
          <div className="mb-2 h-6 w-3/4 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-1/3 animate-pulse rounded bg-gray-200" />
        </div>
      ))}
    </div>
  )
}