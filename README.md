# ScrapMih - University Data Scraper for Philippines

A comprehensive web application that extracts university data from Google Maps across all regions in the Philippines. Built with Next.js, TypeScript, and Tailwind CSS, designed for Vercel deployment.

## Features

### 🎯 Core Functionality
- **Real-time Google Maps Scraping**: Extract live data from Google Maps
- **Philippines-Focused**: All 17 regions and 81 provinces covered
- **University Categories**: 20+ university types including state, private, and specialized institutions
- **Business Email Extraction**: Automatically finds and validates business email addresses
- **Advanced Filtering**: Filter by region, province, rating, email availability, and more

### 📊 Data Extraction
- University names and addresses
- Contact information (phone, email, website)
- Google Maps ratings and review counts
- Business hours and descriptions
- Geographic coordinates
- Regional and categorical classification

### 🚀 Export Capabilities
- **CSV Export**: For spreadsheet applications
- **Excel Export**: Full-featured Excel files with formatting
- **Customizable Fields**: Choose which data to include in exports

### 🎨 User Experience
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Real-time Search**: Instant filtering and sorting
- **Mobile-Friendly**: Optimized for all device sizes
- **Loading States**: Clear feedback during scraping operations

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Web Scraping**: Puppeteer, Cheerio
- **Data Processing**: Axios, CSV/Excel libraries
- **Deployment**: Vercel (optimized configuration)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd scrapmih
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Production Build

```bash
npm run build
npm start
```

## Deployment on Vercel

1. **Connect to Vercel**:
   - Push your code to GitHub
   - Connect your repository to Vercel
   - Deploy automatically

2. **Environment Variables** (if needed):
   - Add any required API keys in Vercel dashboard
   - The app works out-of-the-box with default settings

3. **Deploy**:
   ```bash
   vercel --prod
   ```

## Usage

### Basic Search
1. Select a region from the dropdown (e.g., NCR, Region IV-A)
2. Choose a province/city (optional)
3. Select university category
4. Click "Start Scraping"

### Advanced Filters
- **Has Business Email**: Only show universities with email addresses
- **Has Website**: Only show universities with websites
- **Minimum Rating**: Filter by Google Maps rating
- **Search Term**: Find specific universities by name

### Exporting Data
1. After scraping, click "Export CSV" or "Export Excel"
2. Files are automatically downloaded with timestamp
3. Includes all scraped data in organized format

## API Endpoints

### POST /api/scrape
Scrapes universities based on search criteria.

**Request Body**:
```json
{
  "region": "ncr",
  "province": "Quezon City",
  "category": "University",
  "hasEmail": true,
  "hasWebsite": true,
  "minRating": 4.0,
  "searchTerm": "University of the Philippines"
}
```

**Response**:
```json
{
  "universities": [...],
  "totalFound": 25,
  "scrapedAt": "2024-01-01T00:00:00.000Z",
  "region": "ncr",
  "category": "University"
}
```

### POST /api/export
Exports scraped data in CSV or Excel format.

**Request Body**:
```json
{
  "data": [...],
  "format": "csv",
  "filters": {...}
}
```

## Philippines Regions Covered

- **NCR**: National Capital Region (16 cities)
- **Region I**: Ilocos Region (4 provinces)
- **Region II**: Cagayan Valley (5 provinces)
- **Region III**: Central Luzon (7 provinces)
- **Region IV-A**: CALABARZON (5 provinces)
- **Region IV-B**: MIMAROPA (5 provinces)
- **Region V**: Bicol Region (6 provinces)
- **Region VI**: Western Visayas (6 provinces)
- **Region VII**: Central Visayas (4 provinces)
- **Region VIII**: Eastern Visayas (6 provinces)
- **Region IX**: Zamboanga Peninsula (3 provinces)
- **Region X**: Northern Mindanao (5 provinces)
- **Region XI**: Davao Region (4 provinces)
- **Region XII**: SOCCSKSARGEN (4 provinces)
- **Region XIII**: Caraga (5 provinces)
- **BARMM**: Bangsamoro (5 provinces)
- **CAR**: Cordillera (6 provinces)

## Development

### Project Structure
```
src/
├── app/                 # Next.js app directory
│   ├── api/            # API routes
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── Header.tsx
│   ├── SearchForm.tsx
│   └── ResultsDisplay.tsx
├── data/              # Static data
│   └── philippines-regions.ts
├── lib/               # Utility functions
│   └── scraper.ts
└── types/             # TypeScript types
    └── index.ts
```

### Key Components

- **SearchForm**: Handles user input and search criteria
- **ResultsDisplay**: Shows scraped data with filtering and export
- **GoogleMapsScraper**: Core scraping functionality
- **Export Functions**: CSV and Excel generation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

## Disclaimer

This tool is for educational and research purposes. Please respect Google Maps' terms of service and implement appropriate rate limiting for production use.
