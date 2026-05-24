import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET — saare projects lao
export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { order: 'asc' },
    });
    return NextResponse.json(projects);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

// POST — naya project add karo
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const project = await prisma.project.create({
      data: {
        title:       body.title,
        type:        body.type        ?? null,
        description: body.description,
        stack:       body.stack       ?? [],
        github:      body.github      ?? null,
        live:        body.live        ?? null,
        featured:    body.featured    ?? false,
        order:       body.order       ?? 0,
      },
    });
    return NextResponse.json(project, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}
