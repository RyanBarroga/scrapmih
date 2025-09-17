'use client';

import { useState } from 'react';
import SearchForm from '@/components/SearchForm';
import ResultsDisplay from '@/components/ResultsDisplay';
import Header from '@/components/Header';
import { University, SearchFilters } from '@/types';

export default function Home() {
  const [results, setResults] = useState<University[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    category: 'University'
  });

  const handleSearch = async (filters: SearchFilters) => {
    setIsLoading(true);
    setSearchFilters(filters);
    
    try {
      const response = await fetch('/api/scrape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(filters),
      });

      if (!response.ok) {
        throw new Error('Failed to scrape data');
      }

      const data = await response.json();
      setResults(data.universities || []);
    } catch (error) {
      console.error('Error scraping data:', error);
      alert('Error occurred while scraping data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = async (format: 'csv' | 'excel') => {
    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: results,
          format,
          filters: searchFilters,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to export data');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `universities-${searchFilters.region || 'all'}-${new Date().toISOString().split('T')[0]}.${format === 'csv' ? 'csv' : 'xlsx'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error exporting data:', error);
      alert('Error occurred while exporting data. Please try again.');
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              ScrapMih - University Data Scraper
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Extract comprehensive university data from Google Maps across all regions in the Philippines
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <SearchForm 
                onSearch={handleSearch}
                isLoading={isLoading}
              />
            </div>
            
            <div className="lg:col-span-2">
              <ResultsDisplay 
                results={results}
                isLoading={isLoading}
                onExport={handleExport}
                searchFilters={searchFilters}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
