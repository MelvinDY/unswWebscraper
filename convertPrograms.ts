import * as fs from 'fs';
import { UNSW_PROGRAMS } from './unswPrograms';

interface StructuredProgram {
  value: string;
  baseProgram: string;
  fullLabel: string;
  faculty: string;
  level: 'undergraduate' | 'postgraduate';
  isHonours?: boolean;
  isExtension?: boolean;
  specialization?: string;
  degreeType: string;
}

function parseProgram(value: string, label: string, faculty: string): StructuredProgram {
  // Check for honours and extension
  const isHonours = label.includes('(Honours)');
  const isExtension = label.includes('(Extension)');

  // Extract degree type
  const degreeMatch = label.match(/^(Bachelor|Master|Doctor|Graduate Certificate|Graduate Diploma|Juris Doctor)/);
  const degreeType = degreeMatch ? degreeMatch[1] : '';

  // Create base program by removing modifiers
  let baseProgram = label
    .replace(/\s*\(Honours\)\s*/g, '')
    .replace(/\s*\(Extension\)\s*/g, '')
    .replace(/\s*\(Co-op\)\s*/g, '')
    .replace(/\s*\(International\)\s*/g, '')
    .replace(/\s*\(Executive\)\s*/g, '')
    .replace(/\s*\(Research\)\s*/g, '')
    .replace(/\s*\(Flying\)\s*/g, '')
    .replace(/\s*\(Management\)\s*/g, '')
    .replace(/\s*\(Primary\)\s*/g, '')
    .replace(/\s*\(Secondary\)\s*/g, '');

  // Extract specialization - it's the last parentheses content after removing modifiers
  let specialization: string | undefined;
  const specMatches = [...label.matchAll(/\(([^)]+)\)/g)];

  if (specMatches.length > 0) {
    // Filter out known modifiers
    const modifiers = ['Honours', 'Extension', 'Co-op', 'International', 'Executive',
                      'Research', 'Flying', 'Management', 'Primary', 'Secondary'];

    // Find specializations (not modifiers)
    for (let i = specMatches.length - 1; i >= 0; i--) {
      const content = specMatches[i][1];
      if (!modifiers.includes(content)) {
        specialization = content;
        baseProgram = baseProgram.replace(/\s*\([^)]*\)$/, '');
        break;
      }
    }
  }

  // Special handling for combined degrees (/) - treat the full name as base
  if (label.includes('/') && !label.includes('(')) {
    baseProgram = label;
  }

  // Determine level
  const level: 'undergraduate' | 'postgraduate' =
    degreeType.includes('Bachelor') ? 'undergraduate' : 'postgraduate';

  return {
    value,
    baseProgram: baseProgram.trim(),
    fullLabel: label,
    faculty,
    level,
    degreeType,
    ...(isHonours && { isHonours }),
    ...(isExtension && { isExtension }),
    ...(specialization && { specialization })
  };
}

// Convert all programs
const structuredPrograms = UNSW_PROGRAMS.map(p =>
  parseProgram(p.value, p.label, p.faculty)
);

// Generate the TypeScript file
const output = `export interface StructuredProgram {
  value: string;
  baseProgram: string;
  fullLabel: string;
  faculty: string;
  level: 'undergraduate' | 'postgraduate';
  isHonours?: boolean;
  isExtension?: boolean;
  specialization?: string;
  degreeType: string;
}

export const UNSW_PROGRAMS_STRUCTURED: StructuredProgram[] = ${JSON.stringify(structuredPrograms, null, 2)};

// Helper functions for filtering
export function findMatchingPrograms(
  targetProgram: StructuredProgram,
  options?: {
    matchSpecialization?: boolean;
    matchHonours?: boolean;
    matchExtension?: boolean;
    matchFaculty?: boolean;
    matchLevel?: boolean;
  }
): StructuredProgram[] {
  const opts = {
    matchSpecialization: true,
    matchHonours: false,
    matchExtension: false,
    matchFaculty: true,
    matchLevel: true,
    ...options
  };

  return UNSW_PROGRAMS_STRUCTURED.filter(program => {
    if (program.baseProgram !== targetProgram.baseProgram) return false;
    if (opts.matchLevel && program.level !== targetProgram.level) return false;
    if (opts.matchFaculty && program.faculty !== targetProgram.faculty) return false;
    if (opts.matchSpecialization && program.specialization !== targetProgram.specialization) return false;
    if (opts.matchHonours && program.isHonours !== targetProgram.isHonours) return false;
    if (opts.matchExtension && program.isExtension !== targetProgram.isExtension) return false;
    return true;
  });
}

// Get unique base programs
export function getUniqueBasePrograms(): string[] {
  const unique = new Set(UNSW_PROGRAMS_STRUCTURED.map(p => p.baseProgram));
  return Array.from(unique).sort();
}

// Get specializations for a base program
export function getSpecializationsForProgram(baseProgram: string): string[] {
  const specs = UNSW_PROGRAMS_STRUCTURED
    .filter(p => p.baseProgram === baseProgram && p.specialization)
    .map(p => p.specialization!);
  return Array.from(new Set(specs)).sort();
}

// Find programs by partial match (for search)
export function searchPrograms(searchTerm: string, matchSpecialization = false): StructuredProgram[] {
  const term = searchTerm.toLowerCase();
  return UNSW_PROGRAMS_STRUCTURED.filter(p => {
    const baseMatch = p.baseProgram.toLowerCase().includes(term);
    const specMatch = p.specialization?.toLowerCase().includes(term);

    if (matchSpecialization) {
      return baseMatch || specMatch;
    }
    return baseMatch;
  });
}

// Get summary stats
export function getProgramStats() {
  const stats = {
    total: UNSW_PROGRAMS_STRUCTURED.length,
    undergraduate: UNSW_PROGRAMS_STRUCTURED.filter(p => p.level === 'undergraduate').length,
    postgraduate: UNSW_PROGRAMS_STRUCTURED.filter(p => p.level === 'postgraduate').length,
    withHonours: UNSW_PROGRAMS_STRUCTURED.filter(p => p.isHonours).length,
    withExtension: UNSW_PROGRAMS_STRUCTURED.filter(p => p.isExtension).length,
    withSpecialization: UNSW_PROGRAMS_STRUCTURED.filter(p => p.specialization).length,
    byFaculty: {} as Record<string, number>
  };

  UNSW_PROGRAMS_STRUCTURED.forEach(p => {
    stats.byFaculty[p.faculty] = (stats.byFaculty[p.faculty] || 0) + 1;
  });

  return stats;
}
`;

// Write the structured file
fs.writeFileSync('./unswProgramsStructured.ts', output);

// Print summary
console.log('Conversion complete!');
console.log('\nSummary:');
console.log(`Total programs: ${structuredPrograms.length}`);
console.log(`With Honours: ${structuredPrograms.filter(p => p.isHonours).length}`);
console.log(`With Extension: ${structuredPrograms.filter(p => p.isExtension).length}`);
console.log(`With Specialization: ${structuredPrograms.filter(p => p.specialization).length}`);

// Show some examples
console.log('\nExample conversions:');
structuredPrograms.slice(0, 5).forEach(p => {
  console.log(`\n${p.fullLabel}`);
  console.log(`  Base: ${p.baseProgram}`);
  console.log(`  Specialization: ${p.specialization || 'None'}`);
  console.log(`  Honours: ${p.isHonours || false}`);
});