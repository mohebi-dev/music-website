import { NextResponse } from "next/server"
import { headers } from "next/headers"
import prisma from "@/lib/prisma";

// دریافت همه نظرات تایید شده
export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: {
        approved: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        comments: {
          where: {
            approved: true,
          },
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    })

    return NextResponse.json({ testimonials })
  } catch (error) {
    console.error("خطا در دریافت نظرات:", error)
    return NextResponse.json({ error: "خطا در دریافت نظرات" }, { status: 500 })
  }
}

// ارسال نظر جدید
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message, rating } = body

    // اعتبارسنجی داده‌های ورودی
    if (!name || !email || !message || !rating) {
      return NextResponse.json({ error: "تمام فیلدها الزامی هستند" }, { status: 400 })
    }

    // دریافت آدرس IP کاربر - با استفاده از await
    const headersList = await headers()
    const forwardedFor = headersList.get("x-forwarded-for")
    const ipAddress = forwardedFor ? forwardedFor.split(",")[0] : "127.0.0.1"

    // ایجاد نظر جدید با ذخیره IP
    const testimonial = await prisma.testimonial.create({
      data: {
        name,
        email,
        message,
        rating,
        ipAddress,
        approved: true, // تغییر به true برای تست
      },
    })

    console.log("نظر جدید ایجاد شد:", testimonial)

    return NextResponse.json(
      {
        success: true,
        message: "نظر شما با موفقیت ثبت شد و پس از تایید نمایش داده خواهد شد",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("خطا در ارسال نظر:", error)
    return NextResponse.json({ error: "خطا در ارسال نظر" }, { status: 500 })
  }
}
