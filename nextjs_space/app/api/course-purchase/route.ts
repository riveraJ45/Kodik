
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, age, email, phone, course, lessonCount, pricePerLesson, totalPrice, comment } = body

    if (!name || !age || !email || !phone || !course || !lessonCount || !pricePerLesson || !totalPrice) {
      return NextResponse.json(
        { error: 'Все обязательные поля должны быть заполнены' },
        { status: 400 }
      )
    }

    const purchase = await prisma.coursePurchase.create({
      data: {
        name: name?.toString() || '',
        age: parseInt(age?.toString() || '0'),
        email: email?.toString() || '',
        phone: phone?.toString() || '',
        course: course?.toString() || '',
        lessonCount: parseInt(lessonCount?.toString() || '1'),
        pricePerLesson: parseInt(pricePerLesson?.toString() || '0'),
        totalPrice: parseInt(totalPrice?.toString() || '0'),
        comment: comment?.toString() || ''
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Заявка на покупку курса успешно отправлена',
      id: purchase?.id || ''
    })
  } catch (error) {
    console.error('Ошибка при создании заявки на покупку:', error)
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    )
  }
}
