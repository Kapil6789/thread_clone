/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "User" ALTER COLUMN "profilePic" SET DEFAULT 'https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250&r=pg&d=mm';

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
