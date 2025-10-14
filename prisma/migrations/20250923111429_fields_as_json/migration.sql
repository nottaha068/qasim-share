/*
  Warnings:

  - You are about to alter the column `sessionId` on the `form` table. The data in that column could be lost. The data in that column will be cast from `VarChar(255)` to `VarChar(191)`.
  - You are about to drop the `formfield` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `buttonText` on table `form` required. This step will fail if there are existing NULL values in that column.
  - Made the column `primaryColor` on table `form` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `form` ADD COLUMN `fields` JSON NOT NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NULL,
    MODIFY `buttonText` VARCHAR(191) NOT NULL,
    MODIFY `primaryColor` VARCHAR(191) NOT NULL,
    MODIFY `sessionId` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `formfield`;
