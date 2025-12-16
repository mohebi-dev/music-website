const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('مدل‌های موجود در Prisma Client:', Object.keys(prisma))
  
  try {
    // سعی کنید یک رکورد ایجاد کنید
    const testimonial = await prisma.testimonial.create({
      data: {
        name: 'تست',
        email: 'test@example.com',
        message: 'این یک پیام تست است',
        rating: 5,
        ipAddress: '127.0.0.1',
      },
    })
    console.log('رکورد با موفقیت ایجاد شد:', testimonial)
  } catch (error) {
    console.error('خطا در ایجاد رکورد:', error)
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
  