// Database schema and utilities for future database integration
// Currently using in-memory storage, but this provides the structure for database integration

import { University, Region, Province } from '@/types';

// In-memory storage (replace with actual database in production)
let universitiesCache: University[] = [];
let regionsCache: Region[] = [];

export class DatabaseService {
  // University operations
  static async saveUniversity(university: University): Promise<void> {
    const existingIndex = universitiesCache.findIndex(u => u.id === university.id);
    if (existingIndex >= 0) {
      universitiesCache[existingIndex] = university;
    } else {
      universitiesCache.push(university);
    }
  }

  static async saveUniversities(universities: University[]): Promise<void> {
    universities.forEach(university => {
      this.saveUniversity(university);
    });
  }

  static async getUniversities(filters?: {
    region?: string;
    category?: string;
    hasEmail?: boolean;
    hasWebsite?: boolean;
    minRating?: number;
  }): Promise<University[]> {
    let filtered = [...universitiesCache];

    if (filters) {
      if (filters.region) {
        filtered = filtered.filter(u => u.region === filters.region);
      }
      if (filters.category) {
        filtered = filtered.filter(u => u.category === filters.category);
      }
      if (filters.hasEmail) {
        filtered = filtered.filter(u => u.email);
      }
      if (filters.hasWebsite) {
        filtered = filtered.filter(u => u.website);
      }
      if (filters.minRating) {
        filtered = filtered.filter(u => (u.rating || 0) >= filters.minRating!);
      }
    }

    return filtered;
  }

  static async getUniversityById(id: string): Promise<University | null> {
    return universitiesCache.find(u => u.id === id) || null;
  }

  static async deleteUniversity(id: string): Promise<boolean> {
    const index = universitiesCache.findIndex(u => u.id === id);
    if (index >= 0) {
      universitiesCache.splice(index, 1);
      return true;
    }
    return false;
  }

  // Region operations
  static async saveRegion(region: Region): Promise<void> {
    const existingIndex = regionsCache.findIndex(r => r.id === region.id);
    if (existingIndex >= 0) {
      regionsCache[existingIndex] = region;
    } else {
      regionsCache.push(region);
    }
  }

  static async getRegions(): Promise<Region[]> {
    return [...regionsCache];
  }

  static async getRegionById(id: string): Promise<Region | null> {
    return regionsCache.find(r => r.id === id) || null;
  }

  // Statistics
  static async getStatistics(): Promise<{
    totalUniversities: number;
    universitiesWithEmail: number;
    universitiesWithWebsite: number;
    averageRating: number;
    regionsCount: number;
  }> {
    const totalUniversities = universitiesCache.length;
    const universitiesWithEmail = universitiesCache.filter(u => u.email).length;
    const universitiesWithWebsite = universitiesCache.filter(u => u.website).length;
    const averageRating = universitiesCache.reduce((sum, u) => sum + (u.rating || 0), 0) / totalUniversities;
    const regionsCount = new Set(universitiesCache.map(u => u.region)).size;

    return {
      totalUniversities,
      universitiesWithEmail,
      universitiesWithWebsite,
      averageRating: isNaN(averageRating) ? 0 : averageRating,
      regionsCount
    };
  }

  // Search functionality
  static async searchUniversities(query: string): Promise<University[]> {
    const lowercaseQuery = query.toLowerCase();
    return universitiesCache.filter(u => 
      u.name.toLowerCase().includes(lowercaseQuery) ||
      u.address.toLowerCase().includes(lowercaseQuery) ||
      (u.email && u.email.toLowerCase().includes(lowercaseQuery)) ||
      (u.website && u.website.toLowerCase().includes(lowercaseQuery))
    );
  }

  // Cache management
  static clearCache(): void {
    universitiesCache = [];
    regionsCache = [];
  }

  static getCacheSize(): { universities: number; regions: number } {
    return {
      universities: universitiesCache.length,
      regions: regionsCache.length
    };
  }
}

// SQL Schema for reference (for future database integration)
export const SQL_SCHEMA = `
-- Universities table
CREATE TABLE universities (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(500) NOT NULL,
  address TEXT,
  phone VARCHAR(50),
  email VARCHAR(255),
  website VARCHAR(500),
  rating DECIMAL(3,2),
  review_count INTEGER,
  region VARCHAR(100),
  category VARCHAR(100),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  business_hours TEXT,
  description TEXT,
  scraped_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_region (region),
  INDEX idx_category (category),
  INDEX idx_rating (rating),
  INDEX idx_scraped_at (scraped_at),
  INDEX idx_email (email),
  INDEX idx_website (website)
);

-- Regions table
CREATE TABLE regions (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Provinces table
CREATE TABLE provinces (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(10) NOT NULL,
  region_id VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (region_id) REFERENCES regions(id),
  INDEX idx_region_id (region_id)
);

-- Scraping sessions table (for tracking scraping activities)
CREATE TABLE scraping_sessions (
  id VARCHAR(255) PRIMARY KEY,
  region VARCHAR(100),
  category VARCHAR(100),
  search_term VARCHAR(500),
  universities_found INTEGER DEFAULT 0,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL,
  status ENUM('running', 'completed', 'failed') DEFAULT 'running',
  error_message TEXT,
  
  INDEX idx_status (status),
  INDEX idx_started_at (started_at)
);

-- User searches table (for analytics)
CREATE TABLE user_searches (
  id VARCHAR(255) PRIMARY KEY,
  search_filters JSON,
  results_count INTEGER,
  searched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  user_ip VARCHAR(45),
  
  INDEX idx_searched_at (searched_at)
);
`;

// MongoDB Schema for reference (for future NoSQL database integration)
export const MONGODB_SCHEMA = `
// Universities collection
{
  _id: ObjectId,
  id: String, // Custom ID for easier reference
  name: String,
  address: String,
  phone: String,
  email: String,
  website: String,
  rating: Number,
  reviewCount: Number,
  region: String,
  category: String,
  coordinates: {
    lat: Number,
    lng: Number
  },
  businessHours: String,
  description: String,
  scrapedAt: Date,
  createdAt: Date,
  updatedAt: Date
}

// Regions collection
{
  _id: ObjectId,
  id: String,
  name: String,
  code: String,
  provinces: [{
    id: String,
    name: String,
    code: String
  }],
  createdAt: Date
}

// Scraping sessions collection
{
  _id: ObjectId,
  id: String,
  region: String,
  category: String,
  searchTerm: String,
  universitiesFound: Number,
  startedAt: Date,
  completedAt: Date,
  status: String, // 'running', 'completed', 'failed'
  errorMessage: String
}
`;
