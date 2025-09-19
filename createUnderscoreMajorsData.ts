import { UNSW_PROGRAMS_STRUCTURED } from './unswProgramsStructured';
import * as fs from 'fs';

interface Major {
  value: string;
  label: string;
  faculty: string;
}

function generateUnderscoreMajorCode(label: string): string {
  // Handle special cases first
  const specialCases: { [key: string]: string } = {
    'Computer Science': 'COMP_SCI',
    'Data Science': 'DATA_SCI',
    'Environmental Science': 'ENV_SCI',
    'Materials Science': 'MAT_SCI',
    'Medical Science': 'MED_SCI',
    'Vision Science': 'VISION_SCI',
    'Food Science': 'FOOD_SCI',
    'Political Science': 'POL_SCI',
    'Exercise Physiology': 'EX_PHYSIOL',
    'Public Health': 'PUBLIC_HEALTH',
    'Health Science': 'HEALTH_SCI',
    'Global Health': 'GLOBAL_HEALTH',
    'Health Management': 'HEALTH_MGMT',
    'Clinical Optometry': 'CLIN_OPTOM',
    'Criminal Justice': 'CRIM_JUSTICE',
    'International Studies': 'INT_STUDIES',
    'Actuarial Studies': 'ACT_STUDIES',
    'Information Systems': 'INFO_SYS',
    'Construction Management': 'CONST_MGMT',
    'Urban Development': 'URBAN_DEV',
    'Heritage Conservation': 'HERITAGE_CON',
    'Sustainable Built Environment': 'SUSTAIN_ENV',
    'Primary Education': 'PRIM_ED',
    'Secondary Education': 'SEC_ED',
    'Educational Administration': 'ED_ADMIN',
    'Fine Arts': 'FINE_ARTS',
    'Media Studies': 'MEDIA_STUDIES',
    'Social Work': 'SOCIAL_WORK',
    'Urban Planning': 'URBAN_PLAN',
    'Interior Architecture': 'INT_ARCH',
    'Landscape Architecture': 'LANDSCAPE_ARCH',
    'Industrial Design': 'IND_DESIGN',
    'Computational Design': 'COMP_DESIGN',
    'Chemical Product Engineering': 'CHEM_PROD_ENG',
    'Civil with Architecture': 'CIVIL_ARCH',
    'Food Process Engineering': 'FOOD_PROC_ENG',
    'Industrial Chemistry': 'IND_CHEM',
    'Mechanical and Manufacturing': 'MECH_MANUF',
    'Naval Architecture': 'NAVAL_ARCH',
    'Photovoltaic and Solar Energy': 'SOLAR_ENERGY',
    'Project Management': 'PROJ_MGMT',
    'Renewable Energy': 'RENEW_ENERGY',
    'Satellite Systems': 'SAT_SYS',
    'Sustainable Systems': 'SUSTAIN_SYS',
    'Systems and Control': 'SYS_CONTROL',
    'Water Resources': 'WATER_RES'
  };

  if (specialCases[label]) {
    return specialCases[label];
  }

  // Convert to uppercase and replace spaces with underscores
  return label.toUpperCase().replace(/[^A-Z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
}

function createUnderscoreMajorsData() {
  const majorsSet = new Set<string>();
  const majors: Major[] = [];

  // Extract specializations from structured programs
  UNSW_PROGRAMS_STRUCTURED.forEach(program => {
    if (program.specialization) {
      const majorKey = `${program.specialization}|${program.faculty}`;
      if (!majorsSet.has(majorKey)) {
        majorsSet.add(majorKey);
        majors.push({
          value: generateUnderscoreMajorCode(program.specialization),
          label: program.specialization,
          faculty: program.faculty
        });
      }
    }
  });

  // Add comprehensive list of majors
  const additionalMajors: Major[] = [
    // Business majors
    { value: 'ACCOUNTING', label: 'Accounting', faculty: 'Business School' },
    { value: 'FINANCE', label: 'Finance', faculty: 'Business School' },
    { value: 'MARKETING', label: 'Marketing', faculty: 'Business School' },
    { value: 'MANAGEMENT', label: 'Management', faculty: 'Business School' },
    { value: 'ECONOMICS', label: 'Economics', faculty: 'Business School' },
    { value: 'ACT_STUDIES', label: 'Actuarial Studies', faculty: 'Business School' },
    { value: 'INFO_SYS', label: 'Information Systems', faculty: 'Business School' },

    // Science majors
    { value: 'MATH', label: 'Mathematics', faculty: 'Science' },
    { value: 'PHYSICS', label: 'Physics', faculty: 'Science' },
    { value: 'CHEMISTRY', label: 'Chemistry', faculty: 'Science' },
    { value: 'BIOLOGY', label: 'Biology', faculty: 'Science' },
    { value: 'PSYCHOLOGY', label: 'Psychology', faculty: 'Science' },
    { value: 'STATISTICS', label: 'Statistics', faculty: 'Science' },
    { value: 'DATA_SCI', label: 'Data Science', faculty: 'Science' },
    { value: 'ENV_SCI', label: 'Environmental Science', faculty: 'Science' },
    { value: 'BIOTECH', label: 'Biotechnology', faculty: 'Science' },
    { value: 'MED_SCI', label: 'Medical Science', faculty: 'Science' },
    { value: 'OPTOMETRY', label: 'Optometry', faculty: 'Science' },
    { value: 'VISION_SCI', label: 'Vision Science', faculty: 'Science' },
    { value: 'AVIATION', label: 'Aviation', faculty: 'Science' },

    // Arts, Design & Architecture majors
    { value: 'ENGLISH', label: 'English', faculty: 'Arts, Design & Architecture' },
    { value: 'HISTORY', label: 'History', faculty: 'Arts, Design & Architecture' },
    { value: 'PHILOSOPHY', label: 'Philosophy', faculty: 'Arts, Design & Architecture' },
    { value: 'SOCIOLOGY', label: 'Sociology', faculty: 'Arts, Design & Architecture' },
    { value: 'POL_SCI', label: 'Political Science', faculty: 'Arts, Design & Architecture' },
    { value: 'ANTHROPOLOGY', label: 'Anthropology', faculty: 'Arts, Design & Architecture' },
    { value: 'LINGUISTICS', label: 'Linguistics', faculty: 'Arts, Design & Architecture' },
    { value: 'INT_STUDIES', label: 'International Studies', faculty: 'Arts, Design & Architecture' },
    { value: 'MEDIA_STUDIES', label: 'Media Studies', faculty: 'Arts, Design & Architecture' },
    { value: 'MUSIC', label: 'Music', faculty: 'Arts, Design & Architecture' },
    { value: 'FINE_ARTS', label: 'Fine Arts', faculty: 'Arts, Design & Architecture' },
    { value: 'DESIGN', label: 'Design', faculty: 'Arts, Design & Architecture' },
    { value: 'ARCHITECTURE', label: 'Architecture', faculty: 'Arts, Design & Architecture' },
    { value: 'INT_ARCH', label: 'Interior Architecture', faculty: 'Arts, Design & Architecture' },
    { value: 'LANDSCAPE_ARCH', label: 'Landscape Architecture', faculty: 'Arts, Design & Architecture' },
    { value: 'IND_DESIGN', label: 'Industrial Design', faculty: 'Arts, Design & Architecture' },
    { value: 'COMP_DESIGN', label: 'Computational Design', faculty: 'Arts, Design & Architecture' },
    { value: 'SOCIAL_WORK', label: 'Social Work', faculty: 'Arts, Design & Architecture' },
    { value: 'EDUCATION', label: 'Education', faculty: 'Arts, Design & Architecture' },
    { value: 'URBAN_PLAN', label: 'Urban Planning', faculty: 'Arts, Design & Architecture' },

    // Medicine & Health majors
    { value: 'MED', label: 'Medicine', faculty: 'Medicine & Health' },
    { value: 'HEALTH_SCI', label: 'Health Sciences', faculty: 'Medicine & Health' },
    { value: 'EX_SCI', label: 'Exercise Science', faculty: 'Medicine & Health' },
    { value: 'NURSING', label: 'Nursing', faculty: 'Medicine & Health' },
    { value: 'OPTOM', label: 'Optometry', faculty: 'Medicine & Health' },
    { value: 'PHARM', label: 'Pharmacy', faculty: 'Medicine & Health' },
    { value: 'PHYSIO', label: 'Physiotherapy', faculty: 'Medicine & Health' },
    { value: 'OCC_THERAPY', label: 'Occupational Therapy', faculty: 'Medicine & Health' },
    { value: 'PUBLIC_HEALTH', label: 'Public Health', faculty: 'Medicine & Health' },
    { value: 'EX_PHYSIOL', label: 'Exercise Physiology', faculty: 'Medicine & Health' },
    { value: 'BIOSTATISTICS', label: 'Biostatistics', faculty: 'Medicine & Health' },
    { value: 'HEALTH_MGMT', label: 'Health Management', faculty: 'Medicine & Health' },
    { value: 'GLOBAL_HEALTH', label: 'Global Health', faculty: 'Medicine & Health' },
    { value: 'CLIN_OPTOM', label: 'Clinical Optometry', faculty: 'Medicine & Health' },

    // Law & Justice majors
    { value: 'LAW', label: 'Law', faculty: 'Law & Justice' },
    { value: 'CRIMINOLOGY', label: 'Criminology', faculty: 'Law & Justice' },
    { value: 'CRIM_JUSTICE', label: 'Criminal Justice', faculty: 'Law & Justice' },
    { value: 'INT_STUDIES_LAW', label: 'International Studies', faculty: 'Law & Justice' },
    { value: 'POLITICS', label: 'Politics', faculty: 'Law & Justice' },

    // Built Environment majors
    { value: 'CONST_MGMT', label: 'Construction Management', faculty: 'Built Environment' },
    { value: 'PROPERTY', label: 'Property', faculty: 'Built Environment' },
    { value: 'PLANNING', label: 'Planning', faculty: 'Built Environment' },
    { value: 'URBAN_DEV', label: 'Urban Development', faculty: 'Built Environment' },
    { value: 'HERITAGE_CON', label: 'Heritage Conservation', faculty: 'Built Environment' },
    { value: 'SUSTAIN_ENV', label: 'Sustainable Built Environment', faculty: 'Built Environment' },

    // Education majors
    { value: 'PRIM_ED', label: 'Primary Education', faculty: 'Education' },
    { value: 'SEC_ED', label: 'Secondary Education', faculty: 'Education' },
    { value: 'ED_ADMIN', label: 'Educational Administration', faculty: 'Education' }
  ];

  // Add additional majors if not already present
  additionalMajors.forEach(major => {
    const majorKey = `${major.label}|${major.faculty}`;
    if (!majorsSet.has(majorKey)) {
      majorsSet.add(majorKey);
      majors.push(major);
    }
  });

  // Remove duplicates and sort
  const uniqueMajors = majors.filter((major, index, self) =>
    index === self.findIndex(m => m.label === major.label && m.faculty === major.faculty)
  );

  return uniqueMajors.sort((a, b) => {
    if (a.faculty !== b.faculty) {
      return a.faculty.localeCompare(b.faculty);
    }
    return a.label.localeCompare(b.label);
  });
}

// Generate the TypeScript file
function generateUnderscoreMajorsFile(majors: Major[]) {
  const output = `export interface Major {
  value: string;
  label: string;
  faculty: string;
}

export const UNSW_MAJORS: Major[] = [
${majors.map(major => `  { value: '${major.value}', label: '${major.label}', faculty: '${major.faculty}' },`).join('\n')}
];

// Helper function to get majors by faculty
export function getMajorsByFaculty(faculty: string): Major[] {
  return UNSW_MAJORS.filter(major => major.faculty === faculty);
}

// Helper function to search majors
export function searchMajors(searchTerm: string): Major[] {
  const term = searchTerm.toLowerCase();
  return UNSW_MAJORS.filter(major =>
    major.label.toLowerCase().includes(term) ||
    major.value.toLowerCase().includes(term) ||
    major.faculty.toLowerCase().includes(term)
  );
}

// Get all unique faculties that offer majors
export function getFaculties(): string[] {
  return Array.from(new Set(UNSW_MAJORS.map(m => m.faculty))).sort();
}

// Get unique major labels (across all faculties)
export function getUniqueMajorLabels(): string[] {
  return Array.from(new Set(UNSW_MAJORS.map(m => m.label))).sort();
}

// Find major by value
export function getMajorByValue(value: string): Major | undefined {
  return UNSW_MAJORS.find(major => major.value === value);
}`;

  return output;
}

// Main execution
const majors = createUnderscoreMajorsData();
const fileContent = generateUnderscoreMajorsFile(majors);

// Write the file
fs.writeFileSync('./unswMajors.ts', fileContent);

console.log(`✅ Generated unswMajors.ts with underscore format and ${majors.length} majors`);

// Display examples
console.log('\nMedicine & Health examples:');
const medHealthMajors = majors.filter(m => m.faculty === 'Medicine & Health');
medHealthMajors.forEach(major => {
  console.log(`  { value: '${major.value}', label: '${major.label}', faculty: '${major.faculty}' },`);
});

console.log('\nOther faculty examples:');
const otherExamples = majors.filter(m => m.faculty !== 'Medicine & Health').slice(0, 10);
otherExamples.forEach(major => {
  console.log(`  { value: '${major.value}', label: '${major.label}', faculty: '${major.faculty}' },`);
});