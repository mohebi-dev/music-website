import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir, unlink } from "fs/promises";
import { join } from "path";
import prisma from "@/lib/prisma";

// GET: دریافت تمام اسلایدها
export async function GET() {
  try {
    const sliderImages = await prisma.sliderImage.findMany({
      orderBy: { order: "asc" },
      where: { active: true }
    });
    
    return NextResponse.json({ success: true, sliderImages });
  } catch (error) {
    console.error("خطا در دریافت اسلایدها:", error);
    return NextResponse.json(
      { error: "خطا در دریافت اسلایدها" },
      { status: 500 }
    );
  }
}

// POST: آپلود اسلاید جدید
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const image = formData.get("image") as File;
    const title = formData.get("title") as string;
    const link = formData.get("link") as string;
    const order = formData.get("order") as string;

    if (!image) {
      return NextResponse.json(
        { error: "عکس الزامی است" },
        { status: 400 }
      );
    }

    // بررسی نوع فایل
    if (!image.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "فایل باید عکس باشد" },
        { status: 400 }
      );
    }

    // ایجاد پوشه اسلایدر
    const sliderDir = join(process.cwd(), "public/slider");
    await mkdir(sliderDir, { recursive: true });

    // ذخیره عکس
    const imageBytes = await image.arrayBuffer();
    const imageBuffer = Buffer.from(imageBytes);
    const imageFileName = `slide-${Date.now()}-${image.name.replace(/\s/g, '-')}`;
    const imagePath = join(sliderDir, imageFileName);
    await writeFile(imagePath, imageBuffer);

    // بررسی و تنظیم order
    let slideOrder = parseInt(order) || 0;
    const maxOrder = 5; // 6 اسلاید (0 تا 5)

    // اگر موقعیت پر بود، جایگزین کن
    const existingSlide = await prisma.sliderImage.findUnique({
      where: { order: slideOrder }
    });

    if (existingSlide) {
      // حذف عکس قدیمی
      const oldImagePath = join(process.cwd(), "public", existingSlide.imageUrl);
      try {
        await unlink(oldImagePath);
      } catch (err) {
        console.log("خطا در حذف فایل قدیمی:", err);
      }
      
      // حذف رکورد قدیمی
      await prisma.sliderImage.delete({
        where: { id: existingSlide.id }
      });
    }

    // ایجاد رکورد جدید
    const sliderImage = await prisma.sliderImage.create({
      data: {
        title: title || null,
        imageUrl: `/slider/${imageFileName}`,
        link: link || null,
        order: slideOrder,
        active: true
      }
    });

    return NextResponse.json(
      { 
        success: true, 
        message: "اسلاید با موفقیت آپلود شد",
        sliderImage 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("خطا در آپلود اسلاید:", error);
    return NextResponse.json(
      { error: "خطا در آپلود اسلاید" },
      { status: 500 }
    );
  }
}