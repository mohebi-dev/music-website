import { NextRequest, NextResponse } from "next/server";
import { unlink } from "fs/promises";
import { join } from "path";
import prisma from "@/lib/prisma";

interface Params {
  params: Promise<{ id: string }>;
}

// DELETE: حذف اسلاید
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    
    // پیدا کردن اسلاید
    const sliderImage = await prisma.sliderImage.findUnique({
      where: { id }
    });

    if (!sliderImage) {
      return NextResponse.json(
        { error: "اسلاید پیدا نشد" },
        { status: 404 }
      );
    }

    // حذف فایل عکس
    const imagePath = join(process.cwd(), "public", sliderImage.imageUrl);
    try {
      await unlink(imagePath);
    } catch (err) {
      console.log("خطا در حذف فایل:", err);
    }

    // حذف از دیتابیس
    await prisma.sliderImage.delete({
      where: { id }
    });

    return NextResponse.json({
      success: true,
      message: "اسلاید با موفقیت حذف شد"
    });

  } catch (error) {
    console.error("خطا در حذف اسلاید:", error);
    return NextResponse.json(
      { error: "خطا در حذف اسلاید" },
      { status: 500 }
    );
  }
}

// PATCH: به‌روزرسانی اسلاید
export async function PATCH(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const body = await request.json();

    const sliderImage = await prisma.sliderImage.update({
      where: { id },
      data: {
        title: body.title,
        link: body.link,
        order: body.order,
        active: body.active
      }
    });

    return NextResponse.json({
      success: true,
      sliderImage
    });

  } catch (error) {
    console.error("خطا در به‌روزرسانی اسلاید:", error);
    return NextResponse.json(
      { error: "خطا در به‌روزرسانی اسلاید" },
      { status: 500 }
    );
  }
}