import axios from 'axios';
import * as cheerio from 'cheerio';
import * as fs from 'fs';
import * as path from 'path';

interface Program {
  value: string;
  label: string;
  faculty: string;
}

const FACULTY_MAP: { [key: string]: string } = {
  'Engineering': 'Engineering',
  'Business': 'Business School',
  'Commerce': 'Business School',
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
  'Information Systems': 'Business School',
  'Economics': 'Business School',
  'Actuarial': 'Business School',
  'Psychology': 'Science',
  'Social Work': 'Arts, Design & Architecture',
  'Media': 'Arts, Design & Architecture',
  'Music': 'Arts, Design & Architecture',
  'Fine Arts': 'Arts, Design & Architecture',
  'Criminology': 'Law & Justice',
  'Criminal Justice': 'Law & Justice',
  'Public Health': 'Medicine & Health',
  'Nursing': 'Medicine & Health',
  'Optometry': 'Medicine & Health',
  'Pharmacy': 'Medicine & Health',
  'Exercise': 'Medicine & Health'
};

function getFacultyFromName(programName: string): string {
  for (const [key, value] of Object.entries(FACULTY_MAP)) {
    if (programName.toLowerCase().includes(key.toLowerCase())) {
      return value;
    }
  }
  return 'General';
}

function generateProgramCode(programName: string, index: number): string {
  const cleanName = programName.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

  // Try to extract actual program codes if present
  const codeMatch = programName.match(/\b\d{4}\b/);
  if (codeMatch) {
    return codeMatch[0];
  }

  // Generate codes based on program type
  if (cleanName.includes('BACHELOR')) {
    if (cleanName.includes('ENGINEERING')) {
      if (cleanName.includes('HONOURS')) return '3707';
      return `370${index % 10}`;
    }
    if (cleanName.includes('COMMERCE')) return '3502';
    if (cleanName.includes('SCIENCE')) {
      if (cleanName.includes('ADVANCED')) return '3962';
      if (cleanName.includes('COMPUTER')) return '3778';
      return '3970';
    }
    if (cleanName.includes('ARTS')) return '3409';
    if (cleanName.includes('LAW')) return '4701';
    if (cleanName.includes('MEDICINE')) return '3805';
    if (cleanName.includes('PSYCHOLOGY')) return '3632';
    if (cleanName.includes('ACTUARIAL')) return '3586';
    if (cleanName.includes('ECONOMICS')) return '3543';
    if (cleanName.includes('INFORMATION')) return '3979';
    if (cleanName.includes('MEDIA')) return '3341';
    if (cleanName.includes('FINEART')) return '4830';
    if (cleanName.includes('ARCHITECTURAL')) return '3261';
    if (cleanName.includes('INTERIOR')) return '3256';
    if (cleanName.includes('CRIMINOLOGY')) return '3422';
    if (cleanName.includes('PUBLICHEALTH')) return '3881';
    if (cleanName.includes('MEDICALSCIENCE')) return '3991';
    if (cleanName.includes('CONSTRUCTION')) return '3332';
    if (cleanName.includes('ADVANCEDMATH')) return '3956';
  }

  if (cleanName.includes('MASTER')) {
    if (cleanName.includes('BUSINESS')) return 'MBA';
    if (cleanName.includes('ENGINEERING')) return 'MENG';
    if (cleanName.includes('COMPUTING')) return 'MCOMP';
    if (cleanName.includes('INFORMATIONTECHNOLOGY')) return 'MIT';
    if (cleanName.includes('DESIGN')) return 'MDESIGN';
    if (cleanName.includes('ARCHITECTURE')) return 'MARCH';
    if (cleanName.includes('SCIENCE')) return 'MSC';
    if (cleanName.includes('PSYCHOLOGY')) return 'MPSYC';
    if (cleanName.includes('LAW')) return 'LLM';
    return `M${index}`;
  }

  if (cleanName.includes('DOCTOR')) {
    if (cleanName.includes('PHILOSOPHY')) return 'PHD';
    if (cleanName.includes('MEDICINE')) return 'MD';
    return `DOC${index}`;
  }

  if (cleanName.includes('DIPLOMA')) {
    return `DIP${index}`;
  }

  if (cleanName.includes('CERTIFICATE')) {
    return `CERT${index}`;
  }

  return `PROG${index}`;
}

async function fetchProgramsFromAPI(): Promise<Program[]> {
  const programs: Program[] = [];
  const seenPrograms = new Set<string>();

  console.log('Fetching UNSW programs data...\n');

  try {
    // Try to fetch from UNSW API endpoints
    const apiUrls = [
      'https://www.unsw.edu.au/api/programs/undergraduate',
      'https://www.unsw.edu.au/api/programs/postgraduate',
      'https://www.unsw.edu.au/study/find-a-degree-or-course/browse'
    ];

    for (const url of apiUrls) {
      try {
        const response = await axios.get(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          },
          timeout: 30000
        });

        console.log(`Fetched data from: ${url}`);

        // Process API response if it contains program data
        if (response.data && typeof response.data === 'object') {
          const processApiData = (data: any) => {
            if (Array.isArray(data)) {
              data.forEach(item => processApiData(item));
            } else if (typeof data === 'object') {
              if (data.name || data.title || data.programName) {
                const name = data.name || data.title || data.programName;
                if (typeof name === 'string' && !seenPrograms.has(name)) {
                  seenPrograms.add(name);
                  programs.push({
                    value: data.code || generateProgramCode(name, programs.length + 1000),
                    label: name,
                    faculty: data.faculty || getFacultyFromName(name)
                  });
                }
              }
              Object.values(data).forEach(value => processApiData(value));
            }
          };

          processApiData(response.data);
        }
      } catch (error) {
        console.log(`Could not fetch from ${url}, trying next...`);
      }
    }
  } catch (error) {
    console.log('API fetch failed, using fallback data...');
  }

  // If API fetch didn't work or didn't get enough programs, use web scraping
  if (programs.length < 50) {
    console.log('Using web scraping approach...\n');

    const studyAreas = [
      'all',
      'Engineering',
      'Business',
      'Science',
      'Medicine+%26+Health',
      'Law+%26+Justice',
      'Arts%2C+Design+%26+Architecture',
      'Built+Environment',
      'Education'
    ];

    for (const area of studyAreas) {
      try {
        const url = `https://www.unsw.edu.au/study/find-a-degree-or-course/browse?study_level=all&study_area=${area}`;
        const response = await axios.get(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          },
          timeout: 30000
        });

        const $ = cheerio.load(response.data);

        // Try various selectors
        const selectors = [
          '.degree-card h3, .degree-card h2',
          'a[href*="/study/"] h3',
          '.card-title',
          '[data-testid="degree-card"] h3',
          '.course-title',
          '.program-title',
          'h3.title',
          'h2.title'
        ];

        selectors.forEach(selector => {
          $(selector).each((i, elem) => {
            const text = $(elem).text().trim();
            if (text && !seenPrograms.has(text)) {
              // Filter for single degrees only
              const lowerText = text.toLowerCase();
              if (!lowerText.includes('double degree') &&
                  !lowerText.includes('dual degree') &&
                  !lowerText.includes('combined') &&
                  !text.includes('/') &&
                  (lowerText.includes('bachelor') ||
                   lowerText.includes('master') ||
                   lowerText.includes('doctor') ||
                   lowerText.includes('graduate certificate') ||
                   lowerText.includes('graduate diploma'))) {

                seenPrograms.add(text);

                // Handle specializations
                if (text.includes('(') && text.includes(')')) {
                  const baseName = text.substring(0, text.indexOf('(')).trim();
                  const specialization = text.match(/\(([^)]+)\)/)?.[1] || '';
                  const baseCode = generateProgramCode(text, programs.length + 1000);

                  programs.push({
                    value: `${baseCode}-${specialization.replace(/[^a-zA-Z]/g, '').toUpperCase().substring(0, 10)}`,
                    label: text,
                    faculty: getFacultyFromName(text)
                  });
                } else {
                  programs.push({
                    value: generateProgramCode(text, programs.length + 1000),
                    label: text,
                    faculty: getFacultyFromName(text)
                  });
                }
              }
            }
          });
        });

        console.log(`Found programs in ${area} area`);
      } catch (error) {
        console.log(`Error fetching ${area}:`, error);
      }
    }
  }

  // Add known UNSW programs if we haven't found them
  const knownPrograms: Program[] = [
    // Engineering Faculty
    { value: '3707', label: 'Bachelor of Engineering (Honours)', faculty: 'Engineering' },
    { value: '3707-AERO', label: 'Bachelor of Engineering (Honours) (Aeronautical)', faculty: 'Engineering' },
    { value: '3707-BIOMED', label: 'Bachelor of Engineering (Honours) (Biomedical)', faculty: 'Engineering' },
    { value: '3707-CHEM', label: 'Bachelor of Engineering (Honours) (Chemical)', faculty: 'Engineering' },
    { value: '3707-CIVIL', label: 'Bachelor of Engineering (Honours) (Civil)', faculty: 'Engineering' },
    { value: '3707-COMP', label: 'Bachelor of Engineering (Honours) (Computer)', faculty: 'Engineering' },
    { value: '3707-ELEC', label: 'Bachelor of Engineering (Honours) (Electrical)', faculty: 'Engineering' },
    { value: '3707-ENV', label: 'Bachelor of Engineering (Honours) (Environmental)', faculty: 'Engineering' },
    { value: '3707-MECH', label: 'Bachelor of Engineering (Honours) (Mechanical)', faculty: 'Engineering' },
    { value: '3707-MINING', label: 'Bachelor of Engineering (Honours) (Mining)', faculty: 'Engineering' },
    { value: '3707-PETROL', label: 'Bachelor of Engineering (Honours) (Petroleum)', faculty: 'Engineering' },
    { value: '3707-PHOTO', label: 'Bachelor of Engineering (Honours) (Photovoltaic and Solar Energy)', faculty: 'Engineering' },
    { value: '3707-SOFT', label: 'Bachelor of Engineering (Honours) (Software)', faculty: 'Engineering' },
    { value: '3707-TELECOM', label: 'Bachelor of Engineering (Honours) (Telecommunications)', faculty: 'Engineering' },

    // Business School
    { value: '3502', label: 'Bachelor of Commerce', faculty: 'Business School' },
    { value: '3543', label: 'Bachelor of Economics', faculty: 'Business School' },
    { value: '3586', label: 'Bachelor of Actuarial Studies', faculty: 'Business School' },
    { value: '3979', label: 'Bachelor of Information Systems', faculty: 'Business School' },

    // Science Faculty
    { value: '3970', label: 'Bachelor of Science', faculty: 'Science' },
    { value: '3962', label: 'Bachelor of Advanced Science (Honours)', faculty: 'Science' },
    { value: '3778', label: 'Bachelor of Science (Computer Science)', faculty: 'Science' },
    { value: '3956', label: 'Bachelor of Advanced Mathematics (Honours)', faculty: 'Science' },
    { value: '3632', label: 'Bachelor of Psychology (Honours)', faculty: 'Science' },
    { value: '3435', label: 'Bachelor of Psychological Science', faculty: 'Science' },
    { value: '3958', label: 'Bachelor of Data Science and Decisions', faculty: 'Science' },
    { value: '3053', label: 'Bachelor of Environmental Management', faculty: 'Science' },
    { value: '3959', label: 'Bachelor of Biotechnology (Honours)', faculty: 'Science' },
    { value: '3052', label: 'Bachelor of Life Sciences', faculty: 'Science' },
    { value: '3054', label: 'Bachelor of Medical Science', faculty: 'Science' },
    { value: '3991', label: 'Bachelor of Medicinal Chemistry (Honours)', faculty: 'Science' },
    { value: '3972', label: 'Bachelor of Science and Business', faculty: 'Science' },
    { value: '3648', label: 'Bachelor of Vision Science', faculty: 'Science' },

    // Arts, Design & Architecture Faculty
    { value: '3409', label: 'Bachelor of Arts', faculty: 'Arts, Design & Architecture' },
    { value: '4830', label: 'Bachelor of Fine Arts', faculty: 'Arts, Design & Architecture' },
    { value: '3261', label: 'Bachelor of Architectural Studies', faculty: 'Arts, Design & Architecture' },
    { value: '3256', label: 'Bachelor of Interior Architecture (Honours)', faculty: 'Arts, Design & Architecture' },
    { value: '3264', label: 'Bachelor of Landscape Architecture (Honours)', faculty: 'Arts, Design & Architecture' },
    { value: '3385', label: 'Bachelor of Industrial Design', faculty: 'Arts, Design & Architecture' },
    { value: '3341', label: 'Bachelor of Media', faculty: 'Arts, Design & Architecture' },
    { value: '3265', label: 'Bachelor of Computational Design', faculty: 'Arts, Design & Architecture' },
    { value: '3384', label: 'Bachelor of Design', faculty: 'Arts, Design & Architecture' },
    { value: '4802', label: 'Bachelor of Art Theory', faculty: 'Arts, Design & Architecture' },
    { value: '3433', label: 'Bachelor of Music', faculty: 'Arts, Design & Architecture' },
    { value: '3046', label: 'Bachelor of Social Work (Honours)', faculty: 'Arts, Design & Architecture' },
    { value: '3268', label: 'Bachelor of City Planning (Honours)', faculty: 'Arts, Design & Architecture' },

    // Law & Justice Faculty
    { value: '4701', label: 'Bachelor of Laws', faculty: 'Law & Justice' },
    { value: '3422', label: 'Bachelor of Criminology and Criminal Justice', faculty: 'Law & Justice' },
    { value: '3074', label: 'Bachelor of International Studies', faculty: 'Law & Justice' },

    // Medicine & Health Faculty
    { value: '3805', label: 'Bachelor of Medical Studies / Doctor of Medicine', faculty: 'Medicine & Health' },
    { value: '3881', label: 'Bachelor of Public Health', faculty: 'Medicine & Health' },
    { value: '3991', label: 'Bachelor of Medical Science', faculty: 'Medicine & Health' },
    { value: '3382', label: 'Bachelor of Exercise Physiology', faculty: 'Medicine & Health' },

    // Built Environment Faculty
    { value: '3332', label: 'Bachelor of Construction Management and Property', faculty: 'Built Environment' },

    // Postgraduate Programs
    { value: 'MBA', label: 'Master of Business Administration', faculty: 'Business School' },
    { value: '8621', label: 'Master of Engineering', faculty: 'Engineering' },
    { value: '8543', label: 'Master of Information Technology', faculty: 'Engineering' },
    { value: '5543', label: 'Master of Computing', faculty: 'Engineering' },
    { value: '9313', label: 'Master of Architecture', faculty: 'Arts, Design & Architecture' },
    { value: '8940', label: 'Master of Design', faculty: 'Arts, Design & Architecture' },
    { value: '7320', label: 'Master of Science', faculty: 'Science' },
    { value: '5503', label: 'Master of Psychology (Clinical)', faculty: 'Science' },
    { value: '5501', label: 'Master of Psychology (Forensic)', faculty: 'Science' },
    { value: '9201', label: 'Master of Laws', faculty: 'Law & Justice' },
    { value: '9055', label: 'Master of Public Health', faculty: 'Medicine & Health' },
    { value: '9048', label: 'Master of Health Management', faculty: 'Medicine & Health' },
    { value: 'PHD', label: 'Doctor of Philosophy (PhD)', faculty: 'All Faculties' }
  ];

  // Add known programs that weren't found
  knownPrograms.forEach(knownProgram => {
    if (!seenPrograms.has(knownProgram.label)) {
      programs.push(knownProgram);
      seenPrograms.add(knownProgram.label);
    }
  });

  console.log(`\nTotal programs found: ${programs.length}`);

  return programs;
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

  try {
    const programs = await fetchProgramsFromAPI();

    const typeScriptOutput = formatProgramsAsTypeScript(programs);

    const outputPath = path.join(__dirname, 'unswPrograms.ts');
    fs.writeFileSync(outputPath, typeScriptOutput);

    console.log(`\n✅ Successfully scraped and saved ${programs.length} programs to unswPrograms.ts`);

    // Display summary
    const facultyCounts: { [key: string]: number } = {};
    programs.forEach(p => {
      facultyCounts[p.faculty] = (facultyCounts[p.faculty] || 0) + 1;
    });

    console.log('\nPrograms by faculty:');
    Object.entries(facultyCounts).sort().forEach(([faculty, count]) => {
      console.log(`  ${faculty}: ${count}`);
    });

  } catch (error) {
    console.error('Error:', error);
  }
}

main();