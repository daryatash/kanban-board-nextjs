import { Suspense } from 'react'
import BoardContent from './BoardContent'
import BoardSkeleton from './BoardSkeleton'
import { getBoard } from '@/app/actions/actions'

type BoardPageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: BoardPageProps) {
  const { id } = await params

  try {
    const board = await getBoard(id)
    if (!board) {
      return { title: 'Доска не найдена' }
    }
    return {
      title: `${board.title}`,
      description: `Канбан-доска «${board.title}»`,
    }
  } catch {
    return { title: 'Доска не найдена' }
  }
}

export default function BoardPage({ params }: BoardPageProps) {
  return (
    <Suspense fallback={<BoardSkeleton />}>
      <BoardContent params={params} />
    </Suspense>
  )
}