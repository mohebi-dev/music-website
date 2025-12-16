
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const songs = await prisma.song.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ songs });
  } catch (error) {
    console.error("خطا در دریافت آهنگ‌ها:", error);
    return NextResponse.json(
      { error: "خطا در دریافت آهنگ‌ها" },
      { status: 500 }
    );
  }
}
