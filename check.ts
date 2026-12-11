import 'dotenv/config'
import { PrismaClient } from './src/generated/prisma/client' // проверьте свой путь
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})
const prisma = new PrismaClient({ adapter, log: ['query', 'info', 'warn', 'error'], })

async function main() {
  const boards = await prisma.board.findMany({
    include: {
      columns: {
        include: {
          cards: true
        }
      }
    }
  })

  console.log('Количество досок:', boards.length)
  console.dir(boards, { depth: null }) // покажет всю структуру
}

main()
  .catch((e) => {
    console.error('Ошибка:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })