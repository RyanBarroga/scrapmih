import { NextRequest, NextResponse } from 'next/server';
import { GoogleMapsScraper, mockUniversities } from '@/lib/scraper';
import { SearchFilters } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const filters: SearchFilters = await request.json();
    
    // For development, return mock data
    if (process.env.NODE_ENV === 'development') {
      console.log('Development mode: returning mock data');
      return NextResponse.json({
        universities: mockUniversities,
        totalFound: mockUniversities.length,
        scrapedAt: new Date(),
        region: filters.region || 'ncr',
        category: filters.category || 'University'
      });
    }

    // Production scraping
    const scraper = new GoogleMapsScraper();
    
    try {
      await scraper.initialize();
      const universities = await scraper.scrapeUniversities(filters);
      
      return NextResponse.json({
        universities,
        totalFound: universities.length,
        scrapedAt: new Date(),
        region: filters.region || 'all',
        category: filters.category || 'University'
      });
    } finally {
      await scraper.close();
    }
  } catch (error) {
    console.error('Error in scrape API:', error);
    return NextResponse.json(
      { error: 'Failed to scrape universities' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Scraping API endpoint',
    method: 'POST',
    description: 'Send a POST request with search filters to scrape universities'
  });
}
