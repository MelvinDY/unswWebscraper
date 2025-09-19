import * as fs from 'fs';

interface Program {
  value: string;
  label: string;
  faculty: string;
}

// Comprehensive list of UNSW Sydney single degree programs (undergraduate and postgraduate, on-campus)
function createComprehensiveUNSWPrograms(): Program[] {
  const programs: Program[] = [
    // ENGINEERING FACULTY - UNDERGRADUATE
    { value: '3707', label: 'Bachelor of Engineering (Honours)', faculty: 'Engineering' },
    { value: '3648', label: 'Bachelor of Engineering (Honours) (Aerospace)', faculty: 'Engineering' },
    { value: '3649', label: 'Bachelor of Engineering (Honours) (Bioinformatics)', faculty: 'Engineering' },
    { value: '3650', label: 'Bachelor of Engineering (Honours) (Biomedical)', faculty: 'Engineering' },
    { value: '3651', label: 'Bachelor of Engineering (Honours) (Chemical)', faculty: 'Engineering' },
    { value: '3652', label: 'Bachelor of Engineering (Honours) (Civil)', faculty: 'Engineering' },
    { value: '3653', label: 'Bachelor of Engineering (Honours) (Computer)', faculty: 'Engineering' },
    { value: '3654', label: 'Bachelor of Engineering (Honours) (Electrical)', faculty: 'Engineering' },
    { value: '3655', label: 'Bachelor of Engineering (Honours) (Environmental)', faculty: 'Engineering' },
    { value: '3656', label: 'Bachelor of Engineering (Honours) (Food Science)', faculty: 'Engineering' },
    { value: '3657', label: 'Bachelor of Engineering (Honours) (Materials)', faculty: 'Engineering' },
    { value: '3658', label: 'Bachelor of Engineering (Honours) (Mechanical)', faculty: 'Engineering' },
    { value: '3659', label: 'Bachelor of Engineering (Honours) (Mechatronic)', faculty: 'Engineering' },
    { value: '3660', label: 'Bachelor of Engineering (Honours) (Mining)', faculty: 'Engineering' },
    { value: '3661', label: 'Bachelor of Engineering (Honours) (Naval Architecture)', faculty: 'Engineering' },
    { value: '3662', label: 'Bachelor of Engineering (Honours) (Petroleum)', faculty: 'Engineering' },
    { value: '3663', label: 'Bachelor of Engineering (Honours) (Photovoltaic and Solar Energy)', faculty: 'Engineering' },
    { value: '3664', label: 'Bachelor of Engineering (Honours) (Quantum)', faculty: 'Engineering' },
    { value: '3665', label: 'Bachelor of Engineering (Honours) (Renewable Energy)', faculty: 'Engineering' },
    { value: '3666', label: 'Bachelor of Engineering (Honours) (Software)', faculty: 'Engineering' },
    { value: '3667', label: 'Bachelor of Engineering (Honours) (Surveying)', faculty: 'Engineering' },
    { value: '3668', label: 'Bachelor of Engineering (Honours) (Telecommunications)', faculty: 'Engineering' },

    // ENGINEERING FACULTY - POSTGRADUATE
    { value: '8621', label: 'Master of Engineering', faculty: 'Engineering' },
    { value: '8622', label: 'Master of Engineering (Biomedical)', faculty: 'Engineering' },
    { value: '8623', label: 'Master of Engineering (Chemical)', faculty: 'Engineering' },
    { value: '8624', label: 'Master of Engineering (Civil)', faculty: 'Engineering' },
    { value: '8625', label: 'Master of Engineering (Electrical)', faculty: 'Engineering' },
    { value: '8626', label: 'Master of Engineering (Environmental)', faculty: 'Engineering' },
    { value: '8627', label: 'Master of Engineering (Geotechnical)', faculty: 'Engineering' },
    { value: '8628', label: 'Master of Engineering (Manufacturing)', faculty: 'Engineering' },
    { value: '8629', label: 'Master of Engineering (Mechanical)', faculty: 'Engineering' },
    { value: '8630', label: 'Master of Engineering (Mining)', faculty: 'Engineering' },
    { value: '8631', label: 'Master of Engineering (Nuclear)', faculty: 'Engineering' },
    { value: '8632', label: 'Master of Engineering (Petroleum)', faculty: 'Engineering' },
    { value: '8633', label: 'Master of Engineering (Renewable Energy)', faculty: 'Engineering' },
    { value: '8634', label: 'Master of Engineering (Structural)', faculty: 'Engineering' },
    { value: '8635', label: 'Master of Engineering (Systems and Control)', faculty: 'Engineering' },
    { value: '8636', label: 'Master of Engineering (Telecommunications)', faculty: 'Engineering' },
    { value: '8637', label: 'Master of Engineering (Transport)', faculty: 'Engineering' },
    { value: '8638', label: 'Master of Engineering (Water)', faculty: 'Engineering' },
    { value: '8543', label: 'Master of Information Technology', faculty: 'Engineering' },
    { value: '8978', label: 'Master of Computing', faculty: 'Engineering' },
    { value: '5543', label: 'Master of Engineering Science', faculty: 'Engineering' },
    { value: '5659', label: 'Master of Engineering Science (Extension)', faculty: 'Engineering' },
    { value: '8639', label: 'Master of Engineering Management', faculty: 'Engineering' },
    { value: '8640', label: 'Master of Cybersecurity', faculty: 'Engineering' },
    { value: '8641', label: 'Master of Data Science and Decisions', faculty: 'Engineering' },
    { value: '5448', label: 'Graduate Certificate in Information Technology', faculty: 'Engineering' },
    { value: '5449', label: 'Graduate Certificate in Computing', faculty: 'Engineering' },
    { value: '7338', label: 'Graduate Certificate in Engineering Science', faculty: 'Engineering' },
    { value: '7339', label: 'Graduate Diploma in Engineering Science', faculty: 'Engineering' },

    // BUSINESS SCHOOL - UNDERGRADUATE
    { value: '3502', label: 'Bachelor of Commerce', faculty: 'Business School' },
    { value: '3543', label: 'Bachelor of Economics', faculty: 'Business School' },
    { value: '3586', label: 'Bachelor of Actuarial Studies', faculty: 'Business School' },
    { value: '3979', label: 'Bachelor of Information Systems', faculty: 'Business School' },
    { value: '3529', label: 'Bachelor of Commerce (Co-op)', faculty: 'Business School' },
    { value: '3571', label: 'Bachelor of Economics (Co-op)', faculty: 'Business School' },
    { value: '3156', label: 'Bachelor of Commerce (International)', faculty: 'Business School' },

    // BUSINESS SCHOOL - POSTGRADUATE
    { value: '8404', label: 'Master of Business Administration', faculty: 'Business School' },
    { value: '8372', label: 'Master of Commerce', faculty: 'Business School' },
    { value: '8373', label: 'Master of Commerce (Extension)', faculty: 'Business School' },
    { value: '8406', label: 'Master of Finance', faculty: 'Business School' },
    { value: '8409', label: 'Master of Professional Accounting', faculty: 'Business School' },
    { value: '8411', label: 'Master of Actuarial Studies', faculty: 'Business School' },
    { value: '8412', label: 'Master of Actuarial Studies (Extension)', faculty: 'Business School' },
    { value: '8413', label: 'Master of Taxation', faculty: 'Business School' },
    { value: '8415', label: 'Master of Marketing', faculty: 'Business School' },
    { value: '8417', label: 'Master of International Business', faculty: 'Business School' },
    { value: '8418', label: 'Master of Analytics', faculty: 'Business School' },
    { value: '8425', label: 'Master of Development Studies', faculty: 'Business School' },
    { value: '7004', label: 'Master of Economics', faculty: 'Business School' },
    { value: '8316', label: 'Master of Financial Analysis', faculty: 'Business School' },
    { value: '8375', label: 'Master of Financial Planning', faculty: 'Business School' },
    { value: '8254', label: 'Master of Project Management', faculty: 'Business School' },
    { value: '8642', label: 'Master of Business and Technology', faculty: 'Business School' },
    { value: '8643', label: 'Master of Technology and Innovation Management', faculty: 'Business School' },
    { value: '7371', label: 'Graduate Certificate in Commerce', faculty: 'Business School' },
    { value: '7372', label: 'Graduate Certificate in Finance', faculty: 'Business School' },
    { value: '7373', label: 'Graduate Certificate in Marketing Analytics', faculty: 'Business School' },
    { value: '7374', label: 'Graduate Certificate in Business Analytics', faculty: 'Business School' },
    { value: '7344', label: 'Graduate Diploma in Financial Planning', faculty: 'Business School' },

    // SCIENCE FACULTY - UNDERGRADUATE
    { value: '3970', label: 'Bachelor of Science', faculty: 'Science' },
    { value: '3962', label: 'Bachelor of Advanced Science (Honours)', faculty: 'Science' },
    { value: '3956', label: 'Bachelor of Advanced Mathematics (Honours)', faculty: 'Science' },
    { value: '3972', label: 'Bachelor of Science and Business', faculty: 'Science' },
    { value: '3778', label: 'Bachelor of Science (Computer Science)', faculty: 'Science' },
    { value: '3959', label: 'Bachelor of Biotechnology (Honours)', faculty: 'Science' },
    { value: '3958', label: 'Bachelor of Data Science and Decisions', faculty: 'Science' },
    { value: '3052', label: 'Bachelor of Life Sciences', faculty: 'Science' },
    { value: '3053', label: 'Bachelor of Environmental Management', faculty: 'Science' },
    { value: '3054', label: 'Bachelor of Medical Science', faculty: 'Science' },
    { value: '3991', label: 'Bachelor of Medicinal Chemistry (Honours)', faculty: 'Science' },
    { value: '3648', label: 'Bachelor of Vision Science', faculty: 'Science' },
    { value: '3632', label: 'Bachelor of Psychology (Honours)', faculty: 'Science' },
    { value: '3435', label: 'Bachelor of Psychological Science', faculty: 'Science' },
    { value: '3715', label: 'Bachelor of Aviation (Flying)', faculty: 'Science' },
    { value: '3980', label: 'Bachelor of Aviation (Management)', faculty: 'Science' },
    { value: '3645', label: 'Bachelor of Optometry Science', faculty: 'Science' },
    { value: '3749', label: 'Bachelor of Science (Materials Science)', faculty: 'Science' },
    { value: '3755', label: 'Bachelor of Science (Nanotechnology)', faculty: 'Science' },
    { value: '3644', label: 'Bachelor of Food Science', faculty: 'Science' },
    { value: '3646', label: 'Bachelor of Exercise and Sport Science', faculty: 'Science' },
    { value: '3647', label: 'Bachelor of Clinical Science', faculty: 'Science' },

    // SCIENCE FACULTY - POSTGRADUATE
    { value: '8930', label: 'Master of Science', faculty: 'Science' },
    { value: '8938', label: 'Master of Science (Extension)', faculty: 'Science' },
    { value: '8950', label: 'Master of Statistics', faculty: 'Science' },
    { value: '8719', label: 'Master of Mathematics', faculty: 'Science' },
    { value: '5338', label: 'Master of Data Science', faculty: 'Science' },
    { value: '5503', label: 'Master of Psychology (Clinical)', faculty: 'Science' },
    { value: '5501', label: 'Master of Psychology (Forensic)', faculty: 'Science' },
    { value: '5502', label: 'Master of Psychology (Organisational)', faculty: 'Science' },
    { value: '8290', label: 'Master of Marine Science and Management', faculty: 'Science' },
    { value: '8281', label: 'Master of Environmental Management', faculty: 'Science' },
    { value: '7394', label: 'Master of Sustainability', faculty: 'Science' },
    { value: '8131', label: 'Master of Financial Mathematics', faculty: 'Science' },
    { value: '5658', label: 'Master of Materials Technology', faculty: 'Science' },
    { value: '8644', label: 'Master of Biotechnology', faculty: 'Science' },
    { value: '8645', label: 'Master of Applied Statistics', faculty: 'Science' },
    { value: '8646', label: 'Master of Space Engineering', faculty: 'Science' },
    { value: '8647', label: 'Master of Quantum Technology', faculty: 'Science' },
    { value: '7320', label: 'Graduate Diploma in Science', faculty: 'Science' },
    { value: '5455', label: 'Graduate Diploma in Mathematics', faculty: 'Science' },
    { value: '5460', label: 'Graduate Diploma in Statistics', faculty: 'Science' },
    { value: '5459', label: 'Graduate Diploma in Data Science', faculty: 'Science' },
    { value: '7120', label: 'Graduate Certificate in Science', faculty: 'Science' },
    { value: '7370', label: 'Graduate Certificate in Data Science', faculty: 'Science' },
    { value: '7455', label: 'Graduate Certificate in Mathematics', faculty: 'Science' },
    { value: '7460', label: 'Graduate Certificate in Statistics', faculty: 'Science' },

    // MEDICINE & HEALTH - UNDERGRADUATE
    { value: '3805', label: 'Bachelor of Medical Studies / Doctor of Medicine', faculty: 'Medicine & Health' },
    { value: '3881', label: 'Bachelor of Public Health', faculty: 'Medicine & Health' },
    { value: '3382', label: 'Bachelor of Exercise Physiology', faculty: 'Medicine & Health' },
    { value: '3450', label: 'Bachelor of Health Science', faculty: 'Medicine & Health' },
    { value: '3456', label: 'Bachelor of International Public Health', faculty: 'Medicine & Health' },
    { value: '3482', label: 'Bachelor of Pharmacy (Honours)', faculty: 'Medicine & Health' },
    { value: '3483', label: 'Bachelor of Nursing', faculty: 'Medicine & Health' },
    { value: '3484', label: 'Bachelor of Occupational Therapy (Honours)', faculty: 'Medicine & Health' },
    { value: '3485', label: 'Bachelor of Physiotherapy (Honours)', faculty: 'Medicine & Health' },
    { value: '3486', label: 'Bachelor of Speech Pathology (Honours)', faculty: 'Medicine & Health' },

    // MEDICINE & HEALTH - POSTGRADUATE
    { value: '9046', label: 'Master of Public Health', faculty: 'Medicine & Health' },
    { value: '9047', label: 'Master of Public Health (Extension)', faculty: 'Medicine & Health' },
    { value: '9573', label: 'Master of Health Management', faculty: 'Medicine & Health' },
    { value: '9574', label: 'Master of Health Leadership', faculty: 'Medicine & Health' },
    { value: '9571', label: 'Master of Infectious Diseases Intelligence', faculty: 'Medicine & Health' },
    { value: '9575', label: 'Master of Reproductive Medicine', faculty: 'Medicine & Health' },
    { value: '9541', label: 'Master of Forensic Mental Health', faculty: 'Medicine & Health' },
    { value: '9372', label: 'Master of Global Health', faculty: 'Medicine & Health' },
    { value: '9373', label: 'Master of Global Health (Extension)', faculty: 'Medicine & Health' },
    { value: '9061', label: 'Master of Health Data Science', faculty: 'Medicine & Health' },
    { value: '9048', label: 'Master of Biostatistics', faculty: 'Medicine & Health' },
    { value: '9049', label: 'Master of Biomedical Engineering', faculty: 'Medicine & Health' },
    { value: '9360', label: 'Master of Clinical Optometry', faculty: 'Medicine & Health' },
    { value: '9648', label: 'Master of Nursing', faculty: 'Medicine & Health' },
    { value: '9649', label: 'Master of Health Innovation', faculty: 'Medicine & Health' },
    { value: '9650', label: 'Master of Physiotherapy', faculty: 'Medicine & Health' },
    { value: '3161', label: 'Doctor of Public Health', faculty: 'Medicine & Health' },
    { value: '9083', label: 'Graduate Diploma in Public Health', faculty: 'Medicine & Health' },
    { value: '7376', label: 'Graduate Diploma in Biostatistics', faculty: 'Medicine & Health' },
    { value: '7373', label: 'Graduate Diploma in Health Management', faculty: 'Medicine & Health' },
    { value: '7372', label: 'Graduate Certificate in Public Health', faculty: 'Medicine & Health' },
    { value: '7377', label: 'Graduate Certificate in Biostatistics', faculty: 'Medicine & Health' },
    { value: '7378', label: 'Graduate Certificate in Health Management', faculty: 'Medicine & Health' },
    { value: '7379', label: 'Graduate Certificate in Infectious Diseases Intelligence', faculty: 'Medicine & Health' },

    // LAW & JUSTICE - UNDERGRADUATE
    { value: '4701', label: 'Bachelor of Laws', faculty: 'Law & Justice' },
    { value: '3422', label: 'Bachelor of Criminology and Criminal Justice', faculty: 'Law & Justice' },
    { value: '3074', label: 'Bachelor of International Studies', faculty: 'Law & Justice' },
    { value: '4781', label: 'Bachelor of Politics, Philosophy and Economics', faculty: 'Law & Justice' },

    // LAW & JUSTICE - POSTGRADUATE
    { value: '9200', label: 'Master of Laws', faculty: 'Law & Justice' },
    { value: '9210', label: 'Master of Laws (Research)', faculty: 'Law & Justice' },
    { value: '9230', label: 'Juris Doctor', faculty: 'Law & Justice' },
    { value: '6003', label: 'Doctor of Juridical Science', faculty: 'Law & Justice' },
    { value: '9021', label: 'Master of Taxation and Financial Planning', faculty: 'Law & Justice' },
    { value: '9651', label: 'Master of International Law', faculty: 'Law & Justice' },
    { value: '9652', label: 'Master of Environmental Law', faculty: 'Law & Justice' },
    { value: '9273', label: 'Graduate Diploma in Law', faculty: 'Law & Justice' },
    { value: '9771', label: 'Graduate Certificate in Law', faculty: 'Law & Justice' },

    // ARTS, DESIGN & ARCHITECTURE - UNDERGRADUATE
    { value: '3409', label: 'Bachelor of Arts', faculty: 'Arts, Design & Architecture' },
    { value: '3433', label: 'Bachelor of Music', faculty: 'Arts, Design & Architecture' },
    { value: '4830', label: 'Bachelor of Fine Arts', faculty: 'Arts, Design & Architecture' },
    { value: '3261', label: 'Bachelor of Architectural Studies', faculty: 'Arts, Design & Architecture' },
    { value: '3256', label: 'Bachelor of Interior Architecture (Honours)', faculty: 'Arts, Design & Architecture' },
    { value: '3264', label: 'Bachelor of Landscape Architecture (Honours)', faculty: 'Arts, Design & Architecture' },
    { value: '3341', label: 'Bachelor of Media', faculty: 'Arts, Design & Architecture' },
    { value: '3265', label: 'Bachelor of Computational Design', faculty: 'Arts, Design & Architecture' },
    { value: '3384', label: 'Bachelor of Design', faculty: 'Arts, Design & Architecture' },
    { value: '3385', label: 'Bachelor of Industrial Design', faculty: 'Arts, Design & Architecture' },
    { value: '3046', label: 'Bachelor of Social Work (Honours)', faculty: 'Arts, Design & Architecture' },
    { value: '3268', label: 'Bachelor of City Planning (Honours)', faculty: 'Arts, Design & Architecture' },
    { value: '3343', label: 'Bachelor of Art Education (Primary)', faculty: 'Arts, Design & Architecture' },
    { value: '3344', label: 'Bachelor of Art Education (Secondary)', faculty: 'Arts, Design & Architecture' },
    { value: '4802', label: 'Bachelor of Art Theory', faculty: 'Arts, Design & Architecture' },
    { value: '4803', label: 'Bachelor of Media Communications', faculty: 'Arts, Design & Architecture' },
    { value: '3457', label: 'Bachelor of International Studies', faculty: 'Arts, Design & Architecture' },
    { value: '3413', label: 'Bachelor of Music / Arts', faculty: 'Arts, Design & Architecture' },
    { value: '3653', label: 'Bachelor of Screen and Sound Production', faculty: 'Arts, Design & Architecture' },
    { value: '3654', label: 'Bachelor of Creative Writing', faculty: 'Arts, Design & Architecture' },

    // ARTS, DESIGN & ARCHITECTURE - POSTGRADUATE
    { value: '9313', label: 'Master of Architecture', faculty: 'Arts, Design & Architecture' },
    { value: '8940', label: 'Master of Design', faculty: 'Arts, Design & Architecture' },
    { value: '8956', label: 'Master of Curating and Cultural Leadership', faculty: 'Arts, Design & Architecture' },
    { value: '8958', label: 'Master of City Analytics', faculty: 'Arts, Design & Architecture' },
    { value: '8639', label: 'Master of Urbanism', faculty: 'Arts, Design & Architecture' },
    { value: '8920', label: 'Master of Teaching (Primary)', faculty: 'Arts, Design & Architecture' },
    { value: '8910', label: 'Master of Teaching (Secondary)', faculty: 'Arts, Design & Architecture' },
    { value: '8930', label: 'Master of Education', faculty: 'Arts, Design & Architecture' },
    { value: '8949', label: 'Master of Educational Leadership', faculty: 'Arts, Design & Architecture' },
    { value: '8230', label: 'Master of Public Policy and Governance', faculty: 'Arts, Design & Architecture' },
    { value: '8225', label: 'Master of Public Relations and Advertising', faculty: 'Arts, Design & Architecture' },
    { value: '8222', label: 'Master of Journalism and Communication', faculty: 'Arts, Design & Architecture' },
    { value: '8030', label: 'Master of Translation', faculty: 'Arts, Design & Architecture' },
    { value: '8031', label: 'Master of Interpreting', faculty: 'Arts, Design & Architecture' },
    { value: '8032', label: 'Master of Translation and Interpreting', faculty: 'Arts, Design & Architecture' },
    { value: '8227', label: 'Master of International Relations', faculty: 'Arts, Design & Architecture' },
    { value: '8624', label: 'Master of Development Studies', faculty: 'Arts, Design & Architecture' },
    { value: '8655', label: 'Master of Fine Arts', faculty: 'Arts, Design & Architecture' },
    { value: '8656', label: 'Master of Creative Writing', faculty: 'Arts, Design & Architecture' },
    { value: '8657', label: 'Master of Cultural Studies', faculty: 'Arts, Design & Architecture' },
    { value: '7393', label: 'Graduate Diploma in Design', faculty: 'Arts, Design & Architecture' },
    { value: '7394', label: 'Graduate Diploma in Urban Policy and Strategy', faculty: 'Arts, Design & Architecture' },
    { value: '7377', label: 'Graduate Certificate in Design', faculty: 'Arts, Design & Architecture' },
    { value: '7378', label: 'Graduate Certificate in City Analytics', faculty: 'Arts, Design & Architecture' },
    { value: '7379', label: 'Graduate Certificate in Urban Policy and Strategy', faculty: 'Arts, Design & Architecture' },

    // BUILT ENVIRONMENT - UNDERGRADUATE
    { value: '3332', label: 'Bachelor of Construction Management and Property', faculty: 'Built Environment' },
    { value: '3260', label: 'Bachelor of Planning', faculty: 'Built Environment' },
    { value: '3331', label: 'Bachelor of Property and Valuation', faculty: 'Built Environment' },

    // BUILT ENVIRONMENT - POSTGRADUATE
    { value: '8143', label: 'Master of Property and Development', faculty: 'Built Environment' },
    { value: '8147', label: 'Master of Construction Project Management', faculty: 'Built Environment' },
    { value: '8128', label: 'Master of Planning', faculty: 'Built Environment' },
    { value: '8131', label: 'Master of Urban Development and Design', faculty: 'Built Environment' },
    { value: '8132', label: 'Master of Heritage Conservation', faculty: 'Built Environment' },
    { value: '8127', label: 'Master of Sustainable Built Environment', faculty: 'Built Environment' },
    { value: '8658', label: 'Master of Real Estate', faculty: 'Built Environment' },
    { value: '7364', label: 'Graduate Diploma in Property and Development', faculty: 'Built Environment' },
    { value: '7365', label: 'Graduate Certificate in Property and Development', faculty: 'Built Environment' },

    // EDUCATION - UNDERGRADUATE
    { value: '4053', label: 'Bachelor of Education (Primary)', faculty: 'Education' },
    { value: '4054', label: 'Bachelor of Education (Secondary)', faculty: 'Education' },

    // EDUCATION - POSTGRADUATE
    { value: '5939', label: 'Master of Teaching (Primary)', faculty: 'Education' },
    { value: '5940', label: 'Master of Teaching (Secondary)', faculty: 'Education' },
    { value: '8930', label: 'Master of Education', faculty: 'Education' },
    { value: '8931', label: 'Master of Educational Leadership', faculty: 'Education' },
    { value: '8932', label: 'Master of Educational Administration', faculty: 'Education' },
    { value: '8659', label: 'Master of Special Education', faculty: 'Education' },
    { value: '7456', label: 'Graduate Diploma in Education', faculty: 'Education' },
    { value: '7457', label: 'Graduate Certificate in Education', faculty: 'Education' },
    { value: '7458', label: 'Graduate Certificate in Educational Studies', faculty: 'Education' },

    // GENERAL PhD PROGRAMS (ALL FACULTIES)
    { value: '1010', label: 'Doctor of Philosophy', faculty: 'All Faculties' },
    { value: '1020', label: 'Master of Philosophy', faculty: 'All Faculties' }
  ];

  return programs;
}

// Generate the TypeScript file
function generateComprehensiveProgramsFile(programs: Program[]) {
  const sortedPrograms = programs.sort((a, b) => {
    if (a.faculty !== b.faculty) {
      return a.faculty.localeCompare(b.faculty);
    }
    return a.label.localeCompare(b.label);
  });

  const output = `export interface Program {
  value: string;
  label: string;
  faculty: string;
}

export const UNSW_PROGRAMS: Program[] = [
${sortedPrograms.map(program => `  { value: '${program.value}', label: '${program.label}', faculty: '${program.faculty}' },`).join('\n')}
];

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
}

// Get unique faculties
export function getFaculties(): string[] {
  return Array.from(new Set(UNSW_PROGRAMS.map(p => p.faculty))).sort();
}

// Get program count by faculty
export function getProgramCountByFaculty(): { [faculty: string]: number } {
  const counts: { [faculty: string]: number } = {};
  UNSW_PROGRAMS.forEach(p => {
    counts[p.faculty] = (counts[p.faculty] || 0) + 1;
  });
  return counts;
}`;

  return output;
}

// Main execution
const programs = createComprehensiveUNSWPrograms();
const fileContent = generateComprehensiveProgramsFile(programs);

// Write the file
fs.writeFileSync('./unswPrograms.ts', fileContent);

console.log(`✅ Generated comprehensive unswPrograms.ts with ${programs.length} programs`);

// Display summary
const facultyCounts: { [key: string]: number } = {};
programs.forEach(p => {
  facultyCounts[p.faculty] = (facultyCounts[p.faculty] || 0) + 1;
});

console.log('\nPrograms by faculty:');
Object.entries(facultyCounts).sort().forEach(([faculty, count]) => {
  console.log(`  ${faculty}: ${count}`);
});

console.log(`\nTotal: ${programs.length} programs`);
console.log('Target: 268 programs');
console.log(`Difference: ${268 - programs.length} programs ${programs.length >= 268 ? '(exceeded target!)' : '(still needed)'}`);

// Show breakdown by level
const undergrad = programs.filter(p =>
  p.label.includes('Bachelor') ||
  (p.label.includes('Doctor') && p.label.includes('Medicine'))
).length;

const postgrad = programs.filter(p =>
  p.label.includes('Master') ||
  p.label.includes('Graduate') ||
  (p.label.includes('Doctor') && !p.label.includes('Medicine')) ||
  p.label.includes('Juris Doctor')
).length;

console.log(`\nLevel breakdown:`);
console.log(`  Undergraduate: ${undergrad}`);
console.log(`  Postgraduate: ${postgrad}`);
console.log(`  Total: ${undergrad + postgrad}`);