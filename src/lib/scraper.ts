import puppeteer from 'puppeteer';
import { University, SearchFilters } from '@/types';
import { philippinesRegions } from '@/data/philippines-regions';

export class GoogleMapsScraper {
  private browser: any = null;

  async initialize() {
    this.browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu'
      ]
    });
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }

  async scrapeUniversities(filters: SearchFilters): Promise<University[]> {
    if (!this.browser) {
      await this.initialize();
    }

    const page = await this.browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
    
    try {
      const searchQuery = this.buildSearchQuery(filters);
      const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(searchQuery)}`;
      
      console.log('Searching:', searchUrl);
      await page.goto(searchUrl, { waitUntil: 'networkidle2', timeout: 30000 });

      // Wait for results to load
      await page.waitForSelector('[role="main"]', { timeout: 10000 });

      const universities = await this.extractUniversityData(page, filters);
      await page.close();
      
      return universities;
    } catch (error) {
      console.error('Error scraping universities:', error);
      await page.close();
      throw error;
    }
  }

  private buildSearchQuery(filters: SearchFilters): string {
    let query = filters.category || 'University';
    
    if (filters.searchTerm) {
      query = `${filters.searchTerm} ${query}`;
    }

    if (filters.region) {
      const region = philippinesRegions.find(r => r.id === filters.region);
      if (region) {
        query += ` ${region.name}`;
      }
    }

    if (filters.province) {
      query += ` ${filters.province}`;
    }

    query += ' Philippines';
    return query;
  }

  private async extractUniversityData(page: any, filters: SearchFilters): Promise<University[]> {
    const universities: University[] = [];

    try {
      // Wait for search results
      await page.waitForSelector('[role="main"]', { timeout: 10000 });

      // Get all result items
      const resultItems = await page.$$('[role="main"] [data-value="Directions"]');
      
      console.log(`Found ${resultItems.length} result items`);

      for (let i = 0; i < Math.min(resultItems.length, 20); i++) {
        try {
          const university = await this.extractSingleUniversity(page, resultItems[i], filters);
          if (university) {
            universities.push(university);
          }
        } catch (error) {
          console.error(`Error extracting university ${i}:`, error);
          continue;
        }
      }

      return universities;
    } catch (error) {
      console.error('Error extracting university data:', error);
      return universities;
    }
  }

  private async extractSingleUniversity(page: any, element: any, filters: SearchFilters): Promise<University | null> {
    try {
      // Click on the result to get details
      await element.click();
      await page.waitForTimeout(2000);

      // Extract basic information
      const name = await this.extractText(page, 'h1[data-attrid="title"]') || 
                   await this.extractText(page, '[data-attrid="title"]') ||
                   await this.extractText(page, 'h1') ||
                   'Unknown University';

      const address = await this.extractText(page, '[data-item-id="address"]') ||
                     await this.extractText(page, '[data-attrid="kc:/location/location:address"]') ||
                     await this.extractText(page, 'span[data-attrid="kc:/location/location:address"]') ||
                     '';

      const phone = await this.extractText(page, '[data-item-id="phone"]') ||
                   await this.extractText(page, '[data-attrid="kc:/business/phone:phone"]') ||
                   '';

      const website = await this.extractHref(page, '[data-item-id="authority"]') ||
                     await this.extractHref(page, '[data-attrid="kc:/business/website:website"]') ||
                     '';

      const rating = await this.extractRating(page);
      const reviewCount = await this.extractReviewCount(page);
      const email = await this.extractEmail(page, website);

      const university: University = {
        id: this.generateId(name, address),
        name: name.trim(),
        address: address.trim(),
        phone: phone.trim() || undefined,
        email: email || undefined,
        website: website || undefined,
        rating: rating || undefined,
        reviewCount: reviewCount || undefined,
        region: filters.region || 'Unknown',
        category: filters.category || 'University',
        scrapedAt: new Date()
      };

      return university;
    } catch (error) {
      console.error('Error extracting single university:', error);
      return null;
    }
  }

  private async extractText(page: any, selector: string): Promise<string | null> {
    try {
      const element = await page.$(selector);
      if (element) {
        const text = await page.evaluate((el: any) => el.textContent, element);
        return text ? text.trim() : null;
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  private async extractHref(page: any, selector: string): Promise<string | null> {
    try {
      const element = await page.$(selector);
      if (element) {
        const href = await page.evaluate((el: any) => el.href, element);
        return href ? href.trim() : null;
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  private async extractRating(page: any): Promise<number | null> {
    try {
      const ratingText = await this.extractText(page, '[data-attrid="kc:/business/rating:rating"]') ||
                        await this.extractText(page, '.section-star-display') ||
                        await this.extractText(page, '[data-value="Rating"]');
      
      if (ratingText) {
        const rating = parseFloat(ratingText.replace(/[^\d.]/g, ''));
        return isNaN(rating) ? null : rating;
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  private async extractReviewCount(page: any): Promise<number | null> {
    try {
      const reviewText = await this.extractText(page, '[data-attrid="kc:/business/rating:review_count"]') ||
                        await this.extractText(page, '.section-star-display + span');
      
      if (reviewText) {
        const count = parseInt(reviewText.replace(/[^\d]/g, ''));
        return isNaN(count) ? null : count;
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  private async extractEmail(page: any, website?: string): Promise<string | null> {
    try {
      // Try to find email in the page content
      const emailText = await this.extractText(page, '[data-item-id="email"]') ||
                       await this.extractText(page, 'a[href^="mailto:"]');
      
      if (emailText && this.isValidEmail(emailText)) {
        return emailText;
      }

      // If we have a website, try to scrape it for email
      if (website) {
        try {
          const websitePage = await this.browser.newPage();
          await websitePage.goto(website, { waitUntil: 'networkidle2', timeout: 10000 });
          
          const pageContent = await websitePage.content();
          const emailMatch = pageContent.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g);
          
          if (emailMatch && emailMatch.length > 0) {
            const validEmail = emailMatch.find(email => this.isValidEmail(email));
            await websitePage.close();
            return validEmail || null;
          }
          
          await websitePage.close();
        } catch (error) {
          console.error('Error scraping website for email:', error);
        }
      }

      return null;
    } catch (error) {
      return null;
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && !email.includes('example') && !email.includes('test');
  }

  private generateId(name: string, address: string): string {
    const combined = `${name}-${address}`.toLowerCase().replace(/[^a-z0-9]/g, '-');
    return combined.substring(0, 50) + '-' + Date.now();
  }
}

// Mock data for development/testing
export const mockUniversities: University[] = [
  {
    id: 'up-diliman-1',
    name: 'University of the Philippines Diliman',
    address: 'Quezon City, Metro Manila',
    phone: '+63 2 8981 8500',
    email: 'info@up.edu.ph',
    website: 'https://www.up.edu.ph',
    rating: 4.5,
    reviewCount: 1250,
    region: 'ncr',
    category: 'University',
    scrapedAt: new Date()
  },
  {
    id: 'ateneo-manila-2',
    name: 'Ateneo de Manila University',
    address: 'Loyola Heights, Quezon City, Metro Manila',
    phone: '+63 2 8426 6001',
    email: 'info@ateneo.edu',
    website: 'https://www.ateneo.edu',
    rating: 4.7,
    reviewCount: 980,
    region: 'ncr',
    category: 'University',
    scrapedAt: new Date()
  },
  {
    id: 'dlsu-manila-3',
    name: 'De La Salle University Manila',
    address: '2401 Taft Avenue, Malate, Manila',
    phone: '+63 2 8524 4611',
    email: 'info@dlsu.edu.ph',
    website: 'https://www.dlsu.edu.ph',
    rating: 4.4,
    reviewCount: 850,
    region: 'ncr',
    category: 'University',
    scrapedAt: new Date()
  },
  {
    id: 'ust-manila-4',
    name: 'University of Santo Tomas',
    address: 'España Blvd, Sampaloc, Manila',
    phone: '+63 2 8406 1611',
    email: 'info@ust.edu.ph',
    website: 'https://www.ust.edu.ph',
    rating: 4.3,
    reviewCount: 1200,
    region: 'ncr',
    category: 'University',
    scrapedAt: new Date()
  },
  {
    id: 'up-los-banos-5',
    name: 'University of the Philippines Los Baños',
    address: 'Los Baños, Laguna',
    phone: '+63 49 536 2310',
    email: 'info@uplb.edu.ph',
    website: 'https://www.uplb.edu.ph',
    rating: 4.6,
    reviewCount: 650,
    region: 'region-4a',
    category: 'University',
    scrapedAt: new Date()
  }
];
