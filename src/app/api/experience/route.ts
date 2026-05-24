import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET — saari experience lao
export async function GET() {
  try {
    const experience = await prisma.experience.findMany({
      orderBy: { order: 'asc' },
    });
    return NextResponse.json(experience);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch experience' }, { status: 500 });
  }
}

// POST — nayi experience add karo
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const experience = await prisma.experience.create({
      data: {
        company:     body.company,
        role:        body.role,
        location:    body.location,
        period:      body.period,
        current:     body.current    ?? false,
        description: body.description,
        stack:       body.stack      ?? [],
        highlights:  body.highlights ?? [],
        order:       body.order      ?? 0,
      },
    });
    return NextResponse.json(experience, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create experience' }, { status: 500 });
  }
}
