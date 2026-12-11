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

export async function createCard(columnId: string, title: string, boardId: string) {
  await prisma.card.create({
    data: {
      title,
      columnId,
      position: 0
    }
  })

  revalidatePath(`/board/${boardId}`)
}