// app/api/videos/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// دریافت همه ویدیوها
export async function GET() {
  try {
    const videos = await prisma.video.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(videos);
  } catch (error) {
    console.error("خطا در دریافت ویدیوها:", error);
    return NextResponse.json(
      { error: "خطا در دریافت ویدیوها" },
      { status: 500 }
    );
  }
}

// ایجاد ویدیوی جدید
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, url, thumbnail, duration } = body;

    // اعتبارسنجی
    if (!title || !url) {
      return NextResponse.json(
        { error: "عنوان و لینک ویدیو الزامی هستند" },
        { status: 400 }
      );
    }

    const video = await prisma.video.create({
      data: {
        title,
        description,
        url,
        thumbnail,
        duration: duration ? parseInt(duration) : null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "ویدیو با موفقیت ایجاد شد",
        video,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("خطا در ایجاد ویدیو:", error);
    return NextResponse.json(
      { error: "خطا در ایجاد ویدیو" },
      { status: 500 }
    );
  }
}