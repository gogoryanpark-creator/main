import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { subDays, startOfDay, format } from 'date-fns';

export async function GET() {
  try {
    // TODO: Replace with session user
    const userId = 'user123';

    const to = startOfDay(new Date());
    const from = subDays(to, 29); // last 30 days including today

    const events = await prisma.analytics.findMany({
      where: { userId, createdAt: { gte: from, lte: new Date() } },
      select: { createdAt: true, type: true },
      orderBy: { createdAt: 'asc' },
    });

    // Initialize day buckets
    const days: string[] = [];
    const dayIndex: Record<string, number> = {};
    for (let i = 0; i < 30; i += 1) {
      const d = subDays(to, 29 - i);
      const key = format(d, 'yyyy-MM-dd');
      days.push(key);
      dayIndex[key] = i;
    }

    // Collect set of types
    const types = Array.from(new Set<string>(events.map((e: { type: string }) => e.type)));

    // Prepare series with totals
    const series = days.map((date) => ({ date, total: 0 } as Record<string, number | string>));

    // Fill per-type counts
    for (const t of types) {
      for (let i = 0; i < series.length; i += 1) {
        (series[i] as any)[t] = 0;
      }
    }

    for (const e of events) {
      const key = format(startOfDay(e.createdAt), 'yyyy-MM-dd');
      const idx = dayIndex[key];
      if (idx === undefined) continue;
      (series[idx] as any)[e.type] = ((series[idx] as any)[e.type] || 0) + 1;
      (series[idx] as any).total = ((series[idx] as any).total || 0) + 1;
    }

    return NextResponse.json({ days, types, series });
  } catch (error) {
    console.error('Error fetching analytics timeseries:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}



