import { Suspense } from 'react'
import BoardContent from './BoardContent'

type BoardPageProps = {
  params: Promise<{ id: string }>
}

export default function BoardPage({ params }: BoardPageProps) {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Загрузка доски...</div>}>
      <BoardContent params={params} />
    </Suspense>
  )
}