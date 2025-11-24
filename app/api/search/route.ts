import { NextRequest, NextResponse } from 'next/server';
import { searchDreamMeanings } from '@/lib/scraper';
import { DreamElements } from '@/types/dream';

export async function POST(request: NextRequest) {
  try {
    const { elements } = await request.json();

    if (!elements) {
      return NextResponse.json(
        { error: 'Elements are required' },
        { status: 400 }
      );
    }

    const searchResults = await searchDreamMeanings(elements as DreamElements);

    return NextResponse.json({ searchResults });
  } catch (error) {
    console.error('Error searching dream meanings:', error);
    return NextResponse.json(
      { error: 'Failed to search dream meanings' },
      { status: 500 }
    );
  }
}
