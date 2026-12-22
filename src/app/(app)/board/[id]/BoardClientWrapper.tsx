'use client'

import { BoardWithColumns } from "@/app/actions/actions"
import dynamic from "next/dynamic"

const BoardClient = dynamic(() => import('./BoardClient'), {
  ssr: false,
  loading: () => <div className="p-8 text-center text-gray-500">Загрузка доски...</div>,
})

export default function BoardClientWrapper(props: { board: BoardWithColumns }) {
  return <BoardClient {...props} />
}