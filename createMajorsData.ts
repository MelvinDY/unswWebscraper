import { UNSW_PROGRAMS_STRUCTURED } from './unswProgramsStructured';
import * as fs from 'fs';

interface Major {
  value: string;           // Unique identifier for the major
  label: string;          // Display name
  faculty: string;        // Which faculty offers this major
  programTypes: string[]; // Which degree types offer this major (Bachelor, Master, etc.)
  relatedPrograms: string[]; // Program codes that offer this major
}

function createMajorsData() {
  const majorsMap = new Map<string, Major>();

  // Process all programs to extract majors/specializations
  UNSW_PROGRAMS_STRUCTURED.forEach(program => {
    if (program.specialization) {
      const majorKey = `${program.specialization}-${program.faculty}`.toLowerCase().replace(/[^a-z0-9]/g, '-');

      if (!majorsMap.has(majorKey)) {
        majorsMap.set(majorKey, {
          value: majorKey,
          label: program.specialization,
          faculty: program.faculty,
          programTypes: [],
          relatedPrograms: []
        });
      }

      const major = majorsMap.get(majorKey)!;

      // Add program type if not already included
      if (!major.programTypes.includes(program.degreeType)) {
        major.programTypes.push(program.degreeType);
      }

      // Add program code if not already included
      if (!major.relatedPrograms.includes(program.value)) {
        major.relatedPrograms.push(program.value);
      }
    }
  });

  // Add common majors that might be implicit in base program names
  const additionalMajors: Major[] = [
    // Business majors
    { value: 'accounting-business-school', label: 'Accounting', faculty: 'Business School', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3502', '8409', '8372'] },
    { value: 'finance-business-school', label: 'Finance', faculty: 'Business School', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3502', '8406', '8316'] },
    { value: 'marketing-business-school', label: 'Marketing', faculty: 'Business School', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3502', '8415'] },
    { value: 'management-business-school', label: 'Management', faculty: 'Business School', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3502', '8404'] },
    { value: 'economics-business-school', label: 'Economics', faculty: 'Business School', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3543', '7004'] },
    { value: 'actuarial-studies-business-school', label: 'Actuarial Studies', faculty: 'Business School', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3586', '8411'] },
    { value: 'information-systems-business-school', label: 'Information Systems', faculty: 'Business School', programTypes: ['Bachelor'], relatedPrograms: ['3979'] },

    // Science majors (from Bachelor of Science program)
    { value: 'mathematics-science', label: 'Mathematics', faculty: 'Science', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3970', '3956', '8719'] },
    { value: 'physics-science', label: 'Physics', faculty: 'Science', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3970', '8930'] },
    { value: 'chemistry-science', label: 'Chemistry', faculty: 'Science', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3970', '3991', '8930'] },
    { value: 'biology-science', label: 'Biology', faculty: 'Science', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3970', '3052', '8930'] },
    { value: 'psychology-science', label: 'Psychology', faculty: 'Science', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3632', '3435', '5503', '5501', '5502'] },
    { value: 'statistics-science', label: 'Statistics', faculty: 'Science', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3970', '8950'] },
    { value: 'data-science-science', label: 'Data Science', faculty: 'Science', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3958', '5338'] },
    { value: 'environmental-science-science', label: 'Environmental Science', faculty: 'Science', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3970', '3053', '8281'] },
    { value: 'biotechnology-science', label: 'Biotechnology', faculty: 'Science', programTypes: ['Bachelor'], relatedPrograms: ['3959'] },
    { value: 'medical-science-science', label: 'Medical Science', faculty: 'Science', programTypes: ['Bachelor'], relatedPrograms: ['3054'] },
    { value: 'optometry-science', label: 'Optometry', faculty: 'Science', programTypes: ['Bachelor'], relatedPrograms: ['3645'] },
    { value: 'vision-science-science', label: 'Vision Science', faculty: 'Science', programTypes: ['Bachelor'], relatedPrograms: ['3648'] },
    { value: 'aviation-science', label: 'Aviation', faculty: 'Science', programTypes: ['Bachelor'], relatedPrograms: ['3715', '3980'] },

    // Arts majors (common majors within Bachelor of Arts)
    { value: 'english-arts-design-architecture', label: 'English', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3409'] },
    { value: 'history-arts-design-architecture', label: 'History', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3409'] },
    { value: 'philosophy-arts-design-architecture', label: 'Philosophy', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3409'] },
    { value: 'sociology-arts-design-architecture', label: 'Sociology', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3409'] },
    { value: 'political-science-arts-design-architecture', label: 'Political Science', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3409'] },
    { value: 'anthropology-arts-design-architecture', label: 'Anthropology', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3409'] },
    { value: 'linguistics-arts-design-architecture', label: 'Linguistics', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3409'] },
    { value: 'international-studies-arts-design-architecture', label: 'International Studies', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3457'] },
    { value: 'media-studies-arts-design-architecture', label: 'Media Studies', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3341', '4803'] },
    { value: 'music-arts-design-architecture', label: 'Music', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3433'] },
    { value: 'fine-arts-arts-design-architecture', label: 'Fine Arts', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['4830'] },
    { value: 'design-arts-design-architecture', label: 'Design', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3384', '8940'] },
    { value: 'architecture-arts-design-architecture', label: 'Architecture', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3261', '9313'] },
    { value: 'interior-architecture-arts-design-architecture', label: 'Interior Architecture', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3256'] },
    { value: 'landscape-architecture-arts-design-architecture', label: 'Landscape Architecture', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3264'] },
    { value: 'industrial-design-arts-design-architecture', label: 'Industrial Design', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3385'] },
    { value: 'computational-design-arts-design-architecture', label: 'Computational Design', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3265'] },
    { value: 'social-work-arts-design-architecture', label: 'Social Work', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3046'] },
    { value: 'education-arts-design-architecture', label: 'Education', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3343', '3344', '8920', '8910'] },
    { value: 'urban-planning-arts-design-architecture', label: 'Urban Planning', faculty: 'Arts, Design & Architecture', programTypes: ['Bachelor'], relatedPrograms: ['3268'] },

    // Medicine & Health majors
    { value: 'medicine-medicine-health', label: 'Medicine', faculty: 'Medicine & Health', programTypes: ['Bachelor', 'Doctor'], relatedPrograms: ['3805'] },
    { value: 'public-health-medicine-health', label: 'Public Health', faculty: 'Medicine & Health', programTypes: ['Bachelor', 'Master', 'Doctor'], relatedPrograms: ['3881', '3456', '9046', '3161'] },
    { value: 'pharmacy-medicine-health', label: 'Pharmacy', faculty: 'Medicine & Health', programTypes: ['Bachelor'], relatedPrograms: ['3482'] },
    { value: 'exercise-physiology-medicine-health', label: 'Exercise Physiology', faculty: 'Medicine & Health', programTypes: ['Bachelor'], relatedPrograms: ['3382'] },
    { value: 'health-science-medicine-health', label: 'Health Science', faculty: 'Medicine & Health', programTypes: ['Bachelor'], relatedPrograms: ['3450'] },
    { value: 'biostatistics-medicine-health', label: 'Biostatistics', faculty: 'Medicine & Health', programTypes: ['Master'], relatedPrograms: ['9048'] },
    { value: 'health-management-medicine-health', label: 'Health Management', faculty: 'Medicine & Health', programTypes: ['Master'], relatedPrograms: ['9573'] },
    { value: 'global-health-medicine-health', label: 'Global Health', faculty: 'Medicine & Health', programTypes: ['Master'], relatedPrograms: ['9372'] },
    { value: 'clinical-optometry-medicine-health', label: 'Clinical Optometry', faculty: 'Medicine & Health', programTypes: ['Master'], relatedPrograms: ['9360'] },

    // Law & Justice majors
    { value: 'law-law-justice', label: 'Law', faculty: 'Law & Justice', programTypes: ['Bachelor', 'Master', 'Juris Doctor'], relatedPrograms: ['4701', '9200', '9230'] },
    { value: 'criminology-law-justice', label: 'Criminology', faculty: 'Law & Justice', programTypes: ['Bachelor'], relatedPrograms: ['3422'] },
    { value: 'criminal-justice-law-justice', label: 'Criminal Justice', faculty: 'Law & Justice', programTypes: ['Bachelor'], relatedPrograms: ['3422'] },
    { value: 'international-studies-law-justice', label: 'International Studies', faculty: 'Law & Justice', programTypes: ['Bachelor'], relatedPrograms: ['3074'] },
    { value: 'politics-law-justice', label: 'Politics', faculty: 'Law & Justice', programTypes: ['Bachelor'], relatedPrograms: ['4781'] },

    // Built Environment majors
    { value: 'construction-management-built-environment', label: 'Construction Management', faculty: 'Built Environment', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3332', '8147'] },
    { value: 'property-built-environment', label: 'Property', faculty: 'Built Environment', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3332', '3331', '8143'] },
    { value: 'planning-built-environment', label: 'Planning', faculty: 'Built Environment', programTypes: ['Bachelor', 'Master'], relatedPrograms: ['3260', '8128'] },
    { value: 'urban-development-built-environment', label: 'Urban Development', faculty: 'Built Environment', programTypes: ['Master'], relatedPrograms: ['8131'] },
    { value: 'heritage-conservation-built-environment', label: 'Heritage Conservation', faculty: 'Built Environment', programTypes: ['Master'], relatedPrograms: ['8132'] },
    { value: 'sustainable-built-environment-built-environment', label: 'Sustainable Built Environment', faculty: 'Built Environment', programTypes: ['Master'], relatedPrograms: ['8127'] },

    // Education majors
    { value: 'primary-education-education', label: 'Primary Education', faculty: 'Education', programTypes: ['Bachelor'], relatedPrograms: ['4053'] },
    { value: 'secondary-education-education', label: 'Secondary Education', faculty: 'Education', programTypes: ['Bachelor'], relatedPrograms: ['4054'] },
    { value: 'educational-administration-education', label: 'Educational Administration', faculty: 'Education', programTypes: ['Master'], relatedPrograms: ['8932'] }
  ];

  // Add additional majors to the map
  additionalMajors.forEach(major => {
    if (!majorsMap.has(major.value)) {
      majorsMap.set(major.value, major);
    }
  });

  // Convert map to array and sort
  const majors = Array.from(majorsMap.values()).sort((a, b) => {
    if (a.faculty !== b.faculty) {
      return a.faculty.localeCompare(b.faculty);
    }
    return a.label.localeCompare(b.label);
  });

  return majors;
}

// Generate the TypeScript file
function generateMajorsFile(majors: Major[]) {
  const output = `export interface Major {
  value: string;           // Unique identifier for the major
  label: string;          // Display name
  faculty: string;        // Which faculty offers this major
  programTypes: string[]; // Which degree types offer this major (Bachelor, Master, etc.)
  relatedPrograms: string[]; // Program codes that offer this major
}

export const UNSW_MAJORS: Major[] = ${JSON.stringify(majors, null, 2)};

// Helper function to get majors by faculty
export function getMajorsByFaculty(faculty: string): Major[] {
  return UNSW_MAJORS.filter(major => major.faculty === faculty);
}

// Helper function to search majors
export function searchMajors(searchTerm: string): Major[] {
  const term = searchTerm.toLowerCase();
  return UNSW_MAJORS.filter(major =>
    major.label.toLowerCase().includes(term) ||
    major.faculty.toLowerCase().includes(term)
  );
}

// Get all unique faculties that offer majors
export function getFacultiesWithMajors(): string[] {
  return Array.from(new Set(UNSW_MAJORS.map(m => m.faculty))).sort();
}

// Get majors available for specific degree type
export function getMajorsByDegreeType(degreeType: string): Major[] {
  return UNSW_MAJORS.filter(major => major.programTypes.includes(degreeType));
}

// Get undergraduate majors only
export function getUndergraduateMajors(): Major[] {
  return UNSW_MAJORS.filter(major => major.programTypes.includes('Bachelor'));
}

// Get postgraduate majors only
export function getPostgraduateMajors(): Major[] {
  return UNSW_MAJORS.filter(major =>
    major.programTypes.some(type => ['Master', 'Doctor', 'Graduate Certificate', 'Graduate Diploma'].includes(type))
  );
}

// Find programs that offer a specific major
export function getProgramsForMajor(majorValue: string): string[] {
  const major = UNSW_MAJORS.find(m => m.value === majorValue);
  return major ? major.relatedPrograms : [];
}

// Get major statistics
export function getMajorStats() {
  const stats = {
    total: UNSW_MAJORS.length,
    byFaculty: {} as Record<string, number>,
    byDegreeType: {} as Record<string, number>
  };

  UNSW_MAJORS.forEach(major => {
    // Count by faculty
    stats.byFaculty[major.faculty] = (stats.byFaculty[major.faculty] || 0) + 1;

    // Count by degree type
    major.programTypes.forEach(type => {
      stats.byDegreeType[type] = (stats.byDegreeType[type] || 0) + 1;
    });
  });

  return stats;
}`;

  return output;
}

// Main execution
const majors = createMajorsData();
const fileContent = generateMajorsFile(majors);

// Write the file
fs.writeFileSync('./unswMajors.ts', fileContent);

console.log(`✅ Generated unswMajors.ts with ${majors.length} majors`);

// Display summary
const stats = {
  total: majors.length,
  byFaculty: {} as Record<string, number>,
  withSpecializations: majors.filter(m => m.relatedPrograms.length > 0).length
};

majors.forEach(major => {
  stats.byFaculty[major.faculty] = (stats.byFaculty[major.faculty] || 0) + 1;
});

console.log('\nMajors by faculty:');
Object.entries(stats.byFaculty).sort().forEach(([faculty, count]) => {
  console.log(`  ${faculty}: ${count}`);
});

console.log(`\nTotal majors with program mappings: ${stats.withSpecializations}`);

// Show some examples
console.log('\nExample majors:');
const examples = majors.slice(0, 10);
examples.forEach(major => {
  console.log(`  ${major.label} (${major.faculty}) - ${major.programTypes.join(', ')}`);
});