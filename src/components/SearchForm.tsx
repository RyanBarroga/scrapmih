'use client';

import { useState, useEffect } from 'react';
import { SearchFilters } from '@/types';
import { philippinesRegions, universityCategories } from '@/data/philippines-regions';

interface SearchFormProps {
  onSearch: (filters: SearchFilters) => void;
  isLoading: boolean;
}

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    category: 'University',
    region: '',
    province: '',
    hasEmail: false,
    hasWebsite: false,
    minRating: 0,
    searchTerm: ''
  });

  const [selectedRegion, setSelectedRegion] = useState<string>('');
  const [availableProvinces, setAvailableProvinces] = useState<any[]>([]);

  useEffect(() => {
    if (selectedRegion) {
      const region = philippinesRegions.find(r => r.id === selectedRegion);
      setAvailableProvinces(region?.provinces || []);
      setFilters(prev => ({ ...prev, province: '' }));
    } else {
      setAvailableProvinces([]);
      setFilters(prev => ({ ...prev, province: '' }));
    }
  }, [selectedRegion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  const handleInputChange = (field: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Search Universities</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Search Term */}
        <div>
          <label htmlFor="searchTerm" className="block text-sm font-medium text-gray-700 mb-2">
            Search Term (Optional)
          </label>
          <input
            type="text"
            id="searchTerm"
            value={filters.searchTerm || ''}
            onChange={(e) => handleInputChange('searchTerm', e.target.value)}
            placeholder="e.g., University of the Philippines"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {universityCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Region */}
        <div>
          <label htmlFor="region" className="block text-sm font-medium text-gray-700 mb-2">
            Region
          </label>
          <select
            id="region"
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select a region</option>
            {philippinesRegions.map((region) => (
              <option key={region.id} value={region.id}>
                {region.name}
              </option>
            ))}
          </select>
        </div>

        {/* Province */}
        {availableProvinces.length > 0 && (
          <div>
            <label htmlFor="province" className="block text-sm font-medium text-gray-700 mb-2">
              Province/City
            </label>
            <select
              id="province"
              value={filters.province || ''}
              onChange={(e) => handleInputChange('province', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All provinces/cities</option>
              {availableProvinces.map((province) => (
                <option key={province.id} value={province.name}>
                  {province.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Filters */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Advanced Filters</h3>
          
          <div className="space-y-3">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={filters.hasEmail || false}
                onChange={(e) => handleInputChange('hasEmail', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">Has Business Email</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={filters.hasWebsite || false}
                onChange={(e) => handleInputChange('hasWebsite', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">Has Website</span>
            </label>
          </div>

          <div>
            <label htmlFor="minRating" className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Rating
            </label>
            <input
              type="range"
              id="minRating"
              min="0"
              max="5"
              step="0.1"
              value={filters.minRating || 0}
              onChange={(e) => handleInputChange('minRating', parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0</span>
              <span className="font-medium">{filters.minRating || 0} stars</span>
              <span>5</span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Scraping Universities...
            </>
          ) : (
            'Start Scraping'
          )}
        </button>
      </form>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">What you'll get:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• University names and addresses</li>
          <li>• Business email addresses</li>
          <li>• Phone numbers and websites</li>
          <li>• Google Maps ratings and reviews</li>
          <li>• Contact information and hours</li>
        </ul>
      </div>
    </div>
  );
}
