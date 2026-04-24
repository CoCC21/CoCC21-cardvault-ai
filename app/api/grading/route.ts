import { NextResponse } from 'next/server';
import { gradeDecision } from '../../../lib/grading-engine';
export async function POST(req: Request) { return NextResponse.json(gradeDecision(await req.json())); }
