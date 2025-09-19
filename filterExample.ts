import { UNSW_PROGRAMS_STRUCTURED, findMatchingPrograms, StructuredProgram } from './unswProgramsStructured';

// Example: User has "Bachelor of Engineering (Honours) (Software)"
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

console.log("User's Program:", userProgram.fullLabel);
console.log("\n=== FILTERING EXAMPLES ===\n");

// Example 1: Find exact matches (including honours and specialization)
console.log("1. EXACT MATCH (same specialization + honours):");
const exactMatches = findMatchingPrograms(userProgram, {
  matchSpecialization: true,
  matchHonours: true,
  matchExtension: false,
  matchFaculty: true
});
exactMatches.forEach(p => console.log(`  ${p.fullLabel}`));

console.log("\n2. SAME PROGRAM + SPECIALIZATION (ignore honours):");
const sameSpecialization = findMatchingPrograms(userProgram, {
  matchSpecialization: true,  // Must have Software specialization
  matchHonours: false,        // Don't care about honours
  matchExtension: false,      // Don't care about extension
  matchFaculty: true
});
sameSpecialization.forEach(p => console.log(`  ${p.fullLabel}`));

console.log("\n3. SAME BASE PROGRAM (any engineering specialization):");
const sameBaseProgram = findMatchingPrograms(userProgram, {
  matchSpecialization: false, // Don't care about specialization
  matchHonours: false,
  matchExtension: false,
  matchFaculty: true
});
console.log(`Found ${sameBaseProgram.length} engineering students`);
sameBaseProgram.slice(0, 5).forEach(p => console.log(`  ${p.fullLabel}`));

console.log("\n4. UI DROPDOWNS EXAMPLE:");
console.log("Base Programs available:");
const uniquePrograms = Array.from(new Set(UNSW_PROGRAMS_STRUCTURED.map(p => p.baseProgram)));
uniquePrograms.slice(0, 5).forEach(program => console.log(`  ${program}`));

console.log("\nSpecializations for Engineering:");
const engineeringSpecs = UNSW_PROGRAMS_STRUCTURED
  .filter(p => p.baseProgram === "Bachelor of Engineering" && p.specialization)
  .map(p => p.specialization!);
Array.from(new Set(engineeringSpecs)).slice(0, 8).forEach(spec => console.log(`  ${spec}`));

console.log("\n=== REAL WORLD USAGE ===");
console.log("For your filter system, store user programs like this:");

const userSelection = {
  baseProgram: "Bachelor of Engineering",
  specialization: "Software",
  // Don't store honours/extension flags for matching
};

console.log("Then find compatible users with:");
console.log(`findMatchingPrograms(targetProgram, {
  matchSpecialization: true,  // Same major
  matchHonours: false,        // Ignore honours
  matchExtension: false       // Ignore extension
})`);

// Demonstrate the problem with the old format
console.log("\n=== OLD FORMAT PROBLEMS ===");
const oldFormatLabels = [
  "Bachelor of Engineering (Honours) (Software)",
  "Bachelor of Engineering (Software)", // No honours
  "Master of Commerce",
  "Master of Commerce (Extension)",
];

console.log("Old format would require complex string matching:");
oldFormatLabels.forEach(label => {
  const wouldMatch = label.includes("Engineering") && label.includes("Software");
  console.log(`  "${label}" → ${wouldMatch ? "MATCH" : "NO MATCH"}`);
});

console.log("\nNew structured format enables precise filtering! ✅");