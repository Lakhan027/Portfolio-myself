import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// PUT — experience update karo
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const experience = await prisma.experience.update({
      where: { id: Number(id) },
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
    return NextResponse.json(experience);
  } catch {
    return NextResponse.json({ error: 'Failed to update experience' }, { status: 500 });
  }
}

// DELETE — experience delete karo
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.experience.delete({
      where: { id: Number(id) },
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete experience' }, { status: 500 });
  }
}
