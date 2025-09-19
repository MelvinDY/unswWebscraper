import puppeteer from 'puppeteer';
import * as fs from 'fs';
import * as path from 'path';

interface Program {
  value: string;
  label: string;
  faculty: string;
}

const STUDY_AREAS = [
  'Architecture%2C+Planning+%26+Construction',
  'Business',
  'Engineering',
  'Science',
  'Medicine+%26+Health',
  'Law+%26+Justice',
  'Arts%2C+Design+%26+Architecture',
  'Education',
  'Built+Environment',
  'Computer+Science+%26+Information+Technology'
];

const FACULTY_MAP: { [key: string]: string } = {
  'Engineering': 'Engineering',
  'Business': 'Business School',
  'Science': 'Science',
  'Medicine': 'Medicine & Health',
  'Health': 'Medicine & Health',
  'Law': 'Law & Justice',
  'Justice': 'Law & Justice',
  'Arts': 'Arts, Design & Architecture',
  'Design': 'Arts, Design & Architecture',
  'Architecture': 'Arts, Design & Architecture',
  'Built Environment': 'Built Environment',
  'Education': 'Education',
  'Computer Science': 'Engineering',
  'Information Technology': 'Engineering',
  'Commerce': 'Business School',
  'Economics': 'Business School',
  'Actuarial': 'Business School'
};

function getFacultyFromName(programName: string): string {
  for (const [key, value] of Object.entries(FACULTY_MAP)) {
    if (programName.includes(key)) {
      return value;
    }
  }
  return 'General';
}

function generateProgramCode(programName: string, index: number): string {
  const cleanName = programName.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

  if (cleanName.includes('BACHELOR')) {
    if (cleanName.includes('ENGINEERING')) return `370${index}`;
    if (cleanName.includes('COMMERCE')) return `350${index}`;
    if (cleanName.includes('SCIENCE')) return `397${index}`;
    if (cleanName.includes('ARTS')) return `340${index}`;
    if (cleanName.includes('LAW')) return `470${index}`;
    if (cleanName.includes('MEDICINE')) return `380${index}`;
  }
  if (cleanName.includes('MASTER')) {
    return `M${index}`;
  }
  if (cleanName.includes('DOCTOR')) {
    return `PHD${index}`;
  }

  return `PROG${index}`;
}

async function scrapeUNSWPrograms(): Promise<Program[]> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const allPrograms: Program[] = [];
  const seenPrograms = new Set<string>();
  let programIndex = 1000;

  try {
    for (const studyArea of STUDY_AREAS) {
      console.log(`Scraping study area: ${decodeURIComponent(studyArea)}...`);

      const page = await browser.newPage();
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

      const url = `https://www.unsw.edu.au/study/find-a-degree-or-course/degree-search-results?study-area=${studyArea}`;

      try {
        await page.goto(url, {
          waitUntil: 'networkidle2',
          timeout: 60000
        });

        await page.waitForSelector('.search-results, .degree-card, [data-testid="degree-card"], .course-card', { timeout: 10000 }).catch(() => {});

        await autoScroll(page);

        const programs = await page.evaluate(() => {
          const results: Array<{ name: string; level: string }> = [];

          const selectors = [
            '.degree-card h3, .degree-card h2',
            '[data-testid="degree-card"] h3, [data-testid="degree-card"] h2',
            '.course-card h3, .course-card h2',
            '.search-result-item h3, .search-result-item h2',
            'a[href*="/study/find-a-degree"] h3',
            '.card-title',
            '[class*="degree"] h3, [class*="degree"] h2',
            '[class*="course"] h3, [class*="course"] h2'
          ];

          const processedTexts = new Set<string>();

          for (const selector of selectors) {
            const elements = document.querySelectorAll(selector);
            elements.forEach((el: Element) => {
              let text = el.textContent?.trim() || '';

              if (text && !processedTexts.has(text)) {
                processedTexts.add(text);

                let level = 'undergraduate';
                const lowerText = text.toLowerCase();
                if (lowerText.includes('master') || lowerText.includes('graduate certificate') ||
                    lowerText.includes('graduate diploma') || lowerText.includes('doctor of')) {
                  level = 'postgraduate';
                }

                if (!lowerText.includes('double degree') &&
                    !lowerText.includes('dual degree') &&
                    !lowerText.includes('combined degree') &&
                    !lowerText.includes('/')) {
                  results.push({ name: text, level });
                }
              }
            });
          }

          const linkElements = document.querySelectorAll('a[href*="/study/find-a-degree"]');
          linkElements.forEach((link: Element) => {
            const text = link.textContent?.trim() || '';
            if (text && !processedTexts.has(text) &&
                (text.includes('Bachelor') || text.includes('Master') || text.includes('Doctor'))) {
              processedTexts.add(text);

              let level = 'undergraduate';
              const lowerText = text.toLowerCase();
              if (lowerText.includes('master') || lowerText.includes('graduate') ||
                  lowerText.includes('doctor of')) {
                level = 'postgraduate';
              }

              if (!lowerText.includes('double degree') &&
                  !lowerText.includes('dual degree') &&
                  !lowerText.includes('combined degree') &&
                  !lowerText.includes('/')) {
                results.push({ name: text, level });
              }
            }
          });

          return results;
        });

        for (const program of programs) {
          if (!seenPrograms.has(program.name)) {
            seenPrograms.add(program.name);

            const faculty = getFacultyFromName(program.name);
            const code = generateProgramCode(program.name, programIndex++);

            if (program.name.includes('(') && program.name.includes(')')) {
              const baseName = program.name.substring(0, program.name.indexOf('(')).trim();
              const specialization = program.name.match(/\(([^)]+)\)/)?.[1] || '';

              allPrograms.push({
                value: `${code}-${specialization.replace(/[^a-zA-Z]/g, '').toUpperCase().substring(0, 10)}`,
                label: program.name,
                faculty: faculty
              });
            } else {
              allPrograms.push({
                value: code,
                label: program.name,
                faculty: faculty
              });
            }
          }
        }

        console.log(`Found ${programs.length} programs in ${decodeURIComponent(studyArea)}`);

      } catch (error) {
        console.error(`Error scraping ${studyArea}:`, error);
      } finally {
        await page.close();
      }
    }

    console.log(`\nTotal unique programs found: ${allPrograms.length}`);

  } finally {
    await browser.close();
  }

  return allPrograms;
}

async function autoScroll(page: any) {
  await page.evaluate(async () => {
    await new Promise<void>((resolve) => {
      let totalHeight = 0;
      const distance = 100;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if(totalHeight >= scrollHeight){
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  });
}

function formatProgramsAsTypeScript(programs: Program[]): string {
  const sortedPrograms = programs.sort((a, b) => {
    if (a.faculty !== b.faculty) {
      return a.faculty.localeCompare(b.faculty);
    }
    return a.label.localeCompare(b.label);
  });

  let output = `export interface Program {
  value: string;
  label: string;
  faculty: string;
}

export const UNSW_PROGRAMS: Program[] = [\n`;

  let currentFaculty = '';
  sortedPrograms.forEach((program, index) => {
    if (program.faculty !== currentFaculty) {
      if (currentFaculty !== '') {
        output += '\n';
      }
      output += `  // ${program.faculty}\n`;
      currentFaculty = program.faculty;
    }

    output += `  { value: '${program.value}', label: '${program.label.replace(/'/g, "\\'")}', faculty: '${program.faculty}' }`;

    if (index < sortedPrograms.length - 1) {
      output += ',';
    }
    output += '\n';
  });

  output += `];

// Helper function to get programs by faculty
export function getProgramsByFaculty(faculty: string): Program[] {
  return UNSW_PROGRAMS.filter(program => program.faculty === faculty);
}

// Helper function to search programs
export function searchPrograms(searchTerm: string): Program[] {
  const term = searchTerm.toLowerCase();
  return UNSW_PROGRAMS.filter(program =>
    program.label.toLowerCase().includes(term) ||
    program.value.toLowerCase().includes(term) ||
    (program.faculty && program.faculty.toLowerCase().includes(term))
  );
}`;

  return output;
}

async function main() {
  console.log('Starting UNSW programs scraper...\n');

  const programs = await scrapeUNSWPrograms();

  const typeScriptOutput = formatProgramsAsTypeScript(programs);

  const outputPath = path.join(__dirname, 'unswPrograms.ts');
  fs.writeFileSync(outputPath, typeScriptOutput);

  console.log(`\n✅ Successfully scraped and saved ${programs.length} programs to unswPrograms.ts`);

  const facultyCounts: { [key: string]: number } = {};
  programs.forEach(p => {
    facultyCounts[p.faculty] = (facultyCounts[p.faculty] || 0) + 1;
  });

  console.log('\nPrograms by faculty:');
  Object.entries(facultyCounts).sort().forEach(([faculty, count]) => {
    console.log(`  ${faculty}: ${count}`);
  });
}

main().catch(console.error);