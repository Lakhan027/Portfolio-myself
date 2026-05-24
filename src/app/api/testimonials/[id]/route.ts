import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// PUT — testimonial update karo
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const testimonial = await prisma.testimonial.update({
      where: { id: Number(id) },
      data: {
        name:    body.name,
        role:    body.role,
        company: body.company,
        message: body.message,
        avatar:  body.avatar ?? null,
        order:   body.order  ?? 0,
      },
    });
    return NextResponse.json(testimonial);
  } catch {
    return NextResponse.json({ error: 'Failed to update testimonial' }, { status: 500 });
  }
}

// DELETE — testimonial delete karo
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.testimonial.delete({
      where: { id: Number(id) },
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete testimonial' }, { status: 500 });
  }
}
