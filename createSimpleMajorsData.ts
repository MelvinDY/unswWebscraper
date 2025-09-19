import { UNSW_PROGRAMS_STRUCTURED } from './unswProgramsStructured';
import * as fs from 'fs';

interface Major {
  label: string;
  faculty: string;
}

function createSimpleMajorsData() {
  const majorsSet = new Set<string>();
  const majors: Major[] = [];

  // Extract specializations from structured programs
  UNSW_PROGRAMS_STRUCTURED.forEach(program => {
    if (program.specialization) {
      const majorKey = `${program.specialization}|${program.faculty}`;
      if (!majorsSet.has(majorKey)) {
        majorsSet.add(majorKey);
        majors.push({
          label: program.specialization,
          faculty: program.faculty
        });
      }
    }
  });

  // Add common majors that might be implicit in base program names
  const additionalMajors: Major[] = [
    // Business majors
    { label: 'Accounting', faculty: 'Business School' },
    { label: 'Finance', faculty: 'Business School' },
    { label: 'Marketing', faculty: 'Business School' },
    { label: 'Management', faculty: 'Business School' },
    { label: 'Economics', faculty: 'Business School' },
    { label: 'Actuarial Studies', faculty: 'Business School' },
    { label: 'Information Systems', faculty: 'Business School' },

    // Science majors
    { label: 'Mathematics', faculty: 'Science' },
    { label: 'Physics', faculty: 'Science' },
    { label: 'Chemistry', faculty: 'Science' },
    { label: 'Biology', faculty: 'Science' },
    { label: 'Psychology', faculty: 'Science' },
    { label: 'Statistics', faculty: 'Science' },
    { label: 'Data Science', faculty: 'Science' },
    { label: 'Environmental Science', faculty: 'Science' },
    { label: 'Biotechnology', faculty: 'Science' },
    { label: 'Medical Science', faculty: 'Science' },
    { label: 'Optometry', faculty: 'Science' },
    { label: 'Vision Science', faculty: 'Science' },
    { label: 'Aviation', faculty: 'Science' },

    // Arts, Design & Architecture majors
    { label: 'English', faculty: 'Arts, Design & Architecture' },
    { label: 'History', faculty: 'Arts, Design & Architecture' },
    { label: 'Philosophy', faculty: 'Arts, Design & Architecture' },
    { label: 'Sociology', faculty: 'Arts, Design & Architecture' },
    { label: 'Political Science', faculty: 'Arts, Design & Architecture' },
    { label: 'Anthropology', faculty: 'Arts, Design & Architecture' },
    { label: 'Linguistics', faculty: 'Arts, Design & Architecture' },
    { label: 'International Studies', faculty: 'Arts, Design & Architecture' },
    { label: 'Media Studies', faculty: 'Arts, Design & Architecture' },
    { label: 'Music', faculty: 'Arts, Design & Architecture' },
    { label: 'Fine Arts', faculty: 'Arts, Design & Architecture' },
    { label: 'Design', faculty: 'Arts, Design & Architecture' },
    { label: 'Architecture', faculty: 'Arts, Design & Architecture' },
    { label: 'Interior Architecture', faculty: 'Arts, Design & Architecture' },
    { label: 'Landscape Architecture', faculty: 'Arts, Design & Architecture' },
    { label: 'Industrial Design', faculty: 'Arts, Design & Architecture' },
    { label: 'Computational Design', faculty: 'Arts, Design & Architecture' },
    { label: 'Social Work', faculty: 'Arts, Design & Architecture' },
    { label: 'Education', faculty: 'Arts, Design & Architecture' },
    { label: 'Urban Planning', faculty: 'Arts, Design & Architecture' },

    // Medicine & Health majors
    { label: 'Medicine', faculty: 'Medicine & Health' },
    { label: 'Public Health', faculty: 'Medicine & Health' },
    { label: 'Pharmacy', faculty: 'Medicine & Health' },
    { label: 'Exercise Physiology', faculty: 'Medicine & Health' },
    { label: 'Health Science', faculty: 'Medicine & Health' },
    { label: 'Biostatistics', faculty: 'Medicine & Health' },
    { label: 'Health Management', faculty: 'Medicine & Health' },
    { label: 'Global Health', faculty: 'Medicine & Health' },
    { label: 'Clinical Optometry', faculty: 'Medicine & Health' },

    // Law & Justice majors
    { label: 'Law', faculty: 'Law & Justice' },
    { label: 'Criminology', faculty: 'Law & Justice' },
    { label: 'Criminal Justice', faculty: 'Law & Justice' },
    { label: 'International Studies', faculty: 'Law & Justice' },
    { label: 'Politics', faculty: 'Law & Justice' },

    // Built Environment majors
    { label: 'Construction Management', faculty: 'Built Environment' },
    { label: 'Property', faculty: 'Built Environment' },
    { label: 'Planning', faculty: 'Built Environment' },
    { label: 'Urban Development', faculty: 'Built Environment' },
    { label: 'Heritage Conservation', faculty: 'Built Environment' },
    { label: 'Sustainable Built Environment', faculty: 'Built Environment' },

    // Education majors
    { label: 'Primary Education', faculty: 'Education' },
    { label: 'Secondary Education', faculty: 'Education' },
    { label: 'Educational Administration', faculty: 'Education' }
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
function generateSimpleMajorsFile(majors: Major[]) {
  const output = `export interface Major {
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
}`;

  return output;
}

// Main execution
const majors = createSimpleMajorsData();
const fileContent = generateSimpleMajorsFile(majors);

// Write the file
fs.writeFileSync('./unswMajors.ts', fileContent);

console.log(`✅ Generated simple unswMajors.ts with ${majors.length} majors`);

// Display summary
const stats = {
  total: majors.length,
  byFaculty: {} as Record<string, number>
};

majors.forEach(major => {
  stats.byFaculty[major.faculty] = (stats.byFaculty[major.faculty] || 0) + 1;
});

console.log('\nMajors by faculty:');
Object.entries(stats.byFaculty).sort().forEach(([faculty, count]) => {
  console.log(`  ${faculty}: ${count}`);
});

console.log('\nExample majors:');
majors.slice(0, 10).forEach(major => {
  console.log(`  { label: '${major.label}', faculty: '${major.faculty}' },`);
});