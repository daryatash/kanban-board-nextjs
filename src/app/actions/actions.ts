'use server'

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { requireBoardAccess, requireCardAccess, requireColumnAccess, requireUser } from "./actionsHelpers";

export async function getBoard(id: string) {
  await requireBoardAccess(id)
  const board = await prisma.board.findUnique({
    where: { id },
    include: {
      columns: {
        orderBy: { position: 'asc' },
        include: {
          cards: {
            orderBy: { position: 'asc' },
          }
        }
      }
    }
  })
  
  return board
}


export type BoardWithColumns = NonNullable<Awaited<ReturnType<typeof getBoard>>>
export type ColumnWithCards = BoardWithColumns['columns'][number]
export type BoardWithCount = Awaited<ReturnType<typeof getAllBoards>>[number]

export async function getAllBoards() {
  const user = await requireUser()
  
  if (user.role === 'superuser') {
    return prisma.board.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { columns: true } } },
    })
  }
  
  return prisma.board.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { columns: true } } },
  })
}

export async function createBoard(title: string) {
  const user = await requireUser()
  await prisma.board.create({
    data: {
      title,
      userId: user.id
    }
  })

  revalidatePath('/boards')
}

export async function deleteBoard(boardId: string) {
  await requireBoardAccess(boardId)
  await prisma.board.delete({
    where: {
      id: boardId
    }
  })

  revalidatePath('/boards')
}

export async function renameBoard(boardId: string, title: string) {
  await requireBoardAccess(boardId)
  await prisma.board.update({
    where: { id: boardId },
    data: { title }
  })

  revalidatePath(`/board/${boardId}`)
}

export async function createColumn(boardId: string, title: string) {
  await requireBoardAccess(boardId)
  const lastColumn = await prisma.column.findFirst({
    where: { boardId },
    orderBy: { position: 'desc' },
    select: { position: true }
  })

  const nextPosition = lastColumn ? lastColumn.position + 1 : 0

  await prisma.column.create({
    data: {
      title,
      boardId,
      position: nextPosition
    }
  })

  revalidatePath(`/board/${boardId}`)
}

export async function renameColumn(columnId: string, boardId: string, title: string) {
  await requireColumnAccess(columnId)
  await prisma.column.update({
    where: { id: columnId },
    data: { title }
  })

  revalidatePath(`/board/${boardId}`)
}

export async function deleteColumn(columnId: string) {
  await requireColumnAccess(columnId)
  const column = await prisma.column.findUnique({
    where: { id: columnId },
    select: {
      boardId: true,
      position: true,
    }
  })

  if (!column) return
  
  await prisma.$transaction(async (tx) => {
    await tx.column.delete({
      where: { id: columnId }
    })

    await tx.column.updateMany({
      where: {
        boardId: column.boardId,
        position: { gt: column.position }
      },
      data: {
        position: { decrement: 1 }
      }
    })
  }, {
    maxWait: 10000,
    timeout: 15000,
  })

  revalidatePath(`/board/${column.boardId}`)
}

export async function createCard(columnId: string, title: string, boardId: string) {
  await requireColumnAccess(columnId)
  const lastCard = await prisma.card.findFirst({
    where: { columnId },
    orderBy: { position: 'desc' },
    select: { position: true }
  })

  const nextPosition = lastCard ? lastCard.position + 1 : 0
  await prisma.card.create({
    data: {
      title,
      columnId,
      position: nextPosition
    }
  })

  revalidatePath(`/board/${boardId}`)
}

export async function deleteCard(cardId: string, boardId: string) {
  await requireCardAccess(cardId)
  await prisma.$transaction(async (tx) => {
    const card = await tx.card.findUnique({
      where: { id: cardId },
      select: {
        columnId: true,
        position: true,
      }
    })

    if (!card) return

    await tx.card.delete({
      where: { id: cardId }
    })

    await tx.card.updateMany({
      where: {
        columnId: card.columnId,
        position: { gt: card.position }
      },
      data: {
        position: { decrement: 1 }
      }
    })
  }, {
    maxWait: 10000,
    timeout: 15000,
  })

  revalidatePath(`/board/${boardId}`)
}

export async function updateCard(
  cardId: string, 
  title: string, 
  description: string | null,
  boardId: string
) {
  await requireCardAccess(cardId)
  await prisma.card.update({
    where: {
      id: cardId
    },
    data: {
      title,
      description
    }
  })
  revalidatePath(`/board/${boardId}`)
}

type CardPosition = { id: string; position: number }

export async function updateCardPositions(
  activeColumnId: string,
  overColumnId: string,
  activeCards: CardPosition[],
  overCards: CardPosition[],
  boardId: string
) {
  await requireColumnAccess(activeColumnId)
  await requireColumnAccess(overColumnId)
  await prisma.$transaction([
    ...activeCards.map((card, index) => 
      prisma.card.update({
        where: { id: card.id },
        data: {
          columnId: activeColumnId,
          position: index
        }
      })
    ),
    ...overCards.map((card, index) =>
      prisma.card.update({
        where: { id: card.id },
        data: { 
          columnId: overColumnId, 
          position: index 
        },
      })
    ),
  ],
  {
    maxWait: 10000,
    timeout: 15000,
  })
  revalidatePath(`/board/${boardId}`)
}