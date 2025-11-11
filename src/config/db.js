import { PrismaClient } from '@prisma/client';
import { config } from './index.js';

const db_url = config.db.url;
const prisma = new PrismaClient();
export async function dbconnect() {
  try {
     await prisma.$connect();   
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}
export { prisma };