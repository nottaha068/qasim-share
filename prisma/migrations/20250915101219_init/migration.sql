/*
  Warnings:

  - You are about to drop the column `title` on the `form` table. All the data in the column will be lost.
  - You are about to drop the `field` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE `form` DROP COLUMN `title`;

-- DropTable
DROP TABLE `field`;

-- CreateTable
CREATE TABLE `FormField` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `formId` INTEGER NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `orderIndex` INTEGER NOT NULL DEFAULT 0,
    `label` VARCHAR(191) NULL,
    `placeholder` VARCHAR(191) NULL,
    `width` VARCHAR(191) NULL,
    `required` BOOLEAN NOT NULL DEFAULT false,
    `backgroundColor` VARCHAR(191) NULL,
    `borderColor` VARCHAR(191) NULL,
    `textColor` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
