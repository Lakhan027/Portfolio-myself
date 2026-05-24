import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET — saare testimonials lao
export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { order: 'asc' },
    });
    return NextResponse.json(testimonials);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 });
  }
}

// POST — naya testimonial add karo
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const testimonial = await prisma.testimonial.create({
      data: {
        name:    body.name,
        role:    body.role,
        company: body.company,
        message: body.message,
        avatar:  body.avatar ?? null,
        order:   body.order  ?? 0,
      },
    });
    return NextResponse.json(testimonial, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create testimonial' }, { status: 500 });
  }
}
