'use client';

import { useState } from 'react';
import { University, SearchFilters } from '@/types';

interface ResultsDisplayProps {
  results: University[];
  isLoading: boolean;
  onExport: (format: 'csv' | 'excel') => void;
  searchFilters: SearchFilters;
}

export default function ResultsDisplay({ results, isLoading, onExport, searchFilters }: ResultsDisplayProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [sortBy, setSortBy] = useState<'name' | 'rating' | 'region'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const sortedResults = [...results].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'rating':
        comparison = (a.rating || 0) - (b.rating || 0);
        break;
      case 'region':
        comparison = a.region.localeCompare(b.region);
        break;
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const filteredResults = sortedResults.filter(university => {
    if (searchFilters.hasEmail && !university.email) return false;
    if (searchFilters.hasWebsite && !university.website) return false;
    if (searchFilters.minRating && (university.rating || 0) < searchFilters.minRating) return false;
    return true;
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Scraping Universities...</h3>
          <p className="text-gray-600">This may take a few minutes depending on the region size</p>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Results Found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or select a different region</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Found {filteredResults.length} Universities
            </h2>
            <p className="text-gray-600">
              {searchFilters.region && `in ${searchFilters.region}`}
              {searchFilters.province && `, ${searchFilters.province}`}
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Grid
              </button>
            </div>

            {/* Export Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={() => onExport('csv')}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
              >
                Export CSV
              </button>
              <button
                onClick={() => onExport('excel')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Export Excel
              </button>
            </div>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'rating' | 'region')}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="name">Name</option>
              <option value="rating">Rating</option>
              <option value="region">Region</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Order:</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="p-6">
        {viewMode === 'list' ? (
          <div className="space-y-4">
            {filteredResults.map((university) => (
              <UniversityCard key={university.id} university={university} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredResults.map((university) => (
              <UniversityCard key={university.id} university={university} compact />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function UniversityCard({ university, compact = false }: { university: University; compact?: boolean }) {
  return (
    <div className={`bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors ${compact ? 'h-full' : ''}`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900 text-lg">{university.name}</h3>
        {university.rating && (
          <div className="flex items-center space-x-1">
            <span className="text-yellow-500">★</span>
            <span className="text-sm font-medium text-gray-700">
              {university.rating.toFixed(1)}
            </span>
            {university.reviewCount && (
              <span className="text-xs text-gray-500">
                ({university.reviewCount})
              </span>
            )}
          </div>
        )}
      </div>
      
      <p className="text-gray-600 text-sm mb-3">{university.address}</p>
      
      <div className="space-y-2">
        {university.phone && (
          <div className="flex items-center space-x-2">
            <span className="text-gray-500">📞</span>
            <span className="text-sm text-gray-700">{university.phone}</span>
          </div>
        )}
        
        {university.email && (
          <div className="flex items-center space-x-2">
            <span className="text-gray-500">✉️</span>
            <a 
              href={`mailto:${university.email}`}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              {university.email}
            </a>
          </div>
        )}
        
        {university.website && (
          <div className="flex items-center space-x-2">
            <span className="text-gray-500">🌐</span>
            <a 
              href={university.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              {university.website}
            </a>
          </div>
        )}
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-200">
        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>{university.region}</span>
          <span>{university.category}</span>
        </div>
      </div>
    </div>
  );
}
