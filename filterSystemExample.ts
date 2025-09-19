import { UNSW_PROGRAMS_STRUCTURED, findMatchingPrograms, StructuredProgram } from './unswProgramsStructured';
import { UNSW_MAJORS, getMajorsByFaculty, searchMajors, getProgramsForMajor } from './unswMajors';

console.log('🎓 UNSW Filter System Demo\n');

// Example 1: Find students with the same major
console.log('=== EXAMPLE 1: Find Students with Same Major ===');

const userProgram: StructuredProgram = {
  value: "3707-SOFT",
  baseProgram: "Bachelor of Engineering",
  fullLabel: "Bachelor of Engineering (Honours) (Software)",
  faculty: "Engineering",
  level: "undergraduate",
  degreeType: "Bachelor",
  isHonours: true,
  specialization: "Software"
};

console.log(`User's program: ${userProgram.fullLabel}`);

// Find all programs with Software specialization
const sameSpecializationPrograms = findMatchingPrograms(userProgram, {
  matchSpecialization: true,
  matchHonours: false,        // Don't care about honours
  matchExtension: false,      // Don't care about extension
  matchFaculty: true
});

console.log(`\nFound ${sameSpecializationPrograms.length} matching programs:`);
sameSpecializationPrograms.forEach(p => console.log(`  • ${p.fullLabel}`));

// Example 2: Browse majors by faculty
console.log('\n\n=== EXAMPLE 2: Browse Majors by Faculty ===');

const engineeringMajors = getMajorsByFaculty('Engineering');
console.log(`Engineering majors (${engineeringMajors.length}):`);
engineeringMajors.slice(0, 10).forEach(major => {
  console.log(`  • ${major.label} (Available in: ${major.programTypes.join(', ')})`);
});

// Example 3: Search majors
console.log('\n\n=== EXAMPLE 3: Search Majors ===');

const computerMajors = searchMajors('computer');
console.log(`Majors related to "computer" (${computerMajors.length}):`);
computerMajors.forEach(major => {
  console.log(`  • ${major.label} - ${major.faculty}`);
});

// Example 4: Find programs for a specific major
console.log('\n\n=== EXAMPLE 4: Find Programs for a Major ===');

const softwareMajor = UNSW_MAJORS.find(m => m.label === 'Software');
if (softwareMajor) {
  console.log(`Programs offering ${softwareMajor.label}:`);
  softwareMajor.relatedPrograms.forEach(programCode => {
    const program = UNSW_PROGRAMS_STRUCTURED.find(p => p.value === programCode);
    if (program) {
      console.log(`  • ${program.fullLabel}`);
    }
  });
}

// Example 5: UI Dropdown Population
console.log('\n\n=== EXAMPLE 5: UI Dropdown Data ===');

console.log('Faculties with majors:');
const faculties = Array.from(new Set(UNSW_MAJORS.map(m => m.faculty))).sort();
faculties.forEach(faculty => console.log(`  • ${faculty}`));

console.log('\nBusiness majors for dropdown:');
const businessMajors = getMajorsByFaculty('Business School');
businessMajors.forEach(major => console.log(`  • ${major.label}`));

// Example 6: Advanced Filtering Scenario
console.log('\n\n=== EXAMPLE 6: Advanced Filtering Scenario ===');

// Scenario: Find all students studying Psychology at any level
const psychologyMajor = UNSW_MAJORS.find(m => m.label === 'Psychology');
if (psychologyMajor) {
  console.log(`\nAll programs offering Psychology:`);

  psychologyMajor.relatedPrograms.forEach(programCode => {
    const program = UNSW_PROGRAMS_STRUCTURED.find(p => p.value === programCode);
    if (program) {
      console.log(`  • ${program.fullLabel} (${program.level})`);
    }
  });
}

// Example 7: Cross-Faculty Major Discovery
console.log('\n\n=== EXAMPLE 7: Cross-Faculty Discovery ===');

const educationMajors = searchMajors('education');
console.log(`Education-related majors across faculties:`);
educationMajors.forEach(major => {
  console.log(`  • ${major.label} - ${major.faculty}`);
});

// Example 8: Statistics
console.log('\n\n=== EXAMPLE 8: System Statistics ===');

console.log(`Total programs: ${UNSW_PROGRAMS_STRUCTURED.length}`);
console.log(`Total majors: ${UNSW_MAJORS.length}`);
console.log(`Programs with specializations: ${UNSW_PROGRAMS_STRUCTURED.filter(p => p.specialization).length}`);

const facultyStats: Record<string, { programs: number; majors: number }> = {};

faculties.forEach(faculty => {
  facultyStats[faculty] = {
    programs: UNSW_PROGRAMS_STRUCTURED.filter(p => p.faculty === faculty).length,
    majors: UNSW_MAJORS.filter(m => m.faculty === faculty).length
  };
});

console.log('\nFaculty breakdown:');
Object.entries(facultyStats).forEach(([faculty, stats]) => {
  console.log(`  ${faculty}: ${stats.programs} programs, ${stats.majors} majors`);
});

console.log('\n🎯 Perfect for building a comprehensive student matching system!');