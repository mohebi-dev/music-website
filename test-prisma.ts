// @ts-check
require('ts-node').register(); // فعال کردن ts-node

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    const song = await prisma.song.findFirst();
    console.log('Test Result:', song || 'No songs found in database');
  } catch (error) {
    console.error('Prisma Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();