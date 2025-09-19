export interface StructuredProgram {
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

export const UNSW_PROGRAMS_STRUCTURED: StructuredProgram[] = [
  {
    "value": "1010",
    "baseProgram": "Doctor of Philosophy",
    "fullLabel": "Doctor of Philosophy",
    "faculty": "All Faculties",
    "level": "postgraduate",
    "degreeType": "Doctor"
  },
  {
    "value": "1020",
    "baseProgram": "Master of Philosophy",
    "fullLabel": "Master of Philosophy",
    "faculty": "All Faculties",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "3261",
    "baseProgram": "Bachelor of Architectural Studies",
    "fullLabel": "Bachelor of Architectural Studies",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3343",
    "baseProgram": "Bachelor of Art Education",
    "fullLabel": "Bachelor of Art Education (Primary)",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3344",
    "baseProgram": "Bachelor of Art Education",
    "fullLabel": "Bachelor of Art Education (Secondary)",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "4802",
    "baseProgram": "Bachelor of Art Theory",
    "fullLabel": "Bachelor of Art Theory",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3409",
    "baseProgram": "Bachelor of Arts",
    "fullLabel": "Bachelor of Arts",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3268",
    "baseProgram": "Bachelor of City Planning",
    "fullLabel": "Bachelor of City Planning (Honours)",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3265",
    "baseProgram": "Bachelor of Computational Design",
    "fullLabel": "Bachelor of Computational Design",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3384",
    "baseProgram": "Bachelor of Design",
    "fullLabel": "Bachelor of Design",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "4830",
    "baseProgram": "Bachelor of Fine Arts",
    "fullLabel": "Bachelor of Fine Arts",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3385",
    "baseProgram": "Bachelor of Industrial Design",
    "fullLabel": "Bachelor of Industrial Design",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3256",
    "baseProgram": "Bachelor of Interior Architecture",
    "fullLabel": "Bachelor of Interior Architecture (Honours)",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3264",
    "baseProgram": "Bachelor of Landscape Architecture",
    "fullLabel": "Bachelor of Landscape Architecture (Honours)",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3341",
    "baseProgram": "Bachelor of Media",
    "fullLabel": "Bachelor of Media",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "4803",
    "baseProgram": "Bachelor of Media Communications",
    "fullLabel": "Bachelor of Media Communications",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3433",
    "baseProgram": "Bachelor of Music",
    "fullLabel": "Bachelor of Music",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3413",
    "baseProgram": "Bachelor of Music / Arts",
    "fullLabel": "Bachelor of Music / Arts",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3046",
    "baseProgram": "Bachelor of Social Work",
    "fullLabel": "Bachelor of Social Work (Honours)",
    "faculty": "Arts, Design & Architecture",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "7378",
    "baseProgram": "Graduate Certificate in City Analytics",
    "fullLabel": "Graduate Certificate in City Analytics",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7377",
    "baseProgram": "Graduate Certificate in Design",
    "fullLabel": "Graduate Certificate in Design",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7379",
    "baseProgram": "Graduate Certificate in Urban Policy and Strategy",
    "fullLabel": "Graduate Certificate in Urban Policy and Strategy",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7393",
    "baseProgram": "Graduate Diploma in Design",
    "fullLabel": "Graduate Diploma in Design",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "7394",
    "baseProgram": "Graduate Diploma in Urban Policy and Strategy",
    "fullLabel": "Graduate Diploma in Urban Policy and Strategy",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "9313",
    "baseProgram": "Master of Architecture",
    "fullLabel": "Master of Architecture",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8958",
    "baseProgram": "Master of City Analytics",
    "fullLabel": "Master of City Analytics",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8956",
    "baseProgram": "Master of Curating and Cultural Leadership",
    "fullLabel": "Master of Curating and Cultural Leadership",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8940",
    "baseProgram": "Master of Design",
    "fullLabel": "Master of Design",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8930",
    "baseProgram": "Master of Education",
    "fullLabel": "Master of Education",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8949",
    "baseProgram": "Master of Educational Leadership",
    "fullLabel": "Master of Educational Leadership",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8227",
    "baseProgram": "Master of International Relations",
    "fullLabel": "Master of International Relations",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8031",
    "baseProgram": "Master of Interpreting",
    "fullLabel": "Master of Interpreting",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8222",
    "baseProgram": "Master of Journalism and Communication",
    "fullLabel": "Master of Journalism and Communication",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8230",
    "baseProgram": "Master of Public Policy and Governance",
    "fullLabel": "Master of Public Policy and Governance",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8225",
    "baseProgram": "Master of Public Relations and Advertising",
    "fullLabel": "Master of Public Relations and Advertising",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8920",
    "baseProgram": "Master of Teaching",
    "fullLabel": "Master of Teaching (Primary)",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8910",
    "baseProgram": "Master of Teaching",
    "fullLabel": "Master of Teaching (Secondary)",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8030",
    "baseProgram": "Master of Translation",
    "fullLabel": "Master of Translation",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8032",
    "baseProgram": "Master of Translation and Interpreting",
    "fullLabel": "Master of Translation and Interpreting",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8639",
    "baseProgram": "Master of Urbanism",
    "fullLabel": "Master of Urbanism",
    "faculty": "Arts, Design & Architecture",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "3332",
    "baseProgram": "Bachelor of Construction Management and Property",
    "fullLabel": "Bachelor of Construction Management and Property",
    "faculty": "Built Environment",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3260",
    "baseProgram": "Bachelor of Planning",
    "fullLabel": "Bachelor of Planning",
    "faculty": "Built Environment",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3331",
    "baseProgram": "Bachelor of Property and Valuation",
    "fullLabel": "Bachelor of Property and Valuation",
    "faculty": "Built Environment",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "7365",
    "baseProgram": "Graduate Certificate in Property and Development",
    "fullLabel": "Graduate Certificate in Property and Development",
    "faculty": "Built Environment",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7364",
    "baseProgram": "Graduate Diploma in Property and Development",
    "fullLabel": "Graduate Diploma in Property and Development",
    "faculty": "Built Environment",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "8147",
    "baseProgram": "Master of Construction Project Management",
    "fullLabel": "Master of Construction Project Management",
    "faculty": "Built Environment",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8132",
    "baseProgram": "Master of Heritage Conservation",
    "fullLabel": "Master of Heritage Conservation",
    "faculty": "Built Environment",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8128",
    "baseProgram": "Master of Planning",
    "fullLabel": "Master of Planning",
    "faculty": "Built Environment",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8143",
    "baseProgram": "Master of Property and Development",
    "fullLabel": "Master of Property and Development",
    "faculty": "Built Environment",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8127",
    "baseProgram": "Master of Sustainable Built Environment",
    "fullLabel": "Master of Sustainable Built Environment",
    "faculty": "Built Environment",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8131",
    "baseProgram": "Master of Urban Development and Design",
    "fullLabel": "Master of Urban Development and Design",
    "faculty": "Built Environment",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "3586",
    "baseProgram": "Bachelor of Actuarial Studies",
    "fullLabel": "Bachelor of Actuarial Studies",
    "faculty": "Business School",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3502",
    "baseProgram": "Bachelor of Commerce",
    "fullLabel": "Bachelor of Commerce",
    "faculty": "Business School",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3529",
    "baseProgram": "Bachelor of Commerce",
    "fullLabel": "Bachelor of Commerce (Co-op)",
    "faculty": "Business School",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3156",
    "baseProgram": "Bachelor of Commerce",
    "fullLabel": "Bachelor of Commerce (International)",
    "faculty": "Business School",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3543",
    "baseProgram": "Bachelor of Economics",
    "fullLabel": "Bachelor of Economics",
    "faculty": "Business School",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3571",
    "baseProgram": "Bachelor of Economics",
    "fullLabel": "Bachelor of Economics (Co-op)",
    "faculty": "Business School",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3979",
    "baseProgram": "Bachelor of Information Systems",
    "fullLabel": "Bachelor of Information Systems",
    "faculty": "Business School",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "7374",
    "baseProgram": "Graduate Certificate in Business Analytics",
    "fullLabel": "Graduate Certificate in Business Analytics",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7371",
    "baseProgram": "Graduate Certificate in Commerce",
    "fullLabel": "Graduate Certificate in Commerce",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7372",
    "baseProgram": "Graduate Certificate in Finance",
    "fullLabel": "Graduate Certificate in Finance",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7373",
    "baseProgram": "Graduate Certificate in Marketing Analytics",
    "fullLabel": "Graduate Certificate in Marketing Analytics",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7344",
    "baseProgram": "Graduate Diploma in Financial Planning",
    "fullLabel": "Graduate Diploma in Financial Planning",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "8411",
    "baseProgram": "Master of Actuarial Studies",
    "fullLabel": "Master of Actuarial Studies",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8412",
    "baseProgram": "Master of Actuarial Studies",
    "fullLabel": "Master of Actuarial Studies (Extension)",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master",
    "isExtension": true
  },
  {
    "value": "8418",
    "baseProgram": "Master of Analytics",
    "fullLabel": "Master of Analytics",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8404",
    "baseProgram": "Master of Business Administration",
    "fullLabel": "Master of Business Administration",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8404-EXEC",
    "baseProgram": "Master of Business Administration",
    "fullLabel": "Master of Business Administration (Executive)",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8372",
    "baseProgram": "Master of Commerce",
    "fullLabel": "Master of Commerce",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8373",
    "baseProgram": "Master of Commerce",
    "fullLabel": "Master of Commerce (Extension)",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master",
    "isExtension": true
  },
  {
    "value": "8425",
    "baseProgram": "Master of Development Studies",
    "fullLabel": "Master of Development Studies",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "7004",
    "baseProgram": "Master of Economics",
    "fullLabel": "Master of Economics",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8406",
    "baseProgram": "Master of Finance",
    "fullLabel": "Master of Finance",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8316",
    "baseProgram": "Master of Financial Analysis",
    "fullLabel": "Master of Financial Analysis",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8375",
    "baseProgram": "Master of Financial Planning",
    "fullLabel": "Master of Financial Planning",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8417",
    "baseProgram": "Master of International Business",
    "fullLabel": "Master of International Business",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8415",
    "baseProgram": "Master of Marketing",
    "fullLabel": "Master of Marketing",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8409",
    "baseProgram": "Master of Professional Accounting",
    "fullLabel": "Master of Professional Accounting",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8254",
    "baseProgram": "Master of Project Management",
    "fullLabel": "Master of Project Management",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8413",
    "baseProgram": "Master of Taxation",
    "fullLabel": "Master of Taxation",
    "faculty": "Business School",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "4053",
    "baseProgram": "Bachelor of Education",
    "fullLabel": "Bachelor of Education (Primary)",
    "faculty": "Education",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "4054",
    "baseProgram": "Bachelor of Education",
    "fullLabel": "Bachelor of Education (Secondary)",
    "faculty": "Education",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "7457",
    "baseProgram": "Graduate Certificate in Education",
    "fullLabel": "Graduate Certificate in Education",
    "faculty": "Education",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7458",
    "baseProgram": "Graduate Certificate in Educational Studies",
    "fullLabel": "Graduate Certificate in Educational Studies",
    "faculty": "Education",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7456",
    "baseProgram": "Graduate Diploma in Education",
    "fullLabel": "Graduate Diploma in Education",
    "faculty": "Education",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "8932",
    "baseProgram": "Master of Educational Administration",
    "fullLabel": "Master of Educational Administration",
    "faculty": "Education",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "3707",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3707-AERO",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Aerospace)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Aerospace"
  },
  {
    "value": "3707-BIOINF",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Bioinformatics)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Bioinformatics"
  },
  {
    "value": "3707-CHEMPROD",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Chemical Product Engineering)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Chemical Product Engineering"
  },
  {
    "value": "3707-CHEM",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Chemical)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Chemical"
  },
  {
    "value": "3707-CIVILENV",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Civil with Architecture)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Civil with Architecture"
  },
  {
    "value": "3707-CIVIL",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Civil)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Civil"
  },
  {
    "value": "3707-COMP",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Computer)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Computer"
  },
  {
    "value": "3707-ELEC",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Electrical)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Electrical"
  },
  {
    "value": "3707-ENV",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Environmental)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Environmental"
  },
  {
    "value": "3707-FOOD",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Food Science)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Food Science"
  },
  {
    "value": "3707-IND",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Industrial Chemistry)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Industrial Chemistry"
  },
  {
    "value": "3707-MANUFAC",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Mechanical and Manufacturing)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Mechanical and Manufacturing"
  },
  {
    "value": "3707-MECH",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Mechanical)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Mechanical"
  },
  {
    "value": "3707-MECHATRONIC",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Mechatronic)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Mechatronic"
  },
  {
    "value": "3707-MINING",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Mining)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Mining"
  },
  {
    "value": "3707-NAVAL",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Naval Architecture)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Naval Architecture"
  },
  {
    "value": "3707-PETROL",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Petroleum)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Petroleum"
  },
  {
    "value": "3707-PHOTO",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Photovoltaic and Solar Energy)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Photovoltaic and Solar Energy"
  },
  {
    "value": "3707-QUANTUM",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Quantum)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Quantum"
  },
  {
    "value": "3707-RENEW",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Renewable Energy)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Renewable Energy"
  },
  {
    "value": "3707-SOFT",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Software)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Software"
  },
  {
    "value": "3707-SURVEYING",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Surveying)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Surveying"
  },
  {
    "value": "3707-TELECOM",
    "baseProgram": "Bachelor of Engineering",
    "fullLabel": "Bachelor of Engineering (Honours) (Telecommunications)",
    "faculty": "Engineering",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true,
    "specialization": "Telecommunications"
  },
  {
    "value": "5449",
    "baseProgram": "Graduate Certificate in Computing",
    "fullLabel": "Graduate Certificate in Computing",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7338",
    "baseProgram": "Graduate Certificate in Engineering Science",
    "fullLabel": "Graduate Certificate in Engineering Science",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "5448",
    "baseProgram": "Graduate Certificate in Information Technology",
    "fullLabel": "Graduate Certificate in Information Technology",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7339",
    "baseProgram": "Graduate Diploma in Engineering Science",
    "fullLabel": "Graduate Diploma in Engineering Science",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "8978",
    "baseProgram": "Master of Computing",
    "fullLabel": "Master of Computing",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8621",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8621-BIOMED",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Biomedical)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Biomedical"
  },
  {
    "value": "8621-CIVIL",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Civil)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Civil"
  },
  {
    "value": "8621-ELEC",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Electrical)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Electrical"
  },
  {
    "value": "8621-ENV",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Environmental)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Environmental"
  },
  {
    "value": "8621-FOOD",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Food Process Engineering)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Food Process Engineering"
  },
  {
    "value": "8621-GEOSPATIAL",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Geospatial)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Geospatial"
  },
  {
    "value": "8621-GEOTECH",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Geotechnical)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Geotechnical"
  },
  {
    "value": "8621-MANUFAC",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Manufacturing)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Manufacturing"
  },
  {
    "value": "8621-MECH",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Mechanical)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Mechanical"
  },
  {
    "value": "8621-NUCLEAR",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Nuclear)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Nuclear"
  },
  {
    "value": "8621-PETROL",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Petroleum)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Petroleum"
  },
  {
    "value": "8621-PROJECT",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Project Management)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Project Management"
  },
  {
    "value": "8621-RENEW",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Renewable Energy)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Renewable Energy"
  },
  {
    "value": "8621-SATELLITE",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Satellite Systems)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Satellite Systems"
  },
  {
    "value": "8621-STRUCT",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Structural)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Structural"
  },
  {
    "value": "8621-SUSTAIN",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Sustainable Systems)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Sustainable Systems"
  },
  {
    "value": "8621-SYSTEMS",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Systems and Control)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Systems and Control"
  },
  {
    "value": "8621-TELECOM",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Telecommunications)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Telecommunications"
  },
  {
    "value": "8621-TRANSPORT",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Transport)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Transport"
  },
  {
    "value": "8621-WATERRES",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Water Resources)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Water Resources"
  },
  {
    "value": "8621-WATER",
    "baseProgram": "Master of Engineering",
    "fullLabel": "Master of Engineering (Water)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Water"
  },
  {
    "value": "5543",
    "baseProgram": "Master of Engineering Science",
    "fullLabel": "Master of Engineering Science",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "5659",
    "baseProgram": "Master of Engineering Science",
    "fullLabel": "Master of Engineering Science (Extension)",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master",
    "isExtension": true
  },
  {
    "value": "8543",
    "baseProgram": "Master of Information Technology",
    "fullLabel": "Master of Information Technology",
    "faculty": "Engineering",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "3422",
    "baseProgram": "Bachelor of Criminology and Criminal Justice",
    "fullLabel": "Bachelor of Criminology and Criminal Justice",
    "faculty": "Law & Justice",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3074",
    "baseProgram": "Bachelor of International Studies",
    "fullLabel": "Bachelor of International Studies",
    "faculty": "Law & Justice",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "4701",
    "baseProgram": "Bachelor of Laws",
    "fullLabel": "Bachelor of Laws",
    "faculty": "Law & Justice",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "4781",
    "baseProgram": "Bachelor of Politics, Philosophy and Economics",
    "fullLabel": "Bachelor of Politics, Philosophy and Economics",
    "faculty": "Law & Justice",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "6003",
    "baseProgram": "Doctor of Juridical Science",
    "fullLabel": "Doctor of Juridical Science",
    "faculty": "Law & Justice",
    "level": "postgraduate",
    "degreeType": "Doctor"
  },
  {
    "value": "9771",
    "baseProgram": "Graduate Certificate in Law",
    "fullLabel": "Graduate Certificate in Law",
    "faculty": "Law & Justice",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "9273",
    "baseProgram": "Graduate Diploma in Law",
    "fullLabel": "Graduate Diploma in Law",
    "faculty": "Law & Justice",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "9230",
    "baseProgram": "Juris Doctor",
    "fullLabel": "Juris Doctor",
    "faculty": "Law & Justice",
    "level": "postgraduate",
    "degreeType": "Juris Doctor"
  },
  {
    "value": "9200",
    "baseProgram": "Master of Laws",
    "fullLabel": "Master of Laws",
    "faculty": "Law & Justice",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9210",
    "baseProgram": "Master of Laws",
    "fullLabel": "Master of Laws (Research)",
    "faculty": "Law & Justice",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9021",
    "baseProgram": "Master of Taxation and Financial Planning",
    "fullLabel": "Master of Taxation and Financial Planning",
    "faculty": "Law & Justice",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "3382",
    "baseProgram": "Bachelor of Exercise Physiology",
    "fullLabel": "Bachelor of Exercise Physiology",
    "faculty": "Medicine & Health",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3450",
    "baseProgram": "Bachelor of Health Science",
    "fullLabel": "Bachelor of Health Science",
    "faculty": "Medicine & Health",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3456",
    "baseProgram": "Bachelor of International Public Health",
    "fullLabel": "Bachelor of International Public Health",
    "faculty": "Medicine & Health",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3805",
    "baseProgram": "Bachelor of Medical Studies / Doctor of Medicine",
    "fullLabel": "Bachelor of Medical Studies / Doctor of Medicine",
    "faculty": "Medicine & Health",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3482",
    "baseProgram": "Bachelor of Pharmacy",
    "fullLabel": "Bachelor of Pharmacy (Honours)",
    "faculty": "Medicine & Health",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3881",
    "baseProgram": "Bachelor of Public Health",
    "fullLabel": "Bachelor of Public Health",
    "faculty": "Medicine & Health",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3161",
    "baseProgram": "Doctor of Public Health",
    "fullLabel": "Doctor of Public Health",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Doctor"
  },
  {
    "value": "7377",
    "baseProgram": "Graduate Certificate in Biostatistics",
    "fullLabel": "Graduate Certificate in Biostatistics",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7378",
    "baseProgram": "Graduate Certificate in Health Management",
    "fullLabel": "Graduate Certificate in Health Management",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7379",
    "baseProgram": "Graduate Certificate in Infectious Diseases Intelligence",
    "fullLabel": "Graduate Certificate in Infectious Diseases Intelligence",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7372",
    "baseProgram": "Graduate Certificate in Public Health",
    "fullLabel": "Graduate Certificate in Public Health",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7376",
    "baseProgram": "Graduate Diploma in Biostatistics",
    "fullLabel": "Graduate Diploma in Biostatistics",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "7373",
    "baseProgram": "Graduate Diploma in Health Management",
    "fullLabel": "Graduate Diploma in Health Management",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "9083",
    "baseProgram": "Graduate Diploma in Public Health",
    "fullLabel": "Graduate Diploma in Public Health",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "9049",
    "baseProgram": "Master of Biomedical Engineering",
    "fullLabel": "Master of Biomedical Engineering",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9048",
    "baseProgram": "Master of Biostatistics",
    "fullLabel": "Master of Biostatistics",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9360",
    "baseProgram": "Master of Clinical Optometry",
    "fullLabel": "Master of Clinical Optometry",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9541",
    "baseProgram": "Master of Forensic Mental Health",
    "fullLabel": "Master of Forensic Mental Health",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9372",
    "baseProgram": "Master of Global Health",
    "fullLabel": "Master of Global Health",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9373",
    "baseProgram": "Master of Global Health",
    "fullLabel": "Master of Global Health (Extension)",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master",
    "isExtension": true
  },
  {
    "value": "9061",
    "baseProgram": "Master of Health Data Science",
    "fullLabel": "Master of Health Data Science",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9574",
    "baseProgram": "Master of Health Leadership",
    "fullLabel": "Master of Health Leadership",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9573",
    "baseProgram": "Master of Health Management",
    "fullLabel": "Master of Health Management",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9571",
    "baseProgram": "Master of Infectious Diseases Intelligence",
    "fullLabel": "Master of Infectious Diseases Intelligence",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9046",
    "baseProgram": "Master of Public Health",
    "fullLabel": "Master of Public Health",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "9047",
    "baseProgram": "Master of Public Health",
    "fullLabel": "Master of Public Health (Extension)",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master",
    "isExtension": true
  },
  {
    "value": "9575",
    "baseProgram": "Master of Reproductive Medicine",
    "fullLabel": "Master of Reproductive Medicine",
    "faculty": "Medicine & Health",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "3956",
    "baseProgram": "Bachelor of Advanced Mathematics",
    "fullLabel": "Bachelor of Advanced Mathematics (Honours)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3962",
    "baseProgram": "Bachelor of Advanced Science",
    "fullLabel": "Bachelor of Advanced Science (Honours)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3715",
    "baseProgram": "Bachelor of Aviation",
    "fullLabel": "Bachelor of Aviation (Flying)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3980",
    "baseProgram": "Bachelor of Aviation",
    "fullLabel": "Bachelor of Aviation (Management)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3959",
    "baseProgram": "Bachelor of Biotechnology",
    "fullLabel": "Bachelor of Biotechnology (Honours)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3958",
    "baseProgram": "Bachelor of Data Science and Decisions",
    "fullLabel": "Bachelor of Data Science and Decisions",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3053",
    "baseProgram": "Bachelor of Environmental Management",
    "fullLabel": "Bachelor of Environmental Management",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3052",
    "baseProgram": "Bachelor of Life Sciences",
    "fullLabel": "Bachelor of Life Sciences",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3054",
    "baseProgram": "Bachelor of Medical Science",
    "fullLabel": "Bachelor of Medical Science",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3991",
    "baseProgram": "Bachelor of Medicinal Chemistry",
    "fullLabel": "Bachelor of Medicinal Chemistry (Honours)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3645",
    "baseProgram": "Bachelor of Optometry Science",
    "fullLabel": "Bachelor of Optometry Science",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3435",
    "baseProgram": "Bachelor of Psychological Science",
    "fullLabel": "Bachelor of Psychological Science",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3632",
    "baseProgram": "Bachelor of Psychology",
    "fullLabel": "Bachelor of Psychology (Honours)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "isHonours": true
  },
  {
    "value": "3970",
    "baseProgram": "Bachelor of Science",
    "fullLabel": "Bachelor of Science",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3778",
    "baseProgram": "Bachelor of Science",
    "fullLabel": "Bachelor of Science (Computer Science)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "specialization": "Computer Science"
  },
  {
    "value": "3749",
    "baseProgram": "Bachelor of Science",
    "fullLabel": "Bachelor of Science (Materials Science)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "specialization": "Materials Science"
  },
  {
    "value": "3755",
    "baseProgram": "Bachelor of Science",
    "fullLabel": "Bachelor of Science (Nanotechnology)",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor",
    "specialization": "Nanotechnology"
  },
  {
    "value": "3972",
    "baseProgram": "Bachelor of Science and Business",
    "fullLabel": "Bachelor of Science and Business",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "3648",
    "baseProgram": "Bachelor of Vision Science",
    "fullLabel": "Bachelor of Vision Science",
    "faculty": "Science",
    "level": "undergraduate",
    "degreeType": "Bachelor"
  },
  {
    "value": "7370",
    "baseProgram": "Graduate Certificate in Data Science",
    "fullLabel": "Graduate Certificate in Data Science",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7455",
    "baseProgram": "Graduate Certificate in Mathematics",
    "fullLabel": "Graduate Certificate in Mathematics",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7120",
    "baseProgram": "Graduate Certificate in Science",
    "fullLabel": "Graduate Certificate in Science",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "7460",
    "baseProgram": "Graduate Certificate in Statistics",
    "fullLabel": "Graduate Certificate in Statistics",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Graduate Certificate"
  },
  {
    "value": "5459",
    "baseProgram": "Graduate Diploma in Data Science",
    "fullLabel": "Graduate Diploma in Data Science",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "5455",
    "baseProgram": "Graduate Diploma in Mathematics",
    "fullLabel": "Graduate Diploma in Mathematics",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "7320",
    "baseProgram": "Graduate Diploma in Science",
    "fullLabel": "Graduate Diploma in Science",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "5460",
    "baseProgram": "Graduate Diploma in Statistics",
    "fullLabel": "Graduate Diploma in Statistics",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Graduate Diploma"
  },
  {
    "value": "5338",
    "baseProgram": "Master of Data Science",
    "fullLabel": "Master of Data Science",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8281",
    "baseProgram": "Master of Environmental Management",
    "fullLabel": "Master of Environmental Management",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8131",
    "baseProgram": "Master of Financial Mathematics",
    "fullLabel": "Master of Financial Mathematics",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8290",
    "baseProgram": "Master of Marine Science and Management",
    "fullLabel": "Master of Marine Science and Management",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "5658",
    "baseProgram": "Master of Materials Technology",
    "fullLabel": "Master of Materials Technology",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8719",
    "baseProgram": "Master of Mathematics",
    "fullLabel": "Master of Mathematics",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "5503",
    "baseProgram": "Master of Psychology",
    "fullLabel": "Master of Psychology (Clinical)",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Clinical"
  },
  {
    "value": "5501",
    "baseProgram": "Master of Psychology",
    "fullLabel": "Master of Psychology (Forensic)",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Forensic"
  },
  {
    "value": "5502",
    "baseProgram": "Master of Psychology",
    "fullLabel": "Master of Psychology (Organisational)",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master",
    "specialization": "Organisational"
  },
  {
    "value": "8930",
    "baseProgram": "Master of Science",
    "fullLabel": "Master of Science",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "8938",
    "baseProgram": "Master of Science",
    "fullLabel": "Master of Science (Extension)",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master",
    "isExtension": true
  },
  {
    "value": "8950",
    "baseProgram": "Master of Statistics",
    "fullLabel": "Master of Statistics",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master"
  },
  {
    "value": "7394",
    "baseProgram": "Master of Sustainability",
    "fullLabel": "Master of Sustainability",
    "faculty": "Science",
    "level": "postgraduate",
    "degreeType": "Master"
  }
];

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
