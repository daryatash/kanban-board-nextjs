import { Suspense } from 'react'
import BoardContent from './BoardContent'
import BoardSkeleton from './BoardSkeleton'

type BoardPageProps = {
  params: Promise<{ id: string }>
}

export default function BoardPage({ params }: BoardPageProps) {
  return (
    <Suspense fallback={<BoardSkeleton />}>
      <BoardContent params={params} />
    </Suspense>
  )
}