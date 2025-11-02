import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    // TODO: Replace with session user
    const userId = 'user123';

    const totalEvents = await prisma.analytics.count({ where: { userId } });

    const byType = await prisma.analytics.groupBy({
      by: ['type'],
      where: { userId },
      _count: { _all: true },
    });

    const recent = await prisma.analytics.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: { id: true, type: true, entityId: true, createdAt: true },
    });

    return NextResponse.json({
      totalEvents,
      byType: byType.map((t: { type: string; _count: { _all: number } }) => ({ type: t.type, count: t._count._all })),
      recent,
    });
  } catch (error) {
    console.error('Error fetching analytics summary:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}



