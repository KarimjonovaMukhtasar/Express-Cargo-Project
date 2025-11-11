/*
  Warnings:

  - The `role` column on the `admin` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `role` column on the `client` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('admin', 'client');

-- AlterTable
ALTER TABLE "admin" ALTER COLUMN "is_creator" DROP NOT NULL,
ALTER COLUMN "is_creator" SET DEFAULT true,
ALTER COLUMN "is_active" DROP NOT NULL,
ALTER COLUMN "is_active" SET DEFAULT false,
ALTER COLUMN "description" DROP NOT NULL,
DROP COLUMN "role",
ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'admin';

-- AlterTable
ALTER TABLE "client" DROP COLUMN "role",
ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'client';

-- AlterTable
ALTER TABLE "currency_type" ALTER COLUMN "description" DROP NOT NULL;

-- AlterTable
ALTER TABLE "operation" ALTER COLUMN "operation_date" DROP NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;

-- AlterTable
ALTER TABLE "order" ALTER COLUMN "summa" DROP NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;

-- AlterTable
ALTER TABLE "status" ALTER COLUMN "description" DROP NOT NULL;
