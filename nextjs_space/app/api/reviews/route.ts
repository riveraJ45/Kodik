
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, content, rating } = body

    if (!name || !content || !rating) {
      return NextResponse.json(
        { error: 'Все поля обязательны для заполнения' },
        { status: 400 }
      )
    }

    const review = await prisma.review.create({
      data: {
        name: name?.toString() || '',
        content: content?.toString() || '',
        rating: parseInt(rating?.toString() || '5'),
        isPublic: false // По умолчанию отзыв требует модерации
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Отзыв успешно отправлен на модерацию',
      id: review?.id || ''
    })
  } catch (error) {
    console.error('Ошибка при создании отзыва:', error)
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    )
  }
}
