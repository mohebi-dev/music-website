import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // روش dynamic import
    const { PrismaClient } = await import('@prisma/client');
    const prisma = new PrismaClient();
    
    const songs = await prisma.song.findMany();
    
    return NextResponse.json({
      success: true,
      count: songs.length,
      message: "Prisma Client works with dynamic import!"
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message,
      stack: error.stack
    }, { status: 500 });
  }
}