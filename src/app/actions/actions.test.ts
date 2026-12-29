import { expect, describe, it, vi, beforeEach } from "vitest";
import { createBoard, deleteBoard } from "./actions";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    board: {
      create: vi.fn(async () => ({ id: "b1", title: "Test" })),
      findUnique: vi.fn(async () => ({ userId: "user-2" })),
      delete: vi.fn(),
    },
    user: {
      findUnique: vi.fn(async () => ({ id: "user-1", role: "user" })),
    },
  },
}));
vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({ get: () => ({ value: "user-1" }) })),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

describe("createBoard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("creates a board for the current user", async () => {
    await createBoard("My board");
    expect(prisma.board.create).toHaveBeenCalledWith({
      data: { title: "My board", userId: "user-1" },
    });
  });

  it("throws when user is not authenticated", async () => {
    vi.mocked(cookies).mockResolvedValueOnce({
      get: () => undefined,
    } as any);
    await expect(createBoard("My board")).rejects.toThrow("Не авторизован");
    expect(prisma.board.create).not.toHaveBeenCalled();
  });

  it("throws when prisma.create fails", async () => {
    vi.mocked(prisma.board.create).mockRejectedValueOnce(new Error("DB error"));

    await expect(createBoard("My Board")).rejects.toThrow("DB error");
  });
});

describe("deleteBoard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("throws when user tries to delete someone else board", async () => {
    await expect(deleteBoard("board-1")).rejects.toThrow("Нет доступа");
    expect(prisma.board.delete).not.toHaveBeenCalled();
  });
});
