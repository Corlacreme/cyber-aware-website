// app/api/community/sources/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { newsSources, getActiveNewsSources, updateNewsSource } from '@/src/lib/data/news-sources';

export async function GET() {
  try {
    const activeSources = getActiveNewsSources();
    return NextResponse.json({
      sources: newsSources,
      activeSources,
      total: newsSources.length,
      activeCount: activeSources.length
    });
  } catch (error) {
    console.error('Sources fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sources' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sourceId, active } = body;
    
    if (!sourceId) {
      return NextResponse.json(
        { error: 'Source ID is required' },
        { status: 400 }
      );
    }

    if (typeof active !== 'boolean') {
      return NextResponse.json(
        { error: 'Active status must be a boolean' },
        { status: 400 }
      );
    }

    const updatedSource = updateNewsSource(sourceId, { active });
    
    if (!updatedSource) {
      return NextResponse.json(
        { error: 'Source not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Source ${updatedSource.name} ${active ? 'enabled' : 'disabled'} successfully`,
      source: updatedSource
    });
  } catch (error) {
    console.error('Source update error:', error);
    return NextResponse.json(
      { error: 'Failed to update source' },
      { status: 500 }
    );
  }
}