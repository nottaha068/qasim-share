/*
  Warnings:

  - A unique constraint covering the columns `[formId]` on the table `FormSettings` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `FormSettings_formId_key` ON `FormSettings`(`formId`);
