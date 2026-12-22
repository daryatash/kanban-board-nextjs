import { prisma } from "@/lib/prisma"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const userId = cookieStore.get('userId')?.value
  if (!userId) return null
  return prisma.user.findUnique({
    where: { id: userId }
  })
}

export async function requireUser() {
  const user = await getCurrentUser()
  if (!user) throw new Error('Не авторизован')
  return user
}

export async function requireBoardAccess(boardId: string) {
  const user = await requireUser()
  const board = await prisma.board.findUnique({
    where: { id: boardId },
    select: { userId: true },
  })
  if (!board) throw new Error('Доска не найдена')
  if (user.role !== 'superuser' && board.userId !== user.id) {
    throw new Error('Нет доступа к этой доске')
  }
  return user
}

export async function requireColumnAccess(columnId: string) {
  const column = await prisma.column.findUnique({
    where: { id: columnId },
    select: { boardId: true },
  })
  if (!column) throw new Error('Колонка не найдена')
  return requireBoardAccess(column.boardId)
}

export async function requireCardAccess(cardId: string) {
  const card = await prisma.card.findUnique({
    where: { id: cardId },
    select: { column: { select: { boardId: true } } },
  })
  if (!card) throw new Error('Карточка не найдена')
  return requireBoardAccess(card.column.boardId)
}

export async function requireUserOrRedirect() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  return user
}