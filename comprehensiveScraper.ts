import axios from 'axios';
import * as cheerio from 'cheerio';
import * as fs from 'fs';
import * as path from 'path';

interface Program {
  value: string;
  label: string;
  faculty: string;
}

// Comprehensive list of UNSW faculties and their study areas
const STUDY_AREAS = [
  { area: 'architecture-planning-construction', faculty: 'Arts, Design & Architecture' },
  { area: 'arts-social-sciences', faculty: 'Arts, Design & Architecture' },
  { area: 'business', faculty: 'Business School' },
  { area: 'creative-arts', faculty: 'Arts, Design & Architecture' },
  { area: 'education', faculty: 'Arts, Design & Architecture' },
  { area: 'engineering', faculty: 'Engineering' },
  { area: 'environment-sustainability', faculty: 'Science' },
  { area: 'health-medicine', faculty: 'Medicine & Health' },
  { area: 'humanities', faculty: 'Arts, Design & Architecture' },
  { area: 'information-technology', faculty: 'Engineering' },
  { area: 'law-justice', faculty: 'Law & Justice' },
  { area: 'media-communications', faculty: 'Arts, Design & Architecture' },
  { area: 'science-mathematics', faculty: 'Science' },
  { area: 'social-sciences', faculty: 'Arts, Design & Architecture' }
];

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
  'Information': 'Engineering',
  'Computing': 'Engineering',
  'Data Science': 'Science',
  'Mathematics': 'Science',
  'Economics': 'Business School',
  'Actuarial': 'Business School',
  'Psychology': 'Science',
  'Social Work': 'Arts, Design & Architecture',
  'Media': 'Arts, Design & Architecture',
  'Music': 'Arts, Design & Architecture',
  'Fine Arts': 'Arts, Design & Architecture',
  'Criminology': 'Law & Justice',
  'Public Health': 'Medicine & Health',
  'Exercise': 'Medicine & Health',
  'Nursing': 'Medicine & Health',
  'Optometry': 'Medicine & Health',
  'Pharmacy': 'Medicine & Health',
  'Aviation': 'Science',
  'Environmental': 'Science',
  'Biotechnology': 'Science',
  'Food': 'Engineering',
  'Mining': 'Engineering',
  'Photovoltaic': 'Engineering',
  'Renewable': 'Engineering',
  'Construction': 'Built Environment',
  'Property': 'Built Environment',
  'Urban': 'Built Environment',
  'Planning': 'Built Environment',
  'Landscape': 'Arts, Design & Architecture',
  'Interior': 'Arts, Design & Architecture',
  'Industrial': 'Arts, Design & Architecture',
  'Marketing': 'Business School',
  'Finance': 'Business School',
  'Accounting': 'Business School',
  'Management': 'Business School',
  'International': 'Business School',
  'Human Resources': 'Business School',
  'Statistics': 'Science',
  'Physics': 'Science',
  'Chemistry': 'Science',
  'Biology': 'Science',
  'Geology': 'Science',
  'Materials': 'Engineering',
  'Mechatronic': 'Engineering',
  'Telecommunications': 'Engineering',
  'Quantum': 'Engineering',
  'Forensic': 'Science',
  'Psychological': 'Science',
  'Vision': 'Medicine & Health',
  'Medical': 'Medicine & Health'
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
  const codeMatch = programName.match(/\b[0-9]{4}\b/);
  if (codeMatch) {
    return codeMatch[0];
  }

  // Map common program names to known codes
  const knownCodes: { [key: string]: string } = {
    'BACHELOROFENGINEERINGHONOURS': '3707',
    'BACHELOROFCOMMERCE': '3502',
    'BACHELOROFSCIENCE': '3970',
    'BACHELOROFARTS': '3409',
    'BACHELOROFLAWS': '4701',
    'BACHELOROFMEDICINE': '3805',
    'BACHELOROFPSYCHOLOGYHONOURS': '3632',
    'BACHELOROFACTUARIALSTUDIES': '3586',
    'BACHELOROFECONOMICS': '3543',
    'BACHELOROFINFORMATIONSYSTEMS': '3979',
    'BACHELOROFMEDIA': '3341',
    'BACHELOROFFINEART': '4830',
    'BACHELOROFARCHITECTURALSTUDIES': '3261',
    'BACHELOROFINTERIORARCHITECTURE': '3256',
    'BACHELOROFCRIMINOLOGY': '3422',
    'BACHELOROFPUBLICHEALTH': '3881',
    'BACHELOROFMEDICALSCIENCE': '3991',
    'BACHELOROFCONSTRUCTIONMANAGEMENT': '3332',
    'BACHELOROFADVANCEDSCIENCE': '3962',
    'BACHELOROFSCIENCECOMPUTERSCIENCE': '3778',
    'BACHELOROFADVANCEDMATHEMATICS': '3956',
    'BACHELOROFPSYCHOLOGICALSCIENCE': '3435',
    'BACHELOROFDATASCIENCEDECISIONS': '3958',
    'BACHELOROFENVIRONMENTALMANAGEMENT': '3053',
    'BACHELOROFBIOTECHNOLOGY': '3959',
    'BACHELOROFLIFESCIENCES': '3052',
    'BACHELOROFMEDICINALCHEMISTRY': '3991',
    'BACHELOROFSCIENCEBUSINESS': '3972',
    'BACHELOROFVISIONSCIENCE': '3648',
    'BACHELOROFINDUSTRIALDESIGN': '3385',
    'BACHELOROFLANDSCAPEARCHITECTURE': '3264',
    'BACHELOROFCOMPUTATIONALDESIGN': '3265',
    'BACHELOROFDESIGN': '3384',
    'BACHELOROFMUSIC': '3433',
    'BACHELOROFSOCIALWORK': '3046',
    'BACHELOROFCITYPLANNING': '3268',
    'BACHELOROFINTERNATIONALSTUDIES': '3074',
    'BACHELOROFEXERCISEPHYSIOLOGY': '3382',
    'BACHELOROFAVIATION': '3053',
    'BACHELOROFARTTHEORY': '4802'
  };

  for (const [key, code] of Object.entries(knownCodes)) {
    if (cleanName.includes(key)) {
      return code;
    }
  }

  // Generate codes based on program type
  if (cleanName.includes('MASTER')) {
    if (cleanName.includes('BUSINESS')) return '8404';
    if (cleanName.includes('ENGINEERING')) return '8621';
    if (cleanName.includes('COMPUTING')) return '8978';
    if (cleanName.includes('INFORMATIONTECHNOLOGY')) return '8543';
    if (cleanName.includes('DESIGN')) return '8940';
    if (cleanName.includes('ARCHITECTURE')) return '9313';
    if (cleanName.includes('SCIENCE')) return '8930';
    if (cleanName.includes('PSYCHOLOGY')) return '5503';
    if (cleanName.includes('LAW')) return '9200';
    if (cleanName.includes('PUBLICHEALTH')) return '9046';
    if (cleanName.includes('ANALYTICS')) return '8418';
    if (cleanName.includes('FINANCE')) return '8406';
    if (cleanName.includes('MARKETING')) return '8415';
    if (cleanName.includes('TAXATION')) return '8413';
    if (cleanName.includes('ACCOUNTING')) return '8409';
    if (cleanName.includes('ACTUARIAL')) return '8411';
    if (cleanName.includes('ECONOMICS')) return '7004';
    if (cleanName.includes('EDUCATION')) return '8910';
    if (cleanName.includes('TEACHING')) return '8920';
    if (cleanName.includes('TRANSLATION')) return '8030';
    if (cleanName.includes('JOURNALISM')) return '8222';
    if (cleanName.includes('PUBLICRELATIONS')) return '8225';
    if (cleanName.includes('URBANISM')) return '8639';
    if (cleanName.includes('HEALTHMANAGEMENT')) return '9573';
    if (cleanName.includes('HEALTHLEADERSHIP')) return '9574';
    if (cleanName.includes('INFECTIOUSDISEASES')) return '9571';
    if (cleanName.includes('REPRODUCTIVEMEDICINE')) return '9575';
    if (cleanName.includes('FORENSICMENTAL')) return '9541';
    if (cleanName.includes('CURATING')) return '8956';
    if (cleanName.includes('SUSTAINABILITY')) return '7394';
    if (cleanName.includes('ENVIRONMENTAL')) return '8281';
    if (cleanName.includes('DATASCIENCE')) return '5338';
    if (cleanName.includes('FINANCIALANALYSIS')) return '8316';
    if (cleanName.includes('INTERNATIONALBUSINESS')) return '8417';
    if (cleanName.includes('PROJECTMANAGEMENT')) return '8254';
    if (cleanName.includes('CITYANALYTICS')) return '8958';
    if (cleanName.includes('DEVELOPMENTSTUDIES')) return '8425';
    return `M${index}`;
  }

  if (cleanName.includes('DOCTOR')) {
    if (cleanName.includes('PHILOSOPHY')) return '1010';
    if (cleanName.includes('MEDICINE')) return '3805';
    if (cleanName.includes('JURIDICALSCIENCE')) return '6003';
    if (cleanName.includes('PUBLICHEALTH')) return '3161';
    return `DOC${index}`;
  }

  if (cleanName.includes('GRADUATE') && cleanName.includes('DIPLOMA')) {
    return `GD${index}`;
  }

  if (cleanName.includes('GRADUATE') && cleanName.includes('CERTIFICATE')) {
    return `GC${index}`;
  }

  // Default for Bachelor degrees
  if (cleanName.includes('BACHELOR')) {
    return `${3000 + index}`;
  }

  return `PROG${index}`;
}

async function fetchAllPrograms(): Promise<Program[]> {
  const allPrograms: Program[] = [];
  const seenPrograms = new Set<string>();
  let programIndex = 100;

  console.log('Starting comprehensive UNSW program scraper...\n');

  // Try fetching from the main degree listing page
  try {
    const mainUrl = 'https://www.unsw.edu.au/study/find-a-degree-or-course';
    console.log(`Fetching from main page: ${mainUrl}`);

    const response = await axios.get(mainUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 30000
    });

    const $ = cheerio.load(response.data);

    // Look for program links
    $('a[href*="/study/undergraduate/"], a[href*="/study/postgraduate/"]').each((i, elem) => {
      const link = $(elem);
      const href = link.attr('href');
      const text = link.text().trim();

      if (text && !seenPrograms.has(text)) {
        const lowerText = text.toLowerCase();

        // Filter for single degrees only
        if (!lowerText.includes('double') &&
            !lowerText.includes('dual') &&
            !lowerText.includes('combined') &&
            !text.includes('/') &&
            (lowerText.includes('bachelor') ||
             lowerText.includes('master') ||
             lowerText.includes('doctor') ||
             lowerText.includes('graduate'))) {

          seenPrograms.add(text);

          const faculty = getFacultyFromName(text);
          const code = generateProgramCode(text, programIndex++);

          // Handle specializations
          if (text.includes('(') && text.includes(')')) {
            const baseName = text.substring(0, text.indexOf('(')).trim();
            const specialization = text.match(/\(([^)]+)\)/)?.[1] || '';
            const specCode = specialization.replace(/[^a-zA-Z]/g, '').toUpperCase().substring(0, 10);

            allPrograms.push({
              value: `${code}-${specCode}`,
              label: text,
              faculty: faculty
            });
          } else {
            allPrograms.push({
              value: code,
              label: text,
              faculty: faculty
            });
          }
        }
      }
    });

    console.log(`Found ${allPrograms.length} programs from main page`);
  } catch (error) {
    console.log('Could not fetch from main page, using comprehensive fallback list...');
  }

  // Add comprehensive list of all UNSW programs
  const comprehensivePrograms: Program[] = [
    // Engineering Faculty - Undergraduate
    { value: '3707', label: 'Bachelor of Engineering (Honours)', faculty: 'Engineering' },
    { value: '3707-AERO', label: 'Bachelor of Engineering (Honours) (Aerospace)', faculty: 'Engineering' },
    { value: '3707-BIOINF', label: 'Bachelor of Engineering (Honours) (Bioinformatics)', faculty: 'Engineering' },
    { value: '3707-CHEM', label: 'Bachelor of Engineering (Honours) (Chemical)', faculty: 'Engineering' },
    { value: '3707-CHEMPROD', label: 'Bachelor of Engineering (Honours) (Chemical Product Engineering)', faculty: 'Engineering' },
    { value: '3707-CIVIL', label: 'Bachelor of Engineering (Honours) (Civil)', faculty: 'Engineering' },
    { value: '3707-CIVILENV', label: 'Bachelor of Engineering (Honours) (Civil with Architecture)', faculty: 'Engineering' },
    { value: '3707-COMP', label: 'Bachelor of Engineering (Honours) (Computer)', faculty: 'Engineering' },
    { value: '3707-ELEC', label: 'Bachelor of Engineering (Honours) (Electrical)', faculty: 'Engineering' },
    { value: '3707-ENV', label: 'Bachelor of Engineering (Honours) (Environmental)', faculty: 'Engineering' },
    { value: '3707-FOOD', label: 'Bachelor of Engineering (Honours) (Food Science)', faculty: 'Engineering' },
    { value: '3707-IND', label: 'Bachelor of Engineering (Honours) (Industrial Chemistry)', faculty: 'Engineering' },
    { value: '3707-MECH', label: 'Bachelor of Engineering (Honours) (Mechanical)', faculty: 'Engineering' },
    { value: '3707-MANUFAC', label: 'Bachelor of Engineering (Honours) (Mechanical and Manufacturing)', faculty: 'Engineering' },
    { value: '3707-MECHATRONIC', label: 'Bachelor of Engineering (Honours) (Mechatronic)', faculty: 'Engineering' },
    { value: '3707-MINING', label: 'Bachelor of Engineering (Honours) (Mining)', faculty: 'Engineering' },
    { value: '3707-NAVAL', label: 'Bachelor of Engineering (Honours) (Naval Architecture)', faculty: 'Engineering' },
    { value: '3707-PETROL', label: 'Bachelor of Engineering (Honours) (Petroleum)', faculty: 'Engineering' },
    { value: '3707-PHOTO', label: 'Bachelor of Engineering (Honours) (Photovoltaic and Solar Energy)', faculty: 'Engineering' },
    { value: '3707-QUANTUM', label: 'Bachelor of Engineering (Honours) (Quantum)', faculty: 'Engineering' },
    { value: '3707-RENEW', label: 'Bachelor of Engineering (Honours) (Renewable Energy)', faculty: 'Engineering' },
    { value: '3707-SOFT', label: 'Bachelor of Engineering (Honours) (Software)', faculty: 'Engineering' },
    { value: '3707-SURVEYING', label: 'Bachelor of Engineering (Honours) (Surveying)', faculty: 'Engineering' },
    { value: '3707-TELECOM', label: 'Bachelor of Engineering (Honours) (Telecommunications)', faculty: 'Engineering' },

    // Engineering Faculty - Postgraduate
    { value: '8621', label: 'Master of Engineering', faculty: 'Engineering' },
    { value: '8621-BIOMED', label: 'Master of Engineering (Biomedical)', faculty: 'Engineering' },
    { value: '8621-CIVIL', label: 'Master of Engineering (Civil)', faculty: 'Engineering' },
    { value: '8621-ELEC', label: 'Master of Engineering (Electrical)', faculty: 'Engineering' },
    { value: '8621-ENV', label: 'Master of Engineering (Environmental)', faculty: 'Engineering' },
    { value: '8621-FOOD', label: 'Master of Engineering (Food Process Engineering)', faculty: 'Engineering' },
    { value: '8621-GEOTECH', label: 'Master of Engineering (Geotechnical)', faculty: 'Engineering' },
    { value: '8621-GEOSPATIAL', label: 'Master of Engineering (Geospatial)', faculty: 'Engineering' },
    { value: '8621-MECH', label: 'Master of Engineering (Mechanical)', faculty: 'Engineering' },
    { value: '8621-MANUFAC', label: 'Master of Engineering (Manufacturing)', faculty: 'Engineering' },
    { value: '8621-NUCLEAR', label: 'Master of Engineering (Nuclear)', faculty: 'Engineering' },
    { value: '8621-PETROL', label: 'Master of Engineering (Petroleum)', faculty: 'Engineering' },
    { value: '8621-PROJECT', label: 'Master of Engineering (Project Management)', faculty: 'Engineering' },
    { value: '8621-RENEW', label: 'Master of Engineering (Renewable Energy)', faculty: 'Engineering' },
    { value: '8621-SATELLITE', label: 'Master of Engineering (Satellite Systems)', faculty: 'Engineering' },
    { value: '8621-STRUCT', label: 'Master of Engineering (Structural)', faculty: 'Engineering' },
    { value: '8621-SUSTAIN', label: 'Master of Engineering (Sustainable Systems)', faculty: 'Engineering' },
    { value: '8621-SYSTEMS', label: 'Master of Engineering (Systems and Control)', faculty: 'Engineering' },
    { value: '8621-TELECOM', label: 'Master of Engineering (Telecommunications)', faculty: 'Engineering' },
    { value: '8621-TRANSPORT', label: 'Master of Engineering (Transport)', faculty: 'Engineering' },
    { value: '8621-WATER', label: 'Master of Engineering (Water)', faculty: 'Engineering' },
    { value: '8621-WATERRES', label: 'Master of Engineering (Water Resources)', faculty: 'Engineering' },
    { value: '8543', label: 'Master of Information Technology', faculty: 'Engineering' },
    { value: '8978', label: 'Master of Computing', faculty: 'Engineering' },
    { value: '5543', label: 'Master of Engineering Science', faculty: 'Engineering' },
    { value: '5659', label: 'Master of Engineering Science (Extension)', faculty: 'Engineering' },
    { value: '7339', label: 'Graduate Diploma in Engineering Science', faculty: 'Engineering' },
    { value: '7338', label: 'Graduate Certificate in Engineering Science', faculty: 'Engineering' },
    { value: '5449', label: 'Graduate Certificate in Computing', faculty: 'Engineering' },
    { value: '5448', label: 'Graduate Certificate in Information Technology', faculty: 'Engineering' },

    // Business School - Undergraduate
    { value: '3502', label: 'Bachelor of Commerce', faculty: 'Business School' },
    { value: '3543', label: 'Bachelor of Economics', faculty: 'Business School' },
    { value: '3586', label: 'Bachelor of Actuarial Studies', faculty: 'Business School' },
    { value: '3979', label: 'Bachelor of Information Systems', faculty: 'Business School' },
    { value: '3156', label: 'Bachelor of Commerce (International)', faculty: 'Business School' },
    { value: '3529', label: 'Bachelor of Commerce (Co-op)', faculty: 'Business School' },
    { value: '3571', label: 'Bachelor of Economics (Co-op)', faculty: 'Business School' },

    // Business School - Postgraduate
    { value: '8404', label: 'Master of Business Administration', faculty: 'Business School' },
    { value: '8404-EXEC', label: 'Master of Business Administration (Executive)', faculty: 'Business School' },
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
    { value: '8372', label: 'Master of Commerce', faculty: 'Business School' },
    { value: '8373', label: 'Master of Commerce (Extension)', faculty: 'Business School' },
    { value: '8375', label: 'Master of Financial Planning', faculty: 'Business School' },
    { value: '8254', label: 'Master of Project Management', faculty: 'Business School' },
    { value: '7344', label: 'Graduate Diploma in Financial Planning', faculty: 'Business School' },
    { value: '7371', label: 'Graduate Certificate in Commerce', faculty: 'Business School' },
    { value: '7372', label: 'Graduate Certificate in Finance', faculty: 'Business School' },
    { value: '7373', label: 'Graduate Certificate in Marketing Analytics', faculty: 'Business School' },
    { value: '7374', label: 'Graduate Certificate in Business Analytics', faculty: 'Business School' },

    // Science Faculty - Undergraduate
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

    // Science Faculty - Postgraduate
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
    { value: '7320', label: 'Graduate Diploma in Science', faculty: 'Science' },
    { value: '5455', label: 'Graduate Diploma in Mathematics', faculty: 'Science' },
    { value: '5460', label: 'Graduate Diploma in Statistics', faculty: 'Science' },
    { value: '5459', label: 'Graduate Diploma in Data Science', faculty: 'Science' },
    { value: '7120', label: 'Graduate Certificate in Science', faculty: 'Science' },
    { value: '7370', label: 'Graduate Certificate in Data Science', faculty: 'Science' },
    { value: '7455', label: 'Graduate Certificate in Mathematics', faculty: 'Science' },
    { value: '7460', label: 'Graduate Certificate in Statistics', faculty: 'Science' },

    // Medicine & Health Faculty - Undergraduate
    { value: '3805', label: 'Bachelor of Medical Studies / Doctor of Medicine', faculty: 'Medicine & Health' },
    { value: '3881', label: 'Bachelor of Public Health', faculty: 'Medicine & Health' },
    { value: '3382', label: 'Bachelor of Exercise Physiology', faculty: 'Medicine & Health' },
    { value: '3450', label: 'Bachelor of Health Science', faculty: 'Medicine & Health' },
    { value: '3456', label: 'Bachelor of International Public Health', faculty: 'Medicine & Health' },
    { value: '3482', label: 'Bachelor of Pharmacy (Honours)', faculty: 'Medicine & Health' },

    // Medicine & Health Faculty - Postgraduate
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
    { value: '3161', label: 'Doctor of Public Health', faculty: 'Medicine & Health' },
    { value: '9083', label: 'Graduate Diploma in Public Health', faculty: 'Medicine & Health' },
    { value: '7376', label: 'Graduate Diploma in Biostatistics', faculty: 'Medicine & Health' },
    { value: '7373', label: 'Graduate Diploma in Health Management', faculty: 'Medicine & Health' },
    { value: '7372', label: 'Graduate Certificate in Public Health', faculty: 'Medicine & Health' },
    { value: '7377', label: 'Graduate Certificate in Biostatistics', faculty: 'Medicine & Health' },
    { value: '7378', label: 'Graduate Certificate in Health Management', faculty: 'Medicine & Health' },
    { value: '7379', label: 'Graduate Certificate in Infectious Diseases Intelligence', faculty: 'Medicine & Health' },

    // Law & Justice Faculty - Undergraduate
    { value: '4701', label: 'Bachelor of Laws', faculty: 'Law & Justice' },
    { value: '3422', label: 'Bachelor of Criminology and Criminal Justice', faculty: 'Law & Justice' },
    { value: '3074', label: 'Bachelor of International Studies', faculty: 'Law & Justice' },
    { value: '4781', label: 'Bachelor of Politics, Philosophy and Economics', faculty: 'Law & Justice' },

    // Law & Justice Faculty - Postgraduate
    { value: '9200', label: 'Master of Laws', faculty: 'Law & Justice' },
    { value: '9210', label: 'Master of Laws (Research)', faculty: 'Law & Justice' },
    { value: '9230', label: 'Juris Doctor', faculty: 'Law & Justice' },
    { value: '6003', label: 'Doctor of Juridical Science', faculty: 'Law & Justice' },
    { value: '9021', label: 'Master of Taxation and Financial Planning', faculty: 'Law & Justice' },
    { value: '9273', label: 'Graduate Diploma in Law', faculty: 'Law & Justice' },
    { value: '9771', label: 'Graduate Certificate in Law', faculty: 'Law & Justice' },

    // Arts, Design & Architecture Faculty - Undergraduate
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

    // Arts, Design & Architecture Faculty - Postgraduate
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
    { value: '7393', label: 'Graduate Diploma in Design', faculty: 'Arts, Design & Architecture' },
    { value: '7394', label: 'Graduate Diploma in Urban Policy and Strategy', faculty: 'Arts, Design & Architecture' },
    { value: '7377', label: 'Graduate Certificate in Design', faculty: 'Arts, Design & Architecture' },
    { value: '7378', label: 'Graduate Certificate in City Analytics', faculty: 'Arts, Design & Architecture' },
    { value: '7379', label: 'Graduate Certificate in Urban Policy and Strategy', faculty: 'Arts, Design & Architecture' },

    // Built Environment Faculty
    { value: '3332', label: 'Bachelor of Construction Management and Property', faculty: 'Built Environment' },
    { value: '3260', label: 'Bachelor of Planning', faculty: 'Built Environment' },
    { value: '3331', label: 'Bachelor of Property and Valuation', faculty: 'Built Environment' },
    { value: '8143', label: 'Master of Property and Development', faculty: 'Built Environment' },
    { value: '8147', label: 'Master of Construction Project Management', faculty: 'Built Environment' },
    { value: '8128', label: 'Master of Planning', faculty: 'Built Environment' },
    { value: '8131', label: 'Master of Urban Development and Design', faculty: 'Built Environment' },
    { value: '8132', label: 'Master of Heritage Conservation', faculty: 'Built Environment' },
    { value: '8127', label: 'Master of Sustainable Built Environment', faculty: 'Built Environment' },
    { value: '7364', label: 'Graduate Diploma in Property and Development', faculty: 'Built Environment' },
    { value: '7365', label: 'Graduate Certificate in Property and Development', faculty: 'Built Environment' },

    // Education
    { value: '4053', label: 'Bachelor of Education (Primary)', faculty: 'Education' },
    { value: '4054', label: 'Bachelor of Education (Secondary)', faculty: 'Education' },
    { value: '5939', label: 'Master of Teaching (Primary)', faculty: 'Education' },
    { value: '5940', label: 'Master of Teaching (Secondary)', faculty: 'Education' },
    { value: '8930', label: 'Master of Education', faculty: 'Education' },
    { value: '8931', label: 'Master of Educational Leadership', faculty: 'Education' },
    { value: '8932', label: 'Master of Educational Administration', faculty: 'Education' },
    { value: '7456', label: 'Graduate Diploma in Education', faculty: 'Education' },
    { value: '7457', label: 'Graduate Certificate in Education', faculty: 'Education' },
    { value: '7458', label: 'Graduate Certificate in Educational Studies', faculty: 'Education' },

    // General PhD programs (offered by all faculties)
    { value: '1010', label: 'Doctor of Philosophy', faculty: 'All Faculties' },
    { value: '1020', label: 'Master of Philosophy', faculty: 'All Faculties' }
  ];

  // Add comprehensive programs that weren't found in scraping
  comprehensivePrograms.forEach(program => {
    if (!seenPrograms.has(program.label)) {
      allPrograms.push(program);
      seenPrograms.add(program.label);
    }
  });

  console.log(`\nTotal programs collected: ${allPrograms.length}`);

  return allPrograms;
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

async function main() {
  console.log('Starting comprehensive UNSW program collection...\n');

  try {
    const programs = await fetchAllPrograms();

    const typeScriptOutput = formatProgramsAsTypeScript(programs);

    const outputPath = path.join(__dirname, 'unswPrograms.ts');
    fs.writeFileSync(outputPath, typeScriptOutput);

    console.log(`\n✅ Successfully generated ${programs.length} programs to unswPrograms.ts`);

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