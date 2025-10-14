/*
  Warnings:

  - You are about to drop the `submission` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `submissionvalue` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `sessionId` to the `Form` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `form` ADD COLUMN `sessionId` VARCHAR(255) NOT NULL;

-- DropTable
DROP TABLE `submission`;

-- DropTable
DROP TABLE `submissionvalue`;
