import { UNSW_PROGRAMS_STRUCTURED } from './unswProgramsStructured';
import * as fs from 'fs';

interface Major {
  value: string;
  label: string;
  faculty: string;
}

function generateMajorCode(label: string): string {
  // Handle special cases first
  const specialCases: { [key: string]: string } = {
    'Computer Science': 'COMP',
    'Data Science': 'DATA',
    'Environmental Science': 'ENVS',
    'Materials Science': 'MATS',
    'Medical Science': 'MEDS',
    'Vision Science': 'VISN',
    'Food Science': 'FOOD',
    'Political Science': 'POLS',
    'Exercise Physiology': 'EXER',
    'Public Health': 'PUBH',
    'Health Science': 'HLTH',
    'Global Health': 'GLBH',
    'Health Management': 'HMAN',
    'Clinical Optometry': 'COPT',
    'Criminal Justice': 'CRIM',
    'International Studies': 'INTL',
    'Actuarial Studies': 'ACTS',
    'Information Systems': 'INFS',
    'Construction Management': 'CONS',
    'Urban Development': 'URBD',
    'Heritage Conservation': 'HCON',
    'Sustainable Built Environment': 'SUST',
    'Primary Education': 'PRIM',
    'Secondary Education': 'SECD',
    'Educational Administration': 'EDAD',
    'Fine Arts': 'FINA',
    'Media Studies': 'MEDA',
    'Social Work': 'SOCW',
    'Urban Planning': 'PLAN',
    'Interior Architecture': 'INTA',
    'Landscape Architecture': 'LAND',
    'Industrial Design': 'IDES',
    'Computational Design': 'CDES',
    'Chemical Product Engineering': 'CHPE',
    'Civil with Architecture': 'CIVA',
    'Food Process Engineering': 'FOPE',
    'Industrial Chemistry': 'INCH',
    'Mechanical and Manufacturing': 'MMAN',
    'Naval Architecture': 'NAVA',
    'Photovoltaic and Solar Energy': 'PSOL',
    'Project Management': 'PROJ',
    'Renewable Energy': 'RENE',
    'Satellite Systems': 'SATS',
    'Sustainable Systems': 'SUSS',
    'Systems and Control': 'SYSC',
    'Water Resources': 'WATR'
  };

  if (specialCases[label]) {
    return specialCases[label];
  }

  // Generate from first letters of words
  const words = label.split(' ').filter(word => word.length > 0);

  if (words.length === 1) {
    // Single word - take first 4 characters
    return words[0].substring(0, 4).toUpperCase();
  } else if (words.length === 2) {
    // Two words - take first 2 characters of each
    return (words[0].substring(0, 2) + words[1].substring(0, 2)).toUpperCase();
  } else {
    // Multiple words - take first character of each, up to 4 characters
    return words.slice(0, 4).map(word => word.charAt(0)).join('').toUpperCase();
  }
}

function createMajorsWithValues() {
  const majorsSet = new Set<string>();
  const majors: Major[] = [];

  // Extract specializations from structured programs
  UNSW_PROGRAMS_STRUCTURED.forEach(program => {
    if (program.specialization) {
      const majorKey = `${program.specialization}|${program.faculty}`;
      if (!majorsSet.has(majorKey)) {
        majorsSet.add(majorKey);
        majors.push({
          value: generateMajorCode(program.specialization),
          label: program.specialization,
          faculty: program.faculty
        });
      }
    }
  });

  // Add common majors that might be implicit in base program names
  const additionalMajors: Major[] = [
    // Business majors
    { value: 'ACCT', label: 'Accounting', faculty: 'Business School' },
    { value: 'FINC', label: 'Finance', faculty: 'Business School' },
    { value: 'MARK', label: 'Marketing', faculty: 'Business School' },
    { value: 'MGMT', label: 'Management', faculty: 'Business School' },
    { value: 'ECON', label: 'Economics', faculty: 'Business School' },
    { value: 'ACTS', label: 'Actuarial Studies', faculty: 'Business School' },
    { value: 'INFS', label: 'Information Systems', faculty: 'Business School' },

    // Science majors
    { value: 'MATH', label: 'Mathematics', faculty: 'Science' },
    { value: 'PHYS', label: 'Physics', faculty: 'Science' },
    { value: 'CHEM', label: 'Chemistry', faculty: 'Science' },
    { value: 'BIOL', label: 'Biology', faculty: 'Science' },
    { value: 'PSYC', label: 'Psychology', faculty: 'Science' },
    { value: 'STAT', label: 'Statistics', faculty: 'Science' },
    { value: 'DATA', label: 'Data Science', faculty: 'Science' },
    { value: 'ENVS', label: 'Environmental Science', faculty: 'Science' },
    { value: 'BIOT', label: 'Biotechnology', faculty: 'Science' },
    { value: 'MEDS', label: 'Medical Science', faculty: 'Science' },
    { value: 'OPTO', label: 'Optometry', faculty: 'Science' },
    { value: 'VISN', label: 'Vision Science', faculty: 'Science' },
    { value: 'AVIA', label: 'Aviation', faculty: 'Science' },

    // Arts, Design & Architecture majors
    { value: 'ENGL', label: 'English', faculty: 'Arts, Design & Architecture' },
    { value: 'HIST', label: 'History', faculty: 'Arts, Design & Architecture' },
    { value: 'PHIL', label: 'Philosophy', faculty: 'Arts, Design & Architecture' },
    { value: 'SOCI', label: 'Sociology', faculty: 'Arts, Design & Architecture' },
    { value: 'POLS', label: 'Political Science', faculty: 'Arts, Design & Architecture' },
    { value: 'ANTH', label: 'Anthropology', faculty: 'Arts, Design & Architecture' },
    { value: 'LING', label: 'Linguistics', faculty: 'Arts, Design & Architecture' },
    { value: 'INTL', label: 'International Studies', faculty: 'Arts, Design & Architecture' },
    { value: 'MEDA', label: 'Media Studies', faculty: 'Arts, Design & Architecture' },
    { value: 'MUSC', label: 'Music', faculty: 'Arts, Design & Architecture' },
    { value: 'FINA', label: 'Fine Arts', faculty: 'Arts, Design & Architecture' },
    { value: 'DESN', label: 'Design', faculty: 'Arts, Design & Architecture' },
    { value: 'ARCH', label: 'Architecture', faculty: 'Arts, Design & Architecture' },
    { value: 'INTA', label: 'Interior Architecture', faculty: 'Arts, Design & Architecture' },
    { value: 'LAND', label: 'Landscape Architecture', faculty: 'Arts, Design & Architecture' },
    { value: 'IDES', label: 'Industrial Design', faculty: 'Arts, Design & Architecture' },
    { value: 'CDES', label: 'Computational Design', faculty: 'Arts, Design & Architecture' },
    { value: 'SOCW', label: 'Social Work', faculty: 'Arts, Design & Architecture' },
    { value: 'EDUC', label: 'Education', faculty: 'Arts, Design & Architecture' },
    { value: 'PLAN', label: 'Urban Planning', faculty: 'Arts, Design & Architecture' },

    // Medicine & Health majors
    { value: 'MED', label: 'Medicine', faculty: 'Medicine & Health' },
    { value: 'PUBH', label: 'Public Health', faculty: 'Medicine & Health' },
    { value: 'PHAR', label: 'Pharmacy', faculty: 'Medicine & Health' },
    { value: 'EXER', label: 'Exercise Physiology', faculty: 'Medicine & Health' },
    { value: 'HLTH', label: 'Health Science', faculty: 'Medicine & Health' },
    { value: 'BIOS', label: 'Biostatistics', faculty: 'Medicine & Health' },
    { value: 'HMAN', label: 'Health Management', faculty: 'Medicine & Health' },
    { value: 'GLBH', label: 'Global Health', faculty: 'Medicine & Health' },
    { value: 'COPT', label: 'Clinical Optometry', faculty: 'Medicine & Health' },

    // Law & Justice majors
    { value: 'LAW', label: 'Law', faculty: 'Law & Justice' },
    { value: 'CRIM', label: 'Criminology', faculty: 'Law & Justice' },
    { value: 'CRIMJ', label: 'Criminal Justice', faculty: 'Law & Justice' },
    { value: 'INTLS', label: 'International Studies', faculty: 'Law & Justice' },
    { value: 'POLI', label: 'Politics', faculty: 'Law & Justice' },

    // Built Environment majors
    { value: 'CONS', label: 'Construction Management', faculty: 'Built Environment' },
    { value: 'PROP', label: 'Property', faculty: 'Built Environment' },
    { value: 'PLANB', label: 'Planning', faculty: 'Built Environment' },
    { value: 'URBD', label: 'Urban Development', faculty: 'Built Environment' },
    { value: 'HCON', label: 'Heritage Conservation', faculty: 'Built Environment' },
    { value: 'SUST', label: 'Sustainable Built Environment', faculty: 'Built Environment' },

    // Education majors
    { value: 'PRIM', label: 'Primary Education', faculty: 'Education' },
    { value: 'SECD', label: 'Secondary Education', faculty: 'Education' },
    { value: 'EDAD', label: 'Educational Administration', faculty: 'Education' }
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
function generateMajorsFileWithValues(majors: Major[]) {
  const output = `export interface Major {
  value: string;
  label: string;
  faculty: string;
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
const majors = createMajorsWithValues();
const fileContent = generateMajorsFileWithValues(majors);

// Write the file
fs.writeFileSync('./unswMajors.ts', fileContent);

console.log(`✅ Generated unswMajors.ts with values and ${majors.length} majors`);

// Display summary with examples
console.log('\nExample majors with values:');
majors.slice(0, 15).forEach(major => {
  console.log(`  { value: '${major.value}', label: '${major.label}', faculty: '${major.faculty}' },`);
});

console.log('\nSample by faculty:');
const faculties = Array.from(new Set(majors.map(m => m.faculty)));
faculties.forEach(faculty => {
  const facultyMajors = majors.filter(m => m.faculty === faculty);
  console.log(`\n${faculty} (${facultyMajors.length}):`);
  facultyMajors.slice(0, 3).forEach(major => {
    console.log(`  ${major.value} - ${major.label}`);
  });
});