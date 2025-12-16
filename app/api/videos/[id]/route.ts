// app/api/videos/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// دریافت یک ویدیو خاص
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const video = await prisma.video.findUnique({
      where: { id: params.id },
    });

    if (!video) {
      return NextResponse.json(
        { error: "ویدیو پیدا نشد" },
        { status: 404 }
      );
    }

    return NextResponse.json({ video });
  } catch (error) {
    console.error("خطا در دریافت ویدیو:", error);
    return NextResponse.json(
      { error: "خطا در دریافت ویدیو" },
      { status: 500 }
    );
  }
}

// به‌روزرسانی ویدیو
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { title, description, url, thumbnail, duration } = body;

    const video = await prisma.video.update({
      where: { id: params.id },
      data: {
        title,
        description,
        url,
        thumbnail,
        duration: duration ? parseInt(duration) : null,
      },
    });

    return NextResponse.json({
      success: true,
      message: "ویدیو با موفقیت به‌روز شد",
      video,
    });
  } catch (error) {
    console.error("خطا در به‌روزرسانی ویدیو:", error);
    return NextResponse.json(
      { error: "خطا در به‌روزرسانی ویدیو" },
      { status: 500 }
    );
  }
}

// حذف ویدیو
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.video.delete({
      where: { id: params.id },
    });

    return NextResponse.json({
      success: true,
      message: "ویدیو با موفقیت حذف شد",
    });
  } catch (error) {
    console.error("خطا در حذف ویدیو:", error);
    return NextResponse.json(
      { error: "خطا در حذف ویدیو" },
      { status: 500 }
    );
  }
}