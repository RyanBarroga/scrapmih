import { NextRequest, NextResponse } from 'next/server';
import { University, ExportOptions } from '@/types';
import * as XLSX from 'xlsx';

export async function POST(request: NextRequest) {
  try {
    const { data, format, filters }: { 
      data: University[], 
      format: 'csv' | 'excel',
      filters: any 
    } = await request.json();

    if (!data || data.length === 0) {
      return NextResponse.json(
        { error: 'No data to export' },
        { status: 400 }
      );
    }

    if (format === 'csv') {
      const csvContent = generateCSV(data);
      return new NextResponse(csvContent, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="universities-${filters.region || 'all'}-${new Date().toISOString().split('T')[0]}.csv"`
        }
      });
    } else if (format === 'excel') {
      const excelBuffer = generateExcel(data);
      return new NextResponse(excelBuffer, {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename="universities-${filters.region || 'all'}-${new Date().toISOString().split('T')[0]}.xlsx"`
        }
      });
    } else {
      return NextResponse.json(
        { error: 'Invalid format. Use csv or excel' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error in export API:', error);
    return NextResponse.json(
      { error: 'Failed to export data' },
      { status: 500 }
    );
  }
}

function generateCSV(data: University[]): string {
  const headers = [
    'Name',
    'Address',
    'Phone',
    'Email',
    'Website',
    'Rating',
    'Review Count',
    'Region',
    'Category',
    'Scraped At'
  ];

  const rows = data.map(university => [
    university.name,
    university.address,
    university.phone || '',
    university.email || '',
    university.website || '',
    university.rating || '',
    university.reviewCount || '',
    university.region,
    university.category,
    university.scrapedAt.toISOString()
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(field => `"${field}"`).join(','))
  ].join('\n');

  return csvContent;
}

function generateExcel(data: University[]): Buffer {
  const worksheet = XLSX.utils.json_to_sheet(data.map(university => ({
    Name: university.name,
    Address: university.address,
    Phone: university.phone || '',
    Email: university.email || '',
    Website: university.website || '',
    Rating: university.rating || '',
    'Review Count': university.reviewCount || '',
    Region: university.region,
    Category: university.category,
    'Scraped At': university.scrapedAt.toISOString()
  })));

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Universities');

  return XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
}

export async function GET() {
  return NextResponse.json({
    message: 'Export API endpoint',
    method: 'POST',
    description: 'Send a POST request with data and format to export universities',
    supportedFormats: ['csv', 'excel']
  });
}
