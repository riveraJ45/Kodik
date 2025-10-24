
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, age, email, phone, comment, course } = body

    if (!name || !age || !email || !phone || !course) {
      return NextResponse.json(
        { error: 'Все обязательные поля должны быть заполнены' },
        { status: 400 }
      )
    }

    const trial = await prisma.trialRequest.create({
      data: {
        name: name?.toString() || '',
        age: parseInt(age?.toString() || '0'),
        email: email?.toString() || '',
        phone: phone?.toString() || '',
        comment: comment?.toString() || '',
        course: course?.toString() || ''
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Заявка на пробный урок успешно отправлена',
      id: trial?.id || ''
    })
  } catch (error) {
    console.error('Ошибка при создании заявки на пробный урок:', error)
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    )
  }
}
