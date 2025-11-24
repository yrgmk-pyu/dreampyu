import { NextRequest, NextResponse } from 'next/server';
import { generateFinalInterpretation } from '@/lib/ai';
import { DreamElements, SearchResult } from '@/types/dream';

export async function POST(request: NextRequest) {
  try {
    const { dreamText, elements, searchResults } = await request.json();

    if (!dreamText || !elements || !searchResults) {
      return NextResponse.json(
        { error: 'Dream text, elements, and search results are required' },
        { status: 400 }
      );
    }

    const interpretation = await generateFinalInterpretation(
      dreamText,
      elements as DreamElements,
      searchResults as SearchResult[]
    );

    return NextResponse.json({ interpretation });
  } catch (error) {
    console.error('Error generating interpretation:', error);
    return NextResponse.json(
      { error: 'Failed to generate interpretation' },
      { status: 500 }
    );
  }
}
