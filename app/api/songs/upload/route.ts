import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const file = formData.get("file") as File;
    const title = formData.get("title") as string;
    const artist = formData.get("artist") as string;
    const coverFile = formData.get("cover") as File;

    // اعتبارسنجی
    if (!file || !title || !artist) {
      return NextResponse.json(
        { error: "فایل صوتی، عنوان و نام هنرمند الزامی هستند" },
        { status: 400 }
      );
    }

    // بررسی نوع فایل
    if (!file.type.startsWith("audio/")) {
      return NextResponse.json(
        { error: "فایل باید صوتی باشد" },
        { status: 400 }
      );
    }

    // ایجاد پوشه‌ها اگر وجود ندارن
    const songsDir = join(process.cwd(), "public/songs");
    const coversDir = join(process.cwd(), "public/covers");
    
    await mkdir(songsDir, { recursive: true });
    await mkdir(coversDir, { recursive: true });

    // ذخیره فایل صوتی
    const audioBytes = await file.arrayBuffer();
    const audioBuffer = Buffer.from(audioBytes);
    const audioFileName = `${Date.now()}-${file.name}`;
    const audioPath = join(songsDir, audioFileName);
    await writeFile(audioPath, audioBuffer);

    // ذخیره کاور اگر آپلود شده
    let coverFileName = null;
    if (coverFile && coverFile.size > 0) {
      const coverBytes = await coverFile.arrayBuffer();
      const coverBuffer = Buffer.from(coverBytes);
      coverFileName = `${Date.now()}-${coverFile.name}`;
      const coverPath = join(coversDir, coverFileName);
      await writeFile(coverPath, coverBuffer);
    }

    // ذخیره در دیتابیس
    const song = await prisma.song.create({
      data: {
        title,
        artist,
        fileUrl: `/songs/${audioFileName}`,
        coverUrl: coverFileName ? `/covers/${coverFileName}` : null,
        duration: "0:00", // می‌تونی بعداً محاسبه کنی
        downloads: 0,
      },
    });

    return NextResponse.json(
      { 
        success: true, 
        message: "آهنگ با موفقیت آپلود شد",
        song 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("خطا در آپلود آهنگ:", error);
    return NextResponse.json(
      { error: "خطا در آپلود آهنگ" },
      { status: 500 }
    );
  }
}
