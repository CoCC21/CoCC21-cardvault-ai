import { NextResponse } from 'next/server';
import { identifyCardFromImage } from '../../../../lib/ai-identify';
export async function POST(req: Request) { const { imageUrl } = await req.json(); return NextResponse.json(await identifyCardFromImage(imageUrl)); }
