import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { join } from "path";
import { existsSync, readFileSync } from "fs";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const songId = searchParams.get("id");

    if (!songId) {
      return NextResponse.json(
        { error: "آیدی آهنگ الزامی است" },
        { status: 400 }
      );
    }

    const song = await prisma.song.findUnique({
      where: { id: songId },
    });

    if (!song) {
      return NextResponse.json(
        { error: "آهنگ پیدا نشد" },
        { status: 404 }
      );
    }

    const filePath = join(process.cwd(), "public", song.fileUrl);
    
    if (!existsSync(filePath)) {
      return NextResponse.json(
        { error: "فایل آهنگ یافت نشد" },
        { status: 404 }
      );
    }

    await prisma.song.update({
      where: { id: songId },
      data: { downloads: { increment: 1 } },
    });

    const fileBuffer = readFileSync(filePath);
    
    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Disposition": `attachment; filename="${song.artist} - ${song.title}.mp3"`,
      },
    });

  } catch (error) {
    console.error("خطا در دانلود آهنگ:", error);
    return NextResponse.json(
      { error: "خطا در دانلود آهنگ" },
      { status: 500 }
    );
  }
}