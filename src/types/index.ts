export interface University {
  id: string;
  name: string;
  address: string;
  phone?: string;
  email?: string;
  website?: string;
  rating?: number;
  reviewCount?: number;
  region: string;
  category: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  businessHours?: string;
  description?: string;
  scrapedAt: Date;
}

export interface Region {
  id: string;
  name: string;
  code: string;
  provinces: Province[];
}

export interface Province {
  id: string;
  name: string;
  code: string;
  regionId: string;
}

export interface SearchFilters {
  region?: string;
  province?: string;
  category: string;
  hasEmail?: boolean;
  hasWebsite?: boolean;
  minRating?: number;
  searchTerm?: string;
}

export interface ScrapingResult {
  universities: University[];
  totalFound: number;
  scrapedAt: Date;
  region: string;
  category: string;
}

export interface ExportOptions {
  format: 'csv' | 'excel';
  includeEmail: boolean;
  includeWebsite: boolean;
  includeRating: boolean;
}
