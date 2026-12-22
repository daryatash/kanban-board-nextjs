import "dotenv/config";
import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.board.upsert({
    where: { id: "seed-board-1" },
    update: {},
    create: {
      id: "seed-board-1",
      title: "Моя первая доска",
      columns: {
        create: [
          {
            title: "To Do",
            position: 0,
            cards: {
              create: [
                { title: "Изучить Prisma", position: 0 },
                { title: "Сделать drag&drop", position: 1 },
              ],
            },
          },
          {
            title: "In Progress",
            position: 1,
            cards: {
              create: [{ title: "Пишу seed", position: 0 }],
            },
          },
          {
            title: "Done",
            position: 2,
            cards: {
              create: [{ title: "Настроить PostgreSQL", position: 0 }],
            },
          },
        ],
      },
    },
  });

  await prisma.user.upsert({
    where: { username: "user" },
    update: {},
    create: { username: "user", password: "user123", role: "user" },
  });

  await prisma.user.upsert({
    where: { username: "superuser" },
    update: {},
    create: { username: "superuser", password: "super123", role: "superuser" },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
