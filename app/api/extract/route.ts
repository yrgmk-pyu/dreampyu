import { NextRequest, NextResponse } from 'next/server';
import { extractDreamElements } from '@/lib/ai';

export async function POST(request: NextRequest) {
  try {
    const { dreamText } = await request.json();

    if (!dreamText || typeof dreamText !== 'string') {
      return NextResponse.json(
        { error: 'Dream text is required' },
        { status: 400 }
      );
    }

    const elements = await extractDreamElements(dreamText);

    return NextResponse.json({ elements });
  } catch (error) {
    console.error('Error extracting dream elements:', error);
    return NextResponse.json(
      { error: 'Failed to extract dream elements' },
      { status: 500 }
    );
  }
}
