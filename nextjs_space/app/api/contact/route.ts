
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, message } = body

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Все поля обязательны для заполнения' },
        { status: 400 }
      )
    }

    // Сохраняем заявку в базу данных
    const trial = await prisma.trialRequest.create({
      data: {
        name: name?.toString() || '',
        age: 0, // Для общих заявок ставим 0
        email: email?.toString() || '',
        phone: phone?.toString() || '',
        comment: message?.toString() || '',
        course: 'Общая заявка'
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Заявка успешно отправлена',
      id: trial?.id || ''
    })
  } catch (error) {
    console.error('Ошибка при обработке заявки:', error)
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    )
  }
}
