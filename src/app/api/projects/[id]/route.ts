import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// PUT — project update karo
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const project = await prisma.project.update({
      where: { id: Number(id) },
      data: {
        title:       body.title,
        type:        body.type        ?? null,
        description: body.description,
        stack:       body.stack,
        github:      body.github      ?? null,
        live:        body.live        ?? null,
        featured:    body.featured    ?? false,
        order:       body.order       ?? 0,
      },
    });
    return NextResponse.json(project);
  } catch {
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

// DELETE — project delete karo
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.project.delete({
      where: { id: Number(id) },
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}
