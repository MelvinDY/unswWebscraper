export interface Major {
  value: string;
  label: string;
  faculty: string;
}

export const UNSW_MAJORS: Major[] = [
  { value: 'ANTHROPOLOGY', label: 'Anthropology', faculty: 'Arts, Design & Architecture' },
  { value: 'ARCHITECTURE', label: 'Architecture', faculty: 'Arts, Design & Architecture' },
  { value: 'COMP_DESIGN', label: 'Computational Design', faculty: 'Arts, Design & Architecture' },
  { value: 'DESIGN', label: 'Design', faculty: 'Arts, Design & Architecture' },
  { value: 'EDUCATION', label: 'Education', faculty: 'Arts, Design & Architecture' },
  { value: 'ENGLISH', label: 'English', faculty: 'Arts, Design & Architecture' },
  { value: 'FINE_ARTS', label: 'Fine Arts', faculty: 'Arts, Design & Architecture' },
  { value: 'HISTORY', label: 'History', faculty: 'Arts, Design & Architecture' },
  { value: 'IND_DESIGN', label: 'Industrial Design', faculty: 'Arts, Design & Architecture' },
  { value: 'INT_ARCH', label: 'Interior Architecture', faculty: 'Arts, Design & Architecture' },
  { value: 'INT_STUDIES', label: 'International Studies', faculty: 'Arts, Design & Architecture' },
  { value: 'LANDSCAPE_ARCH', label: 'Landscape Architecture', faculty: 'Arts, Design & Architecture' },
  { value: 'LINGUISTICS', label: 'Linguistics', faculty: 'Arts, Design & Architecture' },
  { value: 'MEDIA_STUDIES', label: 'Media Studies', faculty: 'Arts, Design & Architecture' },
  { value: 'MUSIC', label: 'Music', faculty: 'Arts, Design & Architecture' },
  { value: 'PHILOSOPHY', label: 'Philosophy', faculty: 'Arts, Design & Architecture' },
  { value: 'POL_SCI', label: 'Political Science', faculty: 'Arts, Design & Architecture' },
  { value: 'SOCIAL_WORK', label: 'Social Work', faculty: 'Arts, Design & Architecture' },
  { value: 'SOCIOLOGY', label: 'Sociology', faculty: 'Arts, Design & Architecture' },
  { value: 'URBAN_PLAN', label: 'Urban Planning', faculty: 'Arts, Design & Architecture' },
  { value: 'CONST_MGMT', label: 'Construction Management', faculty: 'Built Environment' },
  { value: 'HERITAGE_CON', label: 'Heritage Conservation', faculty: 'Built Environment' },
  { value: 'PLANNING', label: 'Planning', faculty: 'Built Environment' },
  { value: 'PROPERTY', label: 'Property', faculty: 'Built Environment' },
  { value: 'SUSTAIN_ENV', label: 'Sustainable Built Environment', faculty: 'Built Environment' },
  { value: 'URBAN_DEV', label: 'Urban Development', faculty: 'Built Environment' },
  { value: 'ACCOUNTING', label: 'Accounting', faculty: 'Business School' },
  { value: 'ACT_STUDIES', label: 'Actuarial Studies', faculty: 'Business School' },
  { value: 'ECONOMICS', label: 'Economics', faculty: 'Business School' },
  { value: 'FINANCE', label: 'Finance', faculty: 'Business School' },
  { value: 'INFO_SYS', label: 'Information Systems', faculty: 'Business School' },
  { value: 'MANAGEMENT', label: 'Management', faculty: 'Business School' },
  { value: 'MARKETING', label: 'Marketing', faculty: 'Business School' },
  { value: 'ED_ADMIN', label: 'Educational Administration', faculty: 'Education' },
  { value: 'PRIM_ED', label: 'Primary Education', faculty: 'Education' },
  { value: 'SEC_ED', label: 'Secondary Education', faculty: 'Education' },
  { value: 'AEROSPACE', label: 'Aerospace', faculty: 'Engineering' },
  { value: 'BIOINFORMATICS', label: 'Bioinformatics', faculty: 'Engineering' },
  { value: 'BIOMEDICAL', label: 'Biomedical', faculty: 'Engineering' },
  { value: 'CHEMICAL', label: 'Chemical', faculty: 'Engineering' },
  { value: 'CHEM_PROD_ENG', label: 'Chemical Product Engineering', faculty: 'Engineering' },
  { value: 'CIVIL', label: 'Civil', faculty: 'Engineering' },
  { value: 'CIVIL_ARCH', label: 'Civil with Architecture', faculty: 'Engineering' },
  { value: 'COMPUTER', label: 'Computer', faculty: 'Engineering' },
  { value: 'ELECTRICAL', label: 'Electrical', faculty: 'Engineering' },
  { value: 'ENVIRONMENTAL', label: 'Environmental', faculty: 'Engineering' },
  { value: 'FOOD_PROC_ENG', label: 'Food Process Engineering', faculty: 'Engineering' },
  { value: 'FOOD_SCI', label: 'Food Science', faculty: 'Engineering' },
  { value: 'GEOSPATIAL', label: 'Geospatial', faculty: 'Engineering' },
  { value: 'GEOTECHNICAL', label: 'Geotechnical', faculty: 'Engineering' },
  { value: 'IND_CHEM', label: 'Industrial Chemistry', faculty: 'Engineering' },
  { value: 'MANUFACTURING', label: 'Manufacturing', faculty: 'Engineering' },
  { value: 'MECHANICAL', label: 'Mechanical', faculty: 'Engineering' },
  { value: 'MECH_MANUF', label: 'Mechanical and Manufacturing', faculty: 'Engineering' },
  { value: 'MECHATRONIC', label: 'Mechatronic', faculty: 'Engineering' },
  { value: 'MINING', label: 'Mining', faculty: 'Engineering' },
  { value: 'NAVAL_ARCH', label: 'Naval Architecture', faculty: 'Engineering' },
  { value: 'NUCLEAR', label: 'Nuclear', faculty: 'Engineering' },
  { value: 'PETROLEUM', label: 'Petroleum', faculty: 'Engineering' },
  { value: 'SOLAR_ENERGY', label: 'Photovoltaic and Solar Energy', faculty: 'Engineering' },
  { value: 'PROJ_MGMT', label: 'Project Management', faculty: 'Engineering' },
  { value: 'QUANTUM', label: 'Quantum', faculty: 'Engineering' },
  { value: 'RENEW_ENERGY', label: 'Renewable Energy', faculty: 'Engineering' },
  { value: 'SAT_SYS', label: 'Satellite Systems', faculty: 'Engineering' },
  { value: 'SOFTWARE', label: 'Software', faculty: 'Engineering' },
  { value: 'STRUCTURAL', label: 'Structural', faculty: 'Engineering' },
  { value: 'SURVEYING', label: 'Surveying', faculty: 'Engineering' },
  { value: 'SUSTAIN_SYS', label: 'Sustainable Systems', faculty: 'Engineering' },
  { value: 'SYS_CONTROL', label: 'Systems and Control', faculty: 'Engineering' },
  { value: 'TELECOMMUNICATIONS', label: 'Telecommunications', faculty: 'Engineering' },
  { value: 'TRANSPORT', label: 'Transport', faculty: 'Engineering' },
  { value: 'WATER', label: 'Water', faculty: 'Engineering' },
  { value: 'WATER_RES', label: 'Water Resources', faculty: 'Engineering' },
  { value: 'CRIM_JUSTICE', label: 'Criminal Justice', faculty: 'Law & Justice' },
  { value: 'CRIMINOLOGY', label: 'Criminology', faculty: 'Law & Justice' },
  { value: 'INT_STUDIES_LAW', label: 'International Studies', faculty: 'Law & Justice' },
  { value: 'LAW', label: 'Law', faculty: 'Law & Justice' },
  { value: 'POLITICS', label: 'Politics', faculty: 'Law & Justice' },
  { value: 'BIOSTATISTICS', label: 'Biostatistics', faculty: 'Medicine & Health' },
  { value: 'CLIN_OPTOM', label: 'Clinical Optometry', faculty: 'Medicine & Health' },
  { value: 'EX_PHYSIOL', label: 'Exercise Physiology', faculty: 'Medicine & Health' },
  { value: 'EX_SCI', label: 'Exercise Science', faculty: 'Medicine & Health' },
  { value: 'GLOBAL_HEALTH', label: 'Global Health', faculty: 'Medicine & Health' },
  { value: 'HEALTH_MGMT', label: 'Health Management', faculty: 'Medicine & Health' },
  { value: 'HEALTH_SCI', label: 'Health Sciences', faculty: 'Medicine & Health' },
  { value: 'MED', label: 'Medicine', faculty: 'Medicine & Health' },
  { value: 'NURSING', label: 'Nursing', faculty: 'Medicine & Health' },
  { value: 'OCC_THERAPY', label: 'Occupational Therapy', faculty: 'Medicine & Health' },
  { value: 'OPTOM', label: 'Optometry', faculty: 'Medicine & Health' },
  { value: 'PHARM', label: 'Pharmacy', faculty: 'Medicine & Health' },
  { value: 'PHYSIO', label: 'Physiotherapy', faculty: 'Medicine & Health' },
  { value: 'PUBLIC_HEALTH', label: 'Public Health', faculty: 'Medicine & Health' },
  { value: 'AVIATION', label: 'Aviation', faculty: 'Science' },
  { value: 'BIOLOGY', label: 'Biology', faculty: 'Science' },
  { value: 'BIOTECH', label: 'Biotechnology', faculty: 'Science' },
  { value: 'CHEMISTRY', label: 'Chemistry', faculty: 'Science' },
  { value: 'CLINICAL', label: 'Clinical', faculty: 'Science' },
  { value: 'COMP_SCI', label: 'Computer Science', faculty: 'Science' },
  { value: 'DATA_SCI', label: 'Data Science', faculty: 'Science' },
  { value: 'ENV_SCI', label: 'Environmental Science', faculty: 'Science' },
  { value: 'FORENSIC', label: 'Forensic', faculty: 'Science' },
  { value: 'MAT_SCI', label: 'Materials Science', faculty: 'Science' },
  { value: 'MATH', label: 'Mathematics', faculty: 'Science' },
  { value: 'MED_SCI', label: 'Medical Science', faculty: 'Science' },
  { value: 'NANOTECHNOLOGY', label: 'Nanotechnology', faculty: 'Science' },
  { value: 'OPTOMETRY', label: 'Optometry', faculty: 'Science' },
  { value: 'ORGANISATIONAL', label: 'Organisational', faculty: 'Science' },
  { value: 'PHYSICS', label: 'Physics', faculty: 'Science' },
  { value: 'PSYCHOLOGY', label: 'Psychology', faculty: 'Science' },
  { value: 'STATISTICS', label: 'Statistics', faculty: 'Science' },
  { value: 'VISION_SCI', label: 'Vision Science', faculty: 'Science' },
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
}