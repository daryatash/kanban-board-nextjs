/*
  Warnings:

  - You are about to drop the column `columnId` on the `card` table. All the data in the column will be lost.
  - You are about to drop the column `boardId` on the `column` table. All the data in the column will be lost.
  - Added the required column `column_id` to the `card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `board_id` to the `column` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "card" DROP CONSTRAINT "card_columnId_fkey";

-- DropForeignKey
ALTER TABLE "column" DROP CONSTRAINT "column_boardId_fkey";

-- AlterTable
ALTER TABLE "card" DROP COLUMN "columnId",
ADD COLUMN     "column_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "column" DROP COLUMN "boardId",
ADD COLUMN     "board_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "column" ADD CONSTRAINT "column_board_id_fkey" FOREIGN KEY ("board_id") REFERENCES "board"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "card" ADD CONSTRAINT "card_column_id_fkey" FOREIGN KEY ("column_id") REFERENCES "column"("id") ON DELETE CASCADE ON UPDATE CASCADE;
