'use server'

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getBoard(id: string) {
  const board = await prisma.board.findUnique({
    where: { id },
    include: {
      columns: {
        include: {
          cards: true
        }
      }
    }
  })
  
  return board
}

export async function getAllBoards() {
  const boards = await prisma.board.findMany({
    include: {
      _count: {
        select: { columns: true },
      },
    }
  })
  
  return boards
}

export async function createCard(columnId: string, title: string, boardId: string) {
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