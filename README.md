# UNSW Webscraper

A TypeScript-based web scraper for extracting program and course information from the University of New South Wales (UNSW) website.

## Features

- Scrapes UNSW undergraduate and postgraduate programs
- Extracts program details including names, codes, faculties, and study areas
- Supports multiple scraping approaches (simple, comprehensive, structured)
- Data filtering and transformation utilities
- Creates organized JSON outputs for different use cases

## Files Overview

### Main Scrapers
- `unswScraper.ts` - Main scraper with faculty mapping and study area categorization
- `unswScraperSimple.ts` - Simplified version of the scraper
- `comprehensiveScraper.ts` - Comprehensive scraping with detailed program information

### Data Processing
- `unswPrograms.ts` - Core program data and interfaces
- `unswProgramsStructured.ts` - Structured program data processing
- `unswMajors.ts` - Major/specialization data handling
- `convertPrograms.ts` - Program data conversion utilities

### Data Creation Scripts
- `createComprehensiveUNSWPrograms.ts` - Creates comprehensive program datasets
- `createMajorsData.ts` - Generates major-specific data files
- `createSimpleMajorsData.ts` - Creates simplified major datasets
- `createMajorsWithValues.ts` - Majors data with additional value mappings
- `createUnderscoreMajorsData.ts` - Formatted major data with underscores

### Filtering Examples
- `filterExample.ts` - Example filtering implementations
- `filterSystemExample.ts` - System-based filtering examples

## Dependencies

- **puppeteer** - Web scraping and browser automation
- **axios** - HTTP client for API requests
- **cheerio** - Server-side HTML parsing
- **typescript** - TypeScript compiler
- **ts-node** - TypeScript execution environment

## Installation

```bash
npm install
```

## Usage

Run any of the scraper files using ts-node:

```bash
npx ts-node unswScraper.ts
npx ts-node comprehensiveScraper.ts
npx ts-node createMajorsData.ts
```

## Study Areas Covered

- Architecture, Planning & Construction
- Business
- Engineering
- Science
- Medicine & Health
- Law & Justice
- Arts, Design & Architecture
- Education
- Built Environment
- Computer Science & Information Technology

## Output

The scrapers generate JSON files containing structured program data with:
- Program codes and names
- Faculty assignments
- Study area classifications
- Additional metadata

## License

ISC