/*
  Warnings:

  - You are about to drop the column `fullName` on the `codorder` table. All the data in the column will be lost.
  - Added the required column `name` to the `CODOrder` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productId` to the `CODOrder` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `codorder` DROP COLUMN `fullName`,
    ADD COLUMN `name` VARCHAR(191) NOT NULL,
    ADD COLUMN `productId` VARCHAR(191) NOT NULL;
