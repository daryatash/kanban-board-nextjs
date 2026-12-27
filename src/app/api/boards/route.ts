import { getCurrentUser } from "@/app/actions/actionsHelpers";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  const boards =
    user.role === "superuser"
      ? await prisma.board.findMany({
          include: { _count: { select: { columns: true } } },
        })
      : await prisma.board.findMany({
          where: { userId: user.id },
          include: { _count: { select: { columns: true } } },
        });

  return NextResponse.json(boards);
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Невалидный JSON в теле запроса" },
      { status: 400 },
    );
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title) {
    return NextResponse.json({ error: "title обязателен" }, { status: 400 });
  }

  const board = await prisma.board.create({
    data: {
      title,
      userId: user.id,
    },
  });

  return NextResponse.json(board, { status: 201 })
}
