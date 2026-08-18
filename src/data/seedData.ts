import { 
  University, Course, Scholarship, AccommodationListing, 
  CityGuide, JobListing, Article, FAQ, TaskItem, SupportTicket, CommunityPost, User, StudentProfile 
} from '../types';

export const DEMO_USERS: User[] = [
  {
    id: 'user-student-1',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    role: 'student',
    city: 'Delhi',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    assignedAdvisorId: 'user-advisor-1',
    assignedAdvisorName: 'Dr. Neha Verma (Senior UK Counselor)',
    createdAt: '2025-01-15T10:00:00Z',
  },
  {
    id: 'user-advisor-1',
    name: 'Dr. Neha Verma',
    email: 'neha.verma@ukstudentjourney.com',
    role: 'advisor',
    city: 'London & Mumbai',
    phone: '+44 7700 900123',
    whatsapp: '+44 7700 900123',
    createdAt: '2024-09-01T08:00:00Z',
  },
  {
    id: 'user-admin-1',
    name: 'Aditi Mukhopadhyay (Chief Admin)',
    email: 'admin@ukstudentjourney.com',
    role: 'admin',
    city: 'London',
    phone: '+44 7700 900999',
    createdAt: '2024-01-01T08:00:00Z',
  }
];

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  userId: 'user-student-1',
  fullName: 'Rahul Sharma',
  email: 'rahul.sharma@example.com',
  phone: '+91 98765 43210',
  whatsapp: '+91 98765 43210',
  indianCity: 'New Delhi',
  indianState: 'Delhi',
  dob: '2001-08-14',
  gender: 'Male',
  highestQualification: "Bachelor's Degree (B.Tech in Computer Science)",
  tenthPercentage: '92.4%',
  twelfthPercentage: '89.6%',
  bachelorsDegree: 'B.Tech in Computer Science & Engineering',
  bachelorsPercentage: '8.4 CGPA (approx 79%)',
  graduationYear: '2023',
  backlogs: '0',
  gapYears: '1 year (Worked as Software Associate)',
  workExperienceYears: '1.5 years',
  englishTest: 'IELTS',
  overallScore: '7.5',
  readingScore: '7.5',
  writingScore: '7.0',
  listeningScore: '8.0',
  speakingScore: '7.5',
  testDate: '2024-11-20',
  studyLevel: 'Postgraduate',
  preferredFields: ['Computer Science', 'Data Science', 'AI', 'Cyber Security'],
  intake: 'September 2025',
  budgetRange: '₹30–40 lakh',
  fundingSource: 'Education loan',
  preferredCities: ['Manchester', 'Leeds', 'Birmingham', 'London'],
  currentStage: 'offer_received',
  targetCourse: 'MSc Advanced Computer Science',
  targetUniversity: 'University of Manchester',
  courseStartDate: '2025-09-22',
  flightDate: '2025-09-10',
  casNumber: 'CAS-MAN-8839210-25',
  completionScore: 68,
};

export interface JourneyStageDefinition {
  id: number;
  stageNumber: number;
  phase: string;
  title: string;
  timeframe: string;
  description: string;
  keyTasks: string[];
  officialSource?: {
    name: string;
    url: string;
    lastVerified: string;
  };
}

export const JOURNEY_STAGES: JourneyStageDefinition[] = [
  {
    id: 1,
    stageNumber: 1,
    phase: 'Discovery',
    title: 'Profile Evaluation & Degree Shortlisting',
    timeframe: '12–14 Months Before Intake',
    description: 'Assess undergraduate GPA, backlogs, test requirements, and budget constraints to filter target UK universities.',
    keyTasks: [
      'Calculate UK equivalent GPA / First-Class criteria (60–70% cutoff)',
      'Identify STEM vs Non-STEM programs with placement year options',
      'Evaluate tier-wise cost of living (London vs Outside London)',
      'Shortlist 5 target universities (2 Dream, 2 Target, 1 Safe)'
    ]
  },
  {
    id: 2,
    stageNumber: 2,
    phase: 'Discovery',
    title: 'English Language Testing (IELTS / PTE / Duolingo / MOI)',
    timeframe: '10–12 Months Before Intake',
    description: 'Book and clear English proficiency test or verify if your CBSE/ISC 12th English score (75%+) qualifies for a waiver.',
    keyTasks: [
      'Check university specific IELTS band requirements (typically 6.5 with 6.0 min in all components)',
      'Request Medium of Instruction (MOI) letter from Indian undergraduate college',
      'Verify if university accepts PTE Academic (62+) or Duolingo English Test (115+)',
      'Appear for exam and secure official TRF (Test Report Form)'
    ],
    officialSource: {
      name: 'IELTS UKVI Official Portal',
      url: 'https://ielts.org',
      lastVerified: 'February 2025'
    }
  },
  {
    id: 3,
    stageNumber: 3,
    phase: 'Discovery',
    title: 'Financial Planning & Education Loan In-Principle Approval',
    timeframe: '9–11 Months Before Intake',
    description: 'Structure total funding requirements covering tuition fee + 9 months UKVI maintenance funds.',
    keyTasks: [
      'Estimate total budget: ₹30L–₹45L for Outside London, ₹40L–₹55L for Inside London',
      'Apply for Collateral / Non-Collateral Education Loan (SBI, HDFC Credila, Axis Bank, ICICI, Avanse)',
      'Check 100% Tax benefit on Education Loan interest under Section 80E',
      'Obtain In-Principle loan sanction letter'
    ]
  },
  {
    id: 4,
    stageNumber: 4,
    phase: 'Applications',
    title: 'SOP, LOR & Academic Document Portfolio',
    timeframe: '8–10 Months Before Intake',
    description: 'Draft course-specific Statement of Purpose (SOP) without generic clichés or plagiarism, and secure 2 academic/professional references.',
    keyTasks: [
      'Draft 800–1000 word academic SOP explaining why this specific course and UK institution',
      'Obtain 2 signed Letters of Recommendation (LORs) on official college/company letterhead',
      'Prepare 1-2 page UK formatted CV (strictly no photo, DOB, or marital status)',
      'Get consolidated semester marksheets and provisional degree certificate notarized'
    ]
  },
  {
    id: 5,
    stageNumber: 5,
    phase: 'Applications',
    title: 'University Portal / UCAS Application Submission',
    timeframe: '7–9 Months Before Intake',
    description: 'Submit direct postgraduate applications via university agent/applicant portals or undergraduate applications via UCAS.',
    keyTasks: [
      'Upload academic transcripts, passport copy, CV, SOP, and LORs',
      'Pay application assessment fees if applicable (£50–£100 for top business schools)',
      'Track applicant portal login credentials and application reference numbers',
      'Submit early for priority consideration for international merit scholarships'
    ]
  },
  {
    id: 6,
    stageNumber: 6,
    phase: 'Offers & CAS',
    title: 'Offer Evaluation & Conditional to Unconditional Conversion',
    timeframe: '5–7 Months Before Intake',
    description: 'Receive offer letters from UK universities, compare fee structures, and fulfill academic conditions.',
    keyTasks: [
      'Review conditional offer terms (final degree marksheet, IELTS score submission)',
      'Compare offers based on Russell Group standing, modules, and city living expenses',
      'Submit pending 8th-semester marksheets or official degree certificate to clear conditions',
      'Receive official Unconditional Offer Letter'
    ]
  },
  {
    id: 7,
    stageNumber: 7,
    phase: 'Offers & CAS',
    title: 'Tuition Deposit Payment & Seat Acceptance',
    timeframe: '4–6 Months Before Intake',
    description: 'Pay initial tuition deposit (£2,000–£5,000) via Convera, Flywire, or international bank transfer.',
    keyTasks: [
      'Accept unconditional offer formally on university admissions portal',
      'Pay tuition deposit securely using Authorized Foreign Exchange channel (LRS / A2 form)',
      'Obtain official University payment receipt and updated fee balance statement',
      'Submit financial proof documents to Admissions team for pre-CAS review'
    ]
  },
  {
    id: 8,
    stageNumber: 8,
    phase: 'Offers & CAS',
    title: 'Pre-CAS Credibility Interview & CAS Issuance',
    timeframe: '3–4 Months Before Intake',
    description: 'Pass university pre-CAS credibility screening (if selected) and receive your 14-digit electronic CAS number.',
    keyTasks: [
      'Prepare for mock credibility interview: course modules, career trajectory, why UK vs USA/Germany',
      'Review draft CAS document meticulously (verify Passport number, full name, course dates, fees paid)',
      'Sign off on CAS draft and receive final electronic Confirmation of Acceptance for Studies (CAS)',
      'Note CAS valid duration (must be used within 6 months of generation for visa application)'
    ],
    officialSource: {
      name: 'UKVI CAS Guidance',
      url: 'https://www.gov.uk/student-visa',
      lastVerified: 'February 2025'
    }
  },
  {
    id: 9,
    stageNumber: 9,
    phase: 'Visa & Finance',
    title: 'UKVI 28-Day Financial Holding Period (Living + Unpaid Tuition)',
    timeframe: '2–3 Months Before Visa Filing',
    description: 'Ensure maintenance funds are continuously held in a single bank account for minimum 28 consecutive days without falling by even 1 Rupee.',
    keyTasks: [
      'Calculate exact target: London £1,483/mo × 9 = £13,347 | Outside London £1,136/mo × 9 = £10,224 + unpaid tuition',
      'Ensure funds stay above target balance for full 28 consecutive days ending no more than 31 days before application',
      'Obtain bank balance certificate and 28-day bank statement with bank branch seal and signature',
      'If using parents account: prepare Birth Certificate and signed financial sponsorship affidavit'
    ],
    officialSource: {
      name: 'GOV.UK Student Visa Financial Evidence',
      url: 'https://www.gov.uk/student-visa/money',
      lastVerified: 'February 2025'
    }
  },
  {
    id: 10,
    stageNumber: 10,
    phase: 'Visa & Finance',
    title: 'Tuberculosis (TB) Screening at UKVI Approved Clinic',
    timeframe: '2–3 Months Before Intake',
    description: 'Undergo mandatory chest X-ray screening at an authorized IOM/Apollo/Max clinic in India.',
    keyTasks: [
      'Book appointment at approved clinic in Delhi, Mumbai, Ahmedabad, Bengaluru, Chennai, Hyderabad, Kolkata, or Punjab',
      'Carry original passport + 2 passport photos + UK accommodation/university address details',
      'Complete chest X-ray examination (fee approx ₹2,500–₹4,000)',
      'Receive official UKVI IOM Tuberculosis Medical Clearance Certificate (valid for 6 months)'
    ],
    officialSource: {
      name: 'GOV.UK TB Clinics India',
      url: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk',
      lastVerified: 'February 2025'
    }
  },
  {
    id: 11,
    stageNumber: 11,
    phase: 'Visa & Finance',
    title: 'Online UK Student Visa Application & IHS Surcharge Payment',
    timeframe: '6–8 Weeks Before Departure',
    description: 'Complete online visa application on Access UK, pay visa fee (£490) and NHS Immigration Health Surcharge (£776/year).',
    keyTasks: [
      'Fill GOV.UK student visa form accurately matching CAS details and passport bio-page',
      'Pay Immigration Health Surcharge (IHS) upfront for full course duration (£776/yr for NHS coverage)',
      'Pay Visa processing fee (£490 standard, or priority/super-priority for 5-day / 24-hr decisions)',
      'Download and save completed visa application PDF and payment receipts'
    ],
    officialSource: {
      name: 'GOV.UK Student Visa Portal',
      url: 'https://www.gov.uk/student-visa/apply',
      lastVerified: 'February 2025'
    }
  },
  {
    id: 12,
    stageNumber: 12,
    phase: 'Visa & Finance',
    title: 'VFS Global Biometrics Appointment in India',
    timeframe: '5–7 Weeks Before Departure',
    description: 'Attend in-person biometrics appointment to submit fingerprints, digital photograph, and passport submission.',
    keyTasks: [
      'Upload all supporting documents (CAS, bank statements, TB cert, academic degrees) on VFS portal before appointment',
      'Attend VFS Global centre (Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Kochi, Jalandhar, Chandigarh, etc.)',
      'Submit physical passport and complete biometric facial scan and digital fingerprints',
      'Track visa decision status (standard processing takes 3–4 weeks)'
    ]
  },
  {
    id: 13,
    stageNumber: 13,
    phase: 'Offers & CAS',
    title: 'Visa Decision, Passport Vignette & Digital eVisa Setup',
    timeframe: '3–4 Weeks Before Departure',
    description: 'Receive passport with entry vignette sticker (90-day validity window) and access digital UKVI eVisa account.',
    keyTasks: [
      'Inspect vignette sticker: check spelling of name, visa valid dates, work permission (20 hrs/week)',
      'Set up UKVI digital account and verify online eVisa profile using UK Immigration: ID Check',
      'Generate UKVI share codes for university admissions and UK landlords',
      'Notify university admissions team of successful visa approval'
    ],
    officialSource: {
      name: 'GOV.UK eVisa Transition Service',
      url: 'https://www.gov.uk/evisa',
      lastVerified: 'February 2025'
    }
  },
  {
    id: 14,
    stageNumber: 14,
    phase: 'Travel Prep',
    title: 'Flight Booking & Student Baggage Allowance Perks',
    timeframe: '3–5 Weeks Before Departure',
    description: 'Book flight to London Heathrow, Manchester, or Birmingham and unlock student extra baggage (40kg–46kg).',
    keyTasks: [
      'Book student discounted fare with Air India, Virgin Atlantic, Emirates, Qatar, or British Airways',
      'Avail 2 × 23kg = 46kg student checked luggage allowance (upload valid visa/offer letter on airline portal)',
      'Ensure flight arrives during daytime on university move-in days for easy check-in',
      'Arrange onward airport transfer (National Express coach, advance train ticket, or university student shuttle)'
    ]
  },
  {
    id: 15,
    stageNumber: 15,
    phase: 'Travel Prep',
    title: 'PBSA Accommodation Booking & Tenancy Agreement',
    timeframe: '3–4 Weeks Before Departure',
    description: 'Finalize student accommodation (University Halls or PBSA like Vita, iQ, Unite, Chapter) with bills included.',
    keyTasks: [
      'Sign official AST (Assured Shorthold Tenancy) agreement online',
      'Verify that holding deposit is protected in government scheme (TDS / DPS)',
      'Confirm move-in date and book key collection check-in time slot',
      'Save accommodation contract and address proof for UK border immigration and bank setup'
    ],
    officialSource: {
      name: 'GOV.UK Tenancy Deposit Protection',
      url: 'https://www.gov.uk/tenancy-deposit-protection',
      lastVerified: 'February 2025'
    }
  },
  {
    id: 16,
    stageNumber: 16,
    phase: 'Arrival & Setup',
    title: 'UK Arrival: Border Control, Free SIM & First 72 Hours',
    timeframe: 'Week 1 in the UK',
    description: 'Clear UK Border Force, activate UK mobile eSIM, move into accommodation, and purchase bedding/groceries.',
    keyTasks: [
      'Present Passport, Visa Vignette, CAS, and Accommodation letter at UK border',
      'Activate UK SIM/eSIM (giffgaff, VOXI, Smarty) and notify family in India',
      'Complete accommodation room inventory check and sign condition report within 48 hours',
      'Purchase essentials: UK 3-pin plug adapter, warm duvet/bedsheets, basic groceries at Lidl/Tesco'
    ]
  },
  {
    id: 17,
    stageNumber: 17,
    phase: 'Arrival & Setup',
    title: 'University Registration, GP Health Registration & UK Bank Account',
    timeframe: 'Week 1–2 in the UK',
    description: 'Complete in-person student registration, collect student ID card, register with local NHS GP doctor, and open Monzo/HSBC account.',
    keyTasks: [
      'Attend university in-person document check and collect official Student ID card',
      'Download official University Bank Letter from student portal',
      'Open digital account (Monzo/Revolut) or high-street bank (HSBC/Lloyds)',
      'Register with local NHS General Practitioner (GP) surgery online for free healthcare access',
      'Apply for 16-25 Railcard (save 33% on all UK train travel) and Student Oyster / Bus Pass'
    ],
    officialSource: {
      name: 'NHS GP Registration for Students',
      url: 'https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/',
      lastVerified: 'February 2025'
    }
  },
  {
    id: 18,
    stageNumber: 18,
    phase: 'Settlement & Career',
    title: 'NI Number, Part-Time Jobs & 2-Year Graduate Route (PSW)',
    timeframe: 'Ongoing during studies & graduation',
    description: 'Apply for National Insurance (NI) number, work part-time within 20 hrs/week, and prepare for 2-year post-study work visa.',
    keyTasks: [
      'Apply online for UK National Insurance (NI) number on GOV.UK once in the UK',
      'Format CV to UK standard (no photo, no DOB, no marital status, bullet metrics)',
      'Find campus/retail jobs respecting 20 hours/week limit (earn £11.44+/hr)',
      'Upon degree completion, apply for 2-Year Graduate Route (PSW) Visa (3 years for PhD)'
    ],
    officialSource: {
      name: 'GOV.UK Graduate Route (PSW) Regulations',
      url: 'https://www.gov.uk/graduate-visa',
      lastVerified: 'February 2025'
    }
  }
];

export const UNIVERSITIES: University[] = [
  {
    id: 'uni-manchester',
    name: 'University of Manchester',
    slug: 'university-of-manchester',
    city: 'Manchester',
    region: 'North West England',
    country: 'England',
    logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80',
    rankingUk: 6,
    rankingWorld: 32,
    russellGroup: true,
    avgTuitionGbp: 29500,
    avgLivingCostGbp: 1100,
    popularSubjects: ['Computer Science', 'Data Science', 'Business & Management', 'Biotechnology'],
    ieltsMin: 6.5,
    website: 'https://www.manchester.ac.uk',
    established: 1824,
    internationalStudentsPercent: 41,
    description: 'A prestigious world top-40 institution and key member of the Russell Group, famous for pioneering modern computing and groundbreaking research.',
    campusType: 'City Campus',
    studentSatisfactionRating: 4.6,
  },
  {
    id: 'uni-ucl',
    name: 'University College London (UCL)',
    slug: 'university-college-london',
    city: 'London',
    region: 'Greater London',
    country: 'England',
    logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80',
    rankingUk: 4,
    rankingWorld: 9,
    russellGroup: true,
    avgTuitionGbp: 34500,
    avgLivingCostGbp: 1550,
    popularSubjects: ['AI & Machine Learning', 'Finance', 'Law', 'Architecture', 'Data Science'],
    ieltsMin: 7.0,
    website: 'https://www.ucl.ac.uk',
    established: 1826,
    internationalStudentsPercent: 53,
    description: "London's leading multidisciplinary university with world-class faculty, situated right in central Bloomsbury.",
    campusType: 'City Campus',
    studentSatisfactionRating: 4.7,
  },
  {
    id: 'uni-edinburgh',
    name: 'University of Edinburgh',
    slug: 'university-of-edinburgh',
    city: 'Edinburgh',
    region: 'Scotland',
    country: 'Scotland',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop&q=80',
    rankingUk: 5,
    rankingWorld: 22,
    russellGroup: true,
    avgTuitionGbp: 31000,
    avgLivingCostGbp: 1150,
    popularSubjects: ['Informatics & AI', 'Business', 'Economics', 'Medicine', 'Literature'],
    ieltsMin: 7.0,
    website: 'https://www.ed.ac.uk',
    established: 1582,
    internationalStudentsPercent: 44,
    description: 'One of the ancient universities of Scotland, renowned globally for Artificial Intelligence, data ethics, and historical heritage.',
    campusType: 'City Campus',
    studentSatisfactionRating: 4.5,
  },
  {
    id: 'uni-warwick',
    name: 'University of Warwick',
    slug: 'university-of-warwick',
    city: 'Coventry',
    region: 'West Midlands',
    country: 'England',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&auto=format&fit=crop&q=80',
    rankingUk: 9,
    rankingWorld: 67,
    russellGroup: true,
    avgTuitionGbp: 31500,
    avgLivingCostGbp: 980,
    popularSubjects: ['Warwick Business School (WBS)', 'Computer Science', 'Economics', 'Engineering'],
    ieltsMin: 6.5,
    website: 'https://warwick.ac.uk',
    established: 1965,
    internationalStudentsPercent: 39,
    description: 'High-performing campus university with an unmatched reputation in Business, Finance, Economics, and high graduate employability.',
    campusType: 'Campus University',
    studentSatisfactionRating: 4.6,
  },
  {
    id: 'uni-leeds',
    name: 'University of Leeds',
    slug: 'university-of-leeds',
    city: 'Leeds',
    region: 'Yorkshire and the Humber',
    country: 'England',
    logo: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=800&auto=format&fit=crop&q=80',
    rankingUk: 13,
    rankingWorld: 82,
    russellGroup: true,
    avgTuitionGbp: 27500,
    avgLivingCostGbp: 950,
    popularSubjects: ['Business Analytics', 'Computer Science', 'Mechanical Engineering', 'Law'],
    ieltsMin: 6.5,
    website: 'https://www.leeds.ac.uk',
    established: 1904,
    internationalStudentsPercent: 35,
    description: 'One of the UK’s largest single-campus universities with award-winning student union, excellent graduate prospects, and high affordability.',
    campusType: 'Campus University',
    studentSatisfactionRating: 4.7,
  },
  {
    id: 'uni-birmingham',
    name: 'University of Birmingham',
    slug: 'university-of-birmingham',
    city: 'Birmingham',
    region: 'West Midlands',
    country: 'England',
    logo: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=800&auto=format&fit=crop&q=80',
    rankingUk: 14,
    rankingWorld: 84,
    russellGroup: true,
    avgTuitionGbp: 28000,
    avgLivingCostGbp: 970,
    popularSubjects: ['Data Science', 'Management', 'Biomedical Science', 'Civil Engineering'],
    ieltsMin: 6.5,
    website: 'https://www.birmingham.ac.uk',
    established: 1900,
    internationalStudentsPercent: 33,
    description: 'Redbrick university featuring its own on-campus railway station, lush green campus, and great proximity to central Birmingham.',
    campusType: 'Campus University',
    studentSatisfactionRating: 4.5,
  },
  {
    id: 'uni-bristol',
    name: 'University of Bristol',
    slug: 'university-of-bristol',
    city: 'Bristol',
    region: 'South West England',
    country: 'England',
    logo: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80',
    rankingUk: 16,
    rankingWorld: 55,
    russellGroup: true,
    avgTuitionGbp: 29000,
    avgLivingCostGbp: 1100,
    popularSubjects: ['Robotics', 'Computer Science', 'Aerospace Engineering', 'Finance'],
    ieltsMin: 6.5,
    website: 'https://www.bristol.ac.uk',
    established: 1876,
    internationalStudentsPercent: 30,
    description: 'Top Russell Group university in vibrant, creative Bristol, famous for high tech industry links and innovation hubs.',
    campusType: 'City Campus',
    studentSatisfactionRating: 4.4,
  },
  {
    id: 'uni-glasgow',
    name: 'University of Glasgow',
    slug: 'university-of-glasgow',
    city: 'Glasgow',
    region: 'Scotland',
    country: 'Scotland',
    logo: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&auto=format&fit=crop&q=80',
    rankingUk: 12,
    rankingWorld: 76,
    russellGroup: true,
    avgTuitionGbp: 27900,
    avgLivingCostGbp: 1020,
    popularSubjects: ['Data Analytics', 'Management', 'Aerospace', 'Public Health'],
    ieltsMin: 6.5,
    website: 'https://www.gla.ac.uk',
    established: 1451,
    internationalStudentsPercent: 38,
    description: 'Historic gothic campus founded in 1451 with strong academic heritage and an energetic Scottish student culture.',
    campusType: 'City Campus',
    studentSatisfactionRating: 4.6,
  },
  {
    id: 'uni-sheffield',
    name: 'University of Sheffield',
    slug: 'university-of-sheffield',
    city: 'Sheffield',
    region: 'Yorkshire and the Humber',
    country: 'England',
    logo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=80',
    rankingUk: 18,
    rankingWorld: 104,
    russellGroup: true,
    avgTuitionGbp: 26000,
    avgLivingCostGbp: 900,
    popularSubjects: ['Advanced Manufacturing', 'Computer Science', 'Information School', 'Architecture'],
    ieltsMin: 6.5,
    website: 'https://www.sheffield.ac.uk',
    established: 1905,
    internationalStudentsPercent: 34,
    description: 'Voted #1 Student Union in the UK for over a decade, surrounded by the Peak District National Park with low living expenses.',
    campusType: 'City Campus',
    studentSatisfactionRating: 4.8,
  },
  {
    id: 'uni-qmul',
    name: 'Queen Mary University of London',
    slug: 'queen-mary-university-of-london',
    city: 'London',
    region: 'Greater London',
    country: 'England',
    logo: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?w=800&auto=format&fit=crop&q=80',
    rankingUk: 21,
    rankingWorld: 120,
    russellGroup: true,
    avgTuitionGbp: 28900,
    avgLivingCostGbp: 1400,
    popularSubjects: ['Artificial Intelligence', 'Commercial Law', 'Finance & Banking', 'Global Health'],
    ieltsMin: 6.5,
    website: 'https://www.qmul.ac.uk',
    established: 1887,
    internationalStudentsPercent: 48,
    description: 'The only campus-based Russell Group university in central/east London (Mile End), offering a true community feel in the capital.',
    campusType: 'Campus University',
    studentSatisfactionRating: 4.3,
  }
];

export const COURSES: Course[] = [
  {
    id: 'course-man-cs',
    universityId: 'uni-manchester',
    universityName: 'University of Manchester',
    universityLogo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=120&auto=format&fit=crop&q=80',
    city: 'Manchester',
    title: 'MSc Advanced Computer Science',
    slug: 'msc-advanced-computer-science-manchester',
    level: 'Postgraduate',
    subject: 'Computer Science',
    durationMonths: 12,
    tuitionFeeGbp: 34000,
    intakes: ['September 2025', 'September 2026'],
    ieltsRequirement: { overall: 7.0, subscoreMin: 6.5 },
    academicRequirement: 'First-class Honours degree (or Indian 65-70% / 7.5+ CGPA) with substantial computing background.',
    hasPlacementOption: false,
    scholarshipAvailable: true,
    overview: 'Designed for computing graduates wishing to develop specialist knowledge in systems, AI, cyber security, and high-performance algorithms.',
    modules: ['Advanced Algorithms', 'Automated Reasoning', 'Cloud Computing Architecture', 'Machine Learning Foundations', 'Dissertation Project'],
    careerOutcomes: ['Senior Software Engineer', 'AI Research Engineer', 'Cloud Architect', 'Systems Lead'],
    applicationDeadline: '2025-07-15',
    officialUrl: 'https://www.manchester.ac.uk/study/masters/courses/list/08143/msc-advanced-computer-science/',
  },
  {
    id: 'course-man-ds',
    universityId: 'uni-manchester',
    universityName: 'University of Manchester',
    universityLogo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=120&auto=format&fit=crop&q=80',
    city: 'Manchester',
    title: 'MSc Data Science (Computer Science Data Informatics)',
    slug: 'msc-data-science-manchester',
    level: 'Postgraduate',
    subject: 'Data Science',
    durationMonths: 12,
    tuitionFeeGbp: 33500,
    intakes: ['September 2025'],
    ieltsRequirement: { overall: 7.0, subscoreMin: 6.5 },
    academicRequirement: 'UK 2:1 honours or Indian equivalent (65%+) in Computer Science, Mathematics, or heavily quantitative degree.',
    hasPlacementOption: false,
    scholarshipAvailable: true,
    overview: 'Integrates statistical learning, big data infrastructure, and ethical data governance with practical industry real-world applications.',
    modules: ['Statistical Methods in Data Science', 'Big Data Management', 'Deep Learning for Vision & NLP', 'Data Governance & Ethics'],
    careerOutcomes: ['Data Scientist', 'Machine Learning Engineer', 'Quantitative Analyst', 'BI Lead'],
    applicationDeadline: '2025-06-30',
    officialUrl: 'https://www.manchester.ac.uk/study/masters/courses/list/11388/msc-data-science/',
  },
  {
    id: 'course-ucl-ai',
    universityId: 'uni-ucl',
    universityName: 'University College London (UCL)',
    universityLogo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=120&auto=format&fit=crop&q=80',
    city: 'London',
    title: 'MSc Machine Learning & Artificial Intelligence',
    slug: 'msc-machine-learning-ucl',
    level: 'Postgraduate',
    subject: 'AI & Data Science',
    durationMonths: 12,
    tuitionFeeGbp: 39500,
    intakes: ['September 2025'],
    ieltsRequirement: { overall: 7.5, subscoreMin: 7.0 },
    academicRequirement: 'UK First Class Honours or Indian 75%+ / 8.0+ CGPA in Computer Science, Math, or Physics.',
    hasPlacementOption: false,
    scholarshipAvailable: true,
    overview: 'Flagship programme offered in the heart of London, taught by researchers at UCL CS and DeepMind collaborators.',
    modules: ['Supervised Learning', 'Probabilistic Models', 'Reinforcement Learning', 'Information Retrieval & NLP', 'Research Thesis'],
    careerOutcomes: ['AI Scientist', 'Research Scientist', 'Deep Learning Engineer', 'Tech Lead'],
    applicationDeadline: '2025-05-15',
    officialUrl: 'https://www.ucl.ac.uk/prospective-students/graduate/taught-degrees/machine-learning-msc',
  },
  {
    id: 'course-ucl-fin',
    universityId: 'uni-ucl',
    universityName: 'University College London (UCL)',
    universityLogo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=120&auto=format&fit=crop&q=80',
    city: 'London',
    title: 'MSc Banking and Digital Finance',
    slug: 'msc-banking-digital-finance-ucl',
    level: 'Postgraduate',
    subject: 'Finance',
    durationMonths: 12,
    tuitionFeeGbp: 38000,
    intakes: ['September 2025'],
    ieltsRequirement: { overall: 7.0, subscoreMin: 6.5 },
    academicRequirement: 'UK 2:1 Honours or Indian 65%+ in Finance, Economics, Math, or Engineering.',
    hasPlacementOption: false,
    scholarshipAvailable: true,
    overview: 'Bridging financial economics with digital assets, algorithmic trading, and FinTech technologies.',
    modules: ['Corporate Finance Theory', 'Financial Analytics with Python', 'Blockchain & Cryptocurrencies', 'Risk Management in Banking'],
    careerOutcomes: ['Investment Banker', 'FinTech Product Lead', 'Risk Consultant', 'Hedge Fund Analyst'],
    applicationDeadline: '2025-06-01',
    officialUrl: 'https://www.ucl.ac.uk/prospective-students/graduate/taught-degrees/banking-and-digital-finance-msc',
  },
  {
    id: 'course-war-wbs',
    universityId: 'uni-warwick',
    universityName: 'University of Warwick',
    universityLogo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=80',
    city: 'Coventry',
    title: 'MSc Business Analytics (Warwick Business School)',
    slug: 'msc-business-analytics-warwick',
    level: 'Postgraduate',
    subject: 'Business Analytics',
    durationMonths: 12,
    tuitionFeeGbp: 33750,
    intakes: ['September 2025'],
    ieltsRequirement: { overall: 7.0, subscoreMin: 6.0 },
    academicRequirement: 'UK 2:1 or Indian 65%+ in any discipline with strong numeracy.',
    hasPlacementOption: false,
    scholarshipAvailable: true,
    overview: 'Globally ranked #2 Business Analytics course by QS. Prepares students for leadership roles in data-driven strategy and operations.',
    modules: ['Data Analytics & Optimization', 'Predictive Modeling', 'Business Statistics', 'Strategy Analytics', 'Client Consultancy Project'],
    careerOutcomes: ['Management Consultant', 'Strategy Analyst', 'Analytics Lead', 'Operations Director'],
    applicationDeadline: '2025-06-30',
    officialUrl: 'https://www.wbs.ac.uk/courses/postgraduate/business-analytics/',
  },
  {
    id: 'course-leeds-cs',
    universityId: 'uni-leeds',
    universityName: 'University of Leeds',
    universityLogo: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=120&auto=format&fit=crop&q=80',
    city: 'Leeds',
    title: 'MSc Advanced Computer Science with Industry Placement',
    slug: 'msc-advanced-cs-leeds-placement',
    level: 'Postgraduate',
    subject: 'Computer Science',
    durationMonths: 24,
    tuitionFeeGbp: 29500,
    intakes: ['September 2025', 'January 2026'],
    ieltsRequirement: { overall: 6.5, subscoreMin: 6.0 },
    academicRequirement: 'UK 2:1 or Indian equivalent (60-65%) in Computing or related technical discipline.',
    hasPlacementOption: true,
    scholarshipAvailable: true,
    overview: '2-year master’s includes a 12-month paid industrial placement in the UK technology industry, supercharging CV readiness.',
    modules: ['Parallel Distributed Systems', 'Cybersecurity Practices', 'Mobile & Pervasive Systems', '12-Month Paid UK Placement'],
    careerOutcomes: ['Software Engineer', 'Full Stack Developer', 'Cloud Infrastructure Engineer'],
    applicationDeadline: '2025-06-30',
    officialUrl: 'https://courses.leeds.ac.uk/g313/advanced-computer-science-msc',
  },
  {
    id: 'course-bham-ds',
    universityId: 'uni-birmingham',
    universityName: 'University of Birmingham',
    universityLogo: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=120&auto=format&fit=crop&q=80',
    city: 'Birmingham',
    title: 'MSc Data Science (Conversion Track Available)',
    slug: 'msc-data-science-birmingham',
    level: 'Postgraduate',
    subject: 'Data Science',
    durationMonths: 12,
    tuitionFeeGbp: 29250,
    intakes: ['September 2025'],
    ieltsRequirement: { overall: 6.5, subscoreMin: 6.0 },
    academicRequirement: 'UK 2:1 Honours or Indian 60%+ in any discipline with basic high-school mathematics.',
    hasPlacementOption: false,
    scholarshipAvailable: true,
    overview: 'A conversion master’s designed for graduates from non-CS backgrounds or engineering wanting to transition into Data Science.',
    modules: ['Python for Data Science', 'Algorithms & Data Structures', 'Applied Machine Learning', 'Data Visualization & Storytelling'],
    careerOutcomes: ['Data Analyst', 'Junior Data Scientist', 'Business Intelligence Developer'],
    applicationDeadline: '2025-07-01',
    officialUrl: 'https://www.birmingham.ac.uk/postgraduate/courses/taught/computer-science/data-science.aspx',
  },
  {
    id: 'course-edin-inf',
    universityId: 'uni-edinburgh',
    universityName: 'University of Edinburgh',
    universityLogo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&auto=format&fit=crop&q=80',
    city: 'Edinburgh',
    title: 'MSc Computer Science (Informatics)',
    slug: 'msc-computer-science-edinburgh',
    level: 'Postgraduate',
    subject: 'Computer Science',
    durationMonths: 12,
    tuitionFeeGbp: 38500,
    intakes: ['September 2025'],
    ieltsRequirement: { overall: 7.0, subscoreMin: 6.5 },
    academicRequirement: 'UK First Class Honours or Indian 70%+ in Computer Science, Math, or Engineering.',
    hasPlacementOption: false,
    scholarshipAvailable: true,
    overview: 'Offered by the renowned School of Informatics, the largest computing research cluster in the UK.',
    modules: ['Distributed Systems', 'Computer Architecture', 'Compiler Design', 'Security & Cryptography', 'Master’s Project'],
    careerOutcomes: ['Principal Systems Engineer', 'Compiler Developer', 'Security Architect'],
    applicationDeadline: '2025-05-31',
    officialUrl: 'https://www.ed.ac.uk/studying/postgraduate/degrees/index.php?r=site/view&id=107',
  }
];

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'sch-great-india',
    title: 'GREAT Scholarships 2025 – India (British Council)',
    provider: 'British Council & UK Universities',
    amountGbp: 10000,
    amountDescription: '£10,000 tuition fee waiver for one-year postgraduate study',
    level: 'Postgraduate',
    eligibility: 'Must hold an Indian passport, have undergraduate degree from an Indian university, and hold an offer from a participating UK university.',
    nationalityAllowed: ['India'],
    deadline: '2025-05-31',
    isExpired: false,
    officialUrl: 'https://www.britishcouncil.in/study-uk/scholarships/great-scholarships',
    criteria: [
      'Indian citizenship and undergraduate education in India',
      'Hold a valid unconditional or conditional offer for 1-year Master’s',
      'Strong academic track record (typically 65%+ in Bachelor’s)',
      'Demonstrated leadership potential and ambassadorial commitment'
    ],
    applicationProcess: 'Apply directly through your shortlisted university scholarship portal once you hold an offer letter.'
  },
  {
    id: 'sch-chevening',
    title: 'Chevening Scholarship (UK Government Global Programme)',
    provider: 'Foreign, Commonwealth & Development Office (FCDO)',
    amountGbp: 38000,
    amountDescription: 'Fully funded: 100% tuition + monthly living stipend + flights + visa costs',
    level: 'Postgraduate',
    eligibility: 'Minimum 2 years of work experience (2,800 hours), Indian citizen, return to India for minimum 2 years post-graduation.',
    nationalityAllowed: ['India', 'Eligible countries'],
    deadline: '2025-11-05',
    isExpired: false,
    officialUrl: 'https://www.chevening.org/scholarship/india/',
    criteria: [
      'Indian citizen with recognized Bachelor’s degree',
      'At least 2 years work experience',
      'Apply to 3 eligible UK university courses',
      'Demonstrated visionary leadership and networking impact'
    ],
    applicationProcess: 'Apply online on the official Chevening portal between August and November each year.'
  },
  {
    id: 'sch-man-deans',
    title: "University of Manchester Dean's International Excellence Award",
    provider: 'University of Manchester',
    universityId: 'uni-manchester',
    universityName: 'University of Manchester',
    amountGbp: 5000,
    amountDescription: '£5,000 direct tuition fee reduction',
    level: 'Postgraduate',
    eligibility: 'International students entering Faculty of Science and Engineering with First Class equivalent bachelor degree.',
    nationalityAllowed: ['All International'],
    deadline: '2025-06-15',
    isExpired: false,
    officialUrl: 'https://www.manchester.ac.uk/study/masters/fees-and-funding/international-scholarships/',
    criteria: [
      'Holds offer for eligible MSc programme in Science/Engineering',
      'Bachelor degree score 75%+ or 8.0+ CGPA',
      'No separate application needed in some departments; assessed automatically upon admission'
    ],
    applicationProcess: 'Automatic consideration upon submitting university application, or via self-service portal.'
  },
  {
    id: 'sch-leeds-intl',
    title: 'University of Leeds International Excellence Scholarship',
    provider: 'University of Leeds',
    universityId: 'uni-leeds',
    universityName: 'University of Leeds',
    amountGbp: 6000,
    amountDescription: 'Up to 50% tuition reduction (typical £3,000 to £6,000)',
    level: 'Postgraduate',
    eligibility: 'International fee-paying students holding conditional/unconditional offer.',
    nationalityAllowed: ['All International'],
    deadline: '2025-05-15',
    isExpired: false,
    officialUrl: 'https://www.leeds.ac.uk/scholarships',
    criteria: [
      'Outstanding academic pedigree',
      'Compelling 500-word personal impact statement submitted via student portal'
    ],
    applicationProcess: 'Submit 500-word essay on how you will contribute to the Leeds academic community.'
  },
  {
    id: 'sch-women-stem',
    title: 'British Council Scholarships for Women in STEM',
    provider: 'British Council',
    amountGbp: 35000,
    amountDescription: 'Fully funded: Full tuition, living stipend, travel expenses, visa, and health insurance',
    level: 'Postgraduate',
    eligibility: 'Female students from India pursuing master’s in designated STEM fields with financial need.',
    nationalityAllowed: ['India', 'South Asian countries'],
    deadline: '2025-04-30',
    isExpired: false,
    officialUrl: 'https://www.britishcouncil.in/study-uk/scholarships/women-in-stem',
    criteria: [
      'Woman identifying applicant from India',
      'Degree in STEM subject',
      'Passionate about gender diversity and inclusion in STEM careers'
    ],
    applicationProcess: 'Apply directly to participating partner UK universities.'
  }
];

export const ACCOMMODATIONS: AccommodationListing[] = [
  {
    id: 'acc-man-parklane',
    name: 'Vita Student Circle Square',
    slug: 'vita-student-circle-square-manchester',
    city: 'Manchester',
    universityNearby: ['University of Manchester', 'Manchester Metropolitan University'],
    type: 'PBSA (Private Student Halls)',
    pricePerWeekGbp: 265,
    pricePerMonthGbp: 1148,
    billsIncluded: true,
    depositGbp: 250,
    contractLengthWeeks: 51,
    isFurnished: true,
    roomType: 'Studio',
    distanceToCampus: '5 mins walk to UoM Alan Turing Building',
    amenities: ['High-speed WiFi (250 Mbps)', 'Free daily Grab & Go breakfast', 'Private Gym & PT', 'Study Hubs', '24/7 On-site Security', 'Cinema Room', 'Free Bike Hire'],
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=80'
    ],
    providerName: 'Vita Student',
    isPlatformVerified: true,
    officialUrl: 'https://www.vitastudent.com/en/cities/manchester',
    availableFrom: '2025-09-06'
  },
  {
    id: 'acc-man-iq',
    name: 'iQ Student Accommodation - Fletcher House',
    slug: 'iq-fletcher-house-manchester',
    city: 'Manchester',
    universityNearby: ['University of Manchester'],
    type: 'PBSA (Private Student Halls)',
    pricePerWeekGbp: 195,
    pricePerMonthGbp: 845,
    billsIncluded: true,
    depositGbp: 200,
    contractLengthWeeks: 44,
    isFurnished: true,
    roomType: 'Ensuite',
    distanceToCampus: '10 mins walk to Oxford Road campus',
    amenities: ['All bills inclusive', 'Ensuite private bathroom', 'Shared modern kitchen', 'Social lounge & pool table', 'CCTV 24/7'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=80'
    ],
    providerName: 'iQ Student Accommodation',
    isPlatformVerified: true,
    officialUrl: 'https://www.iqstudentaccommodation.com/manchester',
    availableFrom: '2025-09-13'
  },
  {
    id: 'acc-lon-bloomsbury',
    name: 'Chapter Kings Cross / Bloomsbury',
    slug: 'chapter-kings-cross-london',
    city: 'London',
    universityNearby: ['University College London (UCL)', 'King’s College London', 'SOAS'],
    type: 'PBSA (Private Student Halls)',
    pricePerWeekGbp: 360,
    pricePerMonthGbp: 1560,
    billsIncluded: true,
    depositGbp: 300,
    contractLengthWeeks: 51,
    isFurnished: true,
    roomType: 'Ensuite',
    distanceToCampus: '12 mins walk to UCL Main Quad',
    amenities: ['24/7 Concierge', 'Roof Terrace with London skyline views', 'Private Gym', 'Soundproof Study Pods', 'Contents Insurance Included'],
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&auto=format&fit=crop&q=80'
    ],
    providerName: 'Chapter Living',
    isPlatformVerified: true,
    officialUrl: 'https://www.chapter-living.com/properties/kings-cross',
    availableFrom: '2025-09-01'
  },
  {
    id: 'acc-leeds-clarence',
    name: 'Unite Students - Clarence Dock Village',
    slug: 'unite-clarence-dock-leeds',
    city: 'Leeds',
    universityNearby: ['University of Leeds', 'Leeds Beckett University'],
    type: 'PBSA (Private Student Halls)',
    pricePerWeekGbp: 155,
    pricePerMonthGbp: 671,
    billsIncluded: true,
    depositGbp: 150,
    contractLengthWeeks: 44,
    isFurnished: true,
    roomType: 'Ensuite',
    distanceToCampus: '15 mins by free student shuttle / direct bus',
    amenities: ['Waterfront views', 'Free on-site gym', 'High-speed broadband', 'Launderette on site', 'Secure key fob entry'],
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=80'
    ],
    providerName: 'Unite Students',
    isPlatformVerified: true,
    officialUrl: 'https://www.unitestudents.com/leeds',
    availableFrom: '2025-09-12'
  }
];

export const CITIES: CityGuide[] = [
  {
    id: 'city-manchester',
    name: 'Manchester',
    region: 'North West England',
    image: 'https://images.unsplash.com/photo-1515586838455-8f8f940d6853?w=800&auto=format&fit=crop&q=80',
    avgRentGbpMonth: 750,
    avgLivingGbpMonth: 1050,
    topUniversities: ['University of Manchester', 'Manchester Metropolitan University', 'University of Salford'],
    indianCommunityResources: [
      'Curry Mile (Wilmslow Road, Rusholme) - over 70 Indian & South Asian restaurants and sweet shops',
      'Gita Bhavan Hindu Temple, Chorlton',
      'Manchester Sikh Temple, Victoria Park (Langar available daily)',
      'Indian Association Manchester (Cultural celebrations & Diwali Mela)'
    ],
    indianGroceries: ['Worldwide Foods (Rusholme)', 'Punjab Stores (Cheetham Hill)', 'Spice Land', 'Desi Superstore'],
    transportOverview: 'Bee Network (Buses £2 flat fare), Metrolink Tram network, and student term bus passes (£140/term).',
    airportsNearby: ['Manchester Airport (MAN) - Direct & 1-stop flights from Delhi, Mumbai, Bengaluru'],
    weatherOverview: 'Mild oceanic climate, frequent light rain; temperatures 3°C (Jan) to 20°C (July). Carry a waterproof jacket.',
    partTimeJobMarket: 'Vibrant hospitality, retail, warehouse logistics, campus ambassador roles, and football stadium matchday shifts.',
    studentSafetyScore: 8.8,
    popularAreas: ['Fallowfield', 'Rusholme', 'Oxford Road Corridor', 'Didsbury', 'Salford Quays']
  },
  {
    id: 'city-london',
    name: 'London',
    region: 'Greater London',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&auto=format&fit=crop&q=80',
    avgRentGbpMonth: 1250,
    avgLivingGbpMonth: 1650,
    topUniversities: ['Imperial College London', 'UCL', 'King’s College London', 'LSE', 'Queen Mary University of London'],
    indianCommunityResources: [
      'Southall (Little India) & Wembley - Indian street food, textiles, and festivals',
      'BAPS Shri Swaminarayan Mandir (Neasden Temple)',
      'High Commission of India, India House, Aldwych (Consular & student welfare)',
      'National Indian Students and Alumni Union (NISAU UK)'
    ],
    indianGroceries: ['Quality Foods (Southall & Wembley)', 'VB & Sons', 'Taj Stores (Brick Lane)', 'Spitalfields Asian Market'],
    transportOverview: 'TfL Underground (Tube), Overground, Buses (18+ Student Oyster Card gives 30% off travelcards). Daily fare caps apply.',
    airportsNearby: ['London Heathrow (LHR) - Multiple non-stop direct flights to DEL, BOM, BLR, HYD, MAA', 'Gatwick (LGW)', 'Stansted (STN)'],
    weatherOverview: 'Slightly warmer than the north; winter 4°C to 9°C, summer 18°C to 26°C.',
    partTimeJobMarket: 'Endless opportunities across retail, luxury hospitality, event stewarding, tutoring, FinTech internships.',
    studentSafetyScore: 8.5,
    popularAreas: ['Bloomsbury', 'Mile End', 'Stratford', 'Wembley Park', 'King’s Cross', 'Canary Wharf']
  },
  {
    id: 'city-leeds',
    name: 'Leeds',
    region: 'Yorkshire and the Humber',
    image: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=800&auto=format&fit=crop&q=80',
    avgRentGbpMonth: 620,
    avgLivingGbpMonth: 900,
    topUniversities: ['University of Leeds', 'Leeds Beckett University', 'Leeds Arts University'],
    indianCommunityResources: [
      'Leeds Hindu Temple (Burley)',
      'Gurdwara Guru Nanak Nishkam Sewak Jatha',
      'Indian Students Society Leeds (ISoc)'
    ],
    indianGroceries: ['CC Continental Supermarket', 'Abu Bakr Supermarket (Kirkstall)', 'Sing Kee Asian Mart'],
    transportOverview: 'FirstBus student term passes, 2 hours direct train to London Kings Cross.',
    airportsNearby: ['Leeds Bradford Airport (LBA)', 'Manchester Airport (MAN - 1 hour direct train)'],
    weatherOverview: 'Temperate northern climate, crisp autumns and sunny springs.',
    partTimeJobMarket: 'Major UK financial & legal hub outside London; excellent retail at Trinity Leeds and call center roles.',
    studentSafetyScore: 9.1,
    popularAreas: ['Hyde Park', 'Headingley', 'Woodhouse', 'City Centre']
  },
  {
    id: 'city-birmingham',
    name: 'Birmingham',
    region: 'West Midlands',
    image: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=800&auto=format&fit=crop&q=80',
    avgRentGbpMonth: 680,
    avgLivingGbpMonth: 950,
    topUniversities: ['University of Birmingham', 'Aston University', 'Birmingham City University'],
    indianCommunityResources: [
      'Balti Triangle (Sparkbrook/Ladypool Rd)',
      'Soho Road, Handsworth - massive Indian business & shopping district',
      'Guru Nanak Gurdwara Smethwick',
      'Balaji Temple, Tividale'
    ],
    indianGroceries: ['P & B Foods', 'Spices & More (Soho Rd)', 'Al-Halal & Indian Groceries'],
    transportOverview: 'West Midlands Railway (University station on campus), National Express West Midlands buses, West Midlands Metro.',
    airportsNearby: ['Birmingham Airport (BHX) - Direct & 1-stop flights via Emirates, Qatar, Air India'],
    weatherOverview: 'Central UK temperate climate; easy access to both north and south.',
    partTimeJobMarket: 'Booming student employment at Bullring shopping centre, Commonwealth legacy sports venues, logistics.',
    studentSafetyScore: 8.7,
    popularAreas: ['Selly Oak', 'Edgbaston', 'Harborne', 'City Centre Digbeth']
  },
  {
    id: 'city-edinburgh',
    name: 'Edinburgh',
    region: 'Scotland',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop&q=80',
    avgRentGbpMonth: 780,
    avgLivingGbpMonth: 1100,
    topUniversities: ['University of Edinburgh', 'Heriot-Watt University', 'Edinburgh Napier University'],
    indianCommunityResources: [
      'Edinburgh Hindu Mandir and Cultural Centre (Leith)',
      'Edinburgh Gurdwara (Mill Lane)',
      'Indian Association of Scotland'
    ],
    indianGroceries: ['Maqbool’s Supermarket (Newington)', 'Bismillah Food Store', 'Spice of Asia'],
    transportOverview: 'Lothian Buses (tap on tap off contactless £2.00 capped daily), Edinburgh Trams connect airport to city center.',
    airportsNearby: ['Edinburgh Airport (EDI)'],
    weatherOverview: 'Brisk, windy, historic and picturesque; winter 1°C to 7°C, summer 14°C to 19°C.',
    partTimeJobMarket: 'Massive tourism & festival economy (Edinburgh Fringe), hospitality, university research assistantships.',
    studentSafetyScore: 9.3,
    popularAreas: ['Newington', 'Marchmont', 'Bruntsfield', 'Fountainbridge', 'Southside']
  }
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Review University Conditional Offer letter',
    description: 'Check specific conditions (degree final certificate, official transcripts, and English requirement verification).',
    stage: 'offer_received',
    completed: true,
    dueDate: '2025-03-01',
    priority: 'high',
    category: 'academic'
  },
  {
    id: 'task-2',
    title: 'Pay University Tuition Deposit',
    description: 'Transfer required deposit (£2,000–£4,000 depending on university) via Convera/Flywire to secure your seat.',
    stage: 'offer_received',
    completed: true,
    dueDate: '2025-04-15',
    priority: 'high',
    category: 'financial'
  },
  {
    id: 'task-3',
    title: 'Submit CAS Request Form & Pre-CAS Documents',
    description: 'Upload passport bio-page, loan sanction letter / bank statement showing 28-day holding period to university portal.',
    stage: 'cas_preparation',
    completed: false,
    dueDate: '2025-05-10',
    priority: 'high',
    category: 'academic'
  },
  {
    id: 'task-4',
    title: 'Verify 28-Day Financial Rule on Bank Account',
    description: 'Ensure living cost (£1,136/mo Outside London or £1,483/mo Inside London for 9 months) + remaining tuition is untouched for 28 consecutive days.',
    stage: 'visa_preparation',
    completed: false,
    dueDate: '2025-06-01',
    priority: 'high',
    category: 'financial',
    govUkLink: 'https://www.gov.uk/student-visa/money'
  },
  {
    id: 'task-5',
    title: 'Book Tuberculosis (TB) Test at Approved IOM/Apollo Clinic',
    description: 'Tuberculosis test certificate from UKVI-approved clinic in India is mandatory for visa application (valid 6 months).',
    stage: 'visa_preparation',
    completed: false,
    dueDate: '2025-06-15',
    priority: 'medium',
    category: 'visa',
    govUkLink: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk'
  },
  {
    id: 'task-6',
    title: 'Reserve Student Accommodation with Free Cancellation',
    description: 'Book room in university halls or PBSA (Vita, iQ, Unite) early to lock in affordable rates before summer rush.',
    stage: 'find_accommodation',
    completed: false,
    dueDate: '2025-06-30',
    priority: 'high',
    category: 'settlement'
  },
  {
    id: 'task-7',
    title: 'Complete Online Student Visa Application (GOV.UK)',
    description: 'Fill official online visa form, pay Visa Fee (£490) and Immigration Health Surcharge (IHS £776/year).',
    stage: 'visa_preparation',
    completed: false,
    dueDate: '2025-07-15',
    priority: 'high',
    category: 'visa',
    govUkLink: 'https://www.gov.uk/student-visa/apply'
  },
  {
    id: 'task-8',
    title: 'Book VFS Global Biometrics Appointment in India',
    description: 'Book biometrics appointment at VFS Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Jalandhar, or Kolkata.',
    stage: 'visa_submitted',
    completed: false,
    dueDate: '2025-07-20',
    priority: 'high',
    category: 'visa'
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'art-visa-guide',
    title: 'UK Student Visa (2025/2026): Step-by-Step Guide for Indian Students',
    slug: 'uk-student-visa-guide-indian-students',
    category: 'Visa & Immigration',
    author: 'UK Student Journey Immigration Research Team',
    readingTimeMin: 8,
    publishedDate: '2025-01-10',
    lastReviewedDate: '2025-02-15',
    officialSource: {
      name: 'UK Visas and Immigration (GOV.UK)',
      url: 'https://www.gov.uk/student-visa',
      lastChecked: '2025-02-15'
    },
    summary: 'Everything an Indian student needs to know about CAS, 28-day financial requirements, TB testing, IHS healthcare surcharge, and biometric appointments.',
    content: [
      'The UK Student Visa (formerly Tier 4) operates on a points-based immigration system. You need 70 points: 50 points for Confirmation of Acceptance for Studies (CAS), 10 points for Financial Requirement, and 10 points for English Language competence.',
      'Key Financial Requirements: If studying in London, you must show £1,483 per month (up to 9 months = £13,347) plus remaining unpaid tuition fees. If studying outside London, you must show £1,136 per month (up to 9 months = £10,224) plus unpaid tuition.',
      'The 28-Day Rule: Your bank funds (savings account, fixed deposit with immediate withdrawal, or education loan letter) must not drop below the minimum required amount for even a single day during a 28-day consecutive period ending no more than 31 days before your visa application date.',
      'Immigration Health Surcharge (IHS): As a student, you pay £776 per year of your visa duration upfront during the online application, granting full NHS healthcare access during your UK stay.',
      'eVisa Transition: UKVI is phasing out physical BRP (Biometric Residence Permit) cards in favor of digital eVisas accessed via the "View and Prove" UKVI service.'
    ],
    isImportantGuide: true
  },
  {
    id: 'art-first-72-hours',
    title: 'Your First 72 Hours in the UK: Arrival, SIM, Airport Transit & Food',
    slug: 'first-72-hours-in-uk-guide',
    category: 'Arrival & Setup',
    author: 'Aditi Mukhopadhyay (Alumni & Senior Advisor)',
    readingTimeMin: 6,
    publishedDate: '2025-01-05',
    lastReviewedDate: '2025-02-10',
    summary: 'A stress-free checklist for what to do from the moment your flight touches down at Heathrow/Manchester to your first night in student accommodation.',
    content: [
      '1. Border Control: Have your Passport, Visa sticker (or eVisa share code printout), CAS statement, Accommodation confirmation, and TB certificate in your hand luggage. Non-EU/Indian passport holders use standard border queues (or eGates if eligible).',
      '2. Mobile Connectivity: You can activate an eSIM before flying (e.g. giffgaff, Lyca, VOXI) or pop in a free SIM card at the airport so your parents receive your safe arrival message immediately.',
      '3. Airport Transit: Book your National Express coach or National Rail train tickets in advance for huge discounts. If taking luggage, consider an airport student pick-up service organized by your university.',
      '4. Food & Essentials: Supermarkets like Tesco, Sainsbury’s, Lidl, and Aldi are open till 10 PM. Grab basic ready-to-eat meals, bread, milk, and bottled water for your first evening.'
    ],
    isImportantGuide: true
  },
  {
    id: 'art-bank-account',
    title: 'How to Open a UK Student Bank Account: Digital vs High-Street',
    slug: 'uk-student-bank-account-guide',
    category: 'Finance & Budget',
    author: 'Financial Advisory Desk',
    readingTimeMin: 5,
    publishedDate: '2025-01-12',
    lastReviewedDate: '2025-02-12',
    officialSource: {
      name: 'UKCISA (UK Council for International Student Affairs)',
      url: 'https://www.ukcisa.org.uk/Information--Advice/Living-in-the-UK/Opening-a-bank-account',
      lastChecked: '2025-02-12'
    },
    summary: 'Comparison of app-based digital banks (Monzo, Revolut) vs traditional high-street banks (HSBC, Lloyds, Barclays) with exact document checklists.',
    content: [
      'Digital Banks (Monzo, Revolut, Chase UK): Can be opened within 15 minutes of arriving in your UK accommodation using your passport bio-page and UK address. Excellent for zero-fee foreign exchange, bill splitting, and instant spending analytics.',
      'High-Street Banks (HSBC UK, Lloyds, Barclays, NatWest): Require an official University Bank Letter (downloadable from your student portal after in-person enrollment) confirming your UK term-time address and home address in India.',
      'Recommended Strategy: Open Monzo/Revolut on Day 1 for immediate grocery shopping and transport, then open an HSBC/Lloyds account once in-person university registration is complete.'
    ],
    isImportantGuide: true
  },
  {
    id: 'art-part-time-work',
    title: 'Working Part-Time in the UK: 20 Hours Rule, Tax, National Insurance & Finding Jobs',
    slug: 'working-part-time-uk-student-visa-rules',
    category: 'Careers & Work',
    author: 'UK Student Journey Careers Team',
    readingTimeMin: 7,
    publishedDate: '2025-01-18',
    lastReviewedDate: '2025-02-14',
    officialSource: {
      name: 'GOV.UK Student Visa Work Conditions',
      url: 'https://www.gov.uk/student-visa',
      lastChecked: '2025-02-14'
    },
    summary: 'Official rules on permitted student work hours (20h/wk in term time, full time in vacations), National Minimum Wage rates (£11.44/hr for 21+), NI number, and resume formatting.',
    content: [
      'Term-Time Restrictions: Degree-level international students on a Student Visa can work up to 20 hours per week maximum during official university term dates. Working even 20.5 hours is a breach of immigration conditions.',
      'Vacation Periods: You can work full-time (up to 40+ hours/week) during official university vacation periods (Christmas, Easter, Summer) as published on your university academic calendar.',
      'National Minimum Wage: The National Living Wage is £11.44 per hour (for aged 21+) and £8.60 (for aged 18-20). Most student campus and retail jobs pay between £11.50 and £14.00/hour.',
      'Prohibited Work: You CANNOT be self-employed (e.g. freelance consulting, Deliveroo/UberEats driver on self-employed contracts), professional sports person, or entertainer.'
    ],
    isImportantGuide: true
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq-1',
    question: 'How much funds do I need to show for my UK Student Visa from India?',
    answer: 'You must show: (1) Remaining unpaid tuition fees as stated on your CAS, PLUS (2) Living expenses for 9 months. If studying in London: £1,483/month × 9 = £13,347. If studying outside London: £1,136/month × 9 = £10,224. These funds must be held continuously for at least 28 consecutive days in your account or your parents’ account.',
    category: 'Visa',
    officialSource: 'https://www.gov.uk/student-visa/money',
    lastReviewed: '2025-02-15'
  },
  {
    id: 'faq-2',
    question: 'Can I use an education loan sanction letter for the 28-day visa requirement?',
    answer: 'Yes! An education loan from a nationalized or recognized commercial bank in India (e.g., SBI, HDFC Credila, Axis Bank, Bank of Baroda, ICICI, Avanse) is accepted without the 28-day holding requirement, provided the loan letter clearly confirms an unconditional sanctioned loan in your name for study in the UK.',
    category: 'Finances',
    officialSource: 'https://www.gov.uk/student-visa/money',
    lastReviewed: '2025-02-15'
  },
  {
    id: 'faq-3',
    question: 'What is a CAS (Confirmation of Acceptance for Studies)?',
    answer: 'A CAS is a unique 14-digit electronic reference number generated by your UK university sponsor through the UKVI Sponsor Management System. It contains your personal details, course details, tuition fees paid, and the qualifications used to assess your offer. You cannot submit your student visa without an official CAS.',
    category: 'CAS',
    officialSource: 'https://www.gov.uk/student-visa',
    lastReviewed: '2025-02-10'
  },
  {
    id: 'faq-4',
    question: 'How many hours can I work while studying in the UK on a Student Visa?',
    answer: 'Degree-level students (Bachelors/Masters/PhD) can work up to 20 hours per week during official term time, and full-time (up to 40 hours) during official university vacation periods. You must strictly avoid exceeding 20 hours in term time, and you cannot be self-employed.',
    category: 'Part-time Work',
    officialSource: 'https://www.gov.uk/student-visa',
    lastReviewed: '2025-02-14'
  },
  {
    id: 'faq-5',
    question: 'What is the Graduate Route (PSW – Post-Study Work) Visa?',
    answer: 'The Graduate Route allows international students who successfully complete an eligible undergraduate or master’s degree in the UK to stay and work (or look for work) at any skill level for 2 years (3 years for PhD graduates). No company sponsorship is required for this visa.',
    category: 'Visa',
    officialSource: 'https://www.gov.uk/graduate-visa',
    lastReviewed: '2025-02-15'
  },
  {
    id: 'faq-6',
    question: 'How do I avoid student accommodation scams in the UK?',
    answer: 'Never transfer money via Western Union, crypto, or direct personal bank transfer before viewing or verifying a property. Stick to ANUK-accredited PBSA providers (like Vita, iQ, Unite, Chapter) or verified university halls. Always request a written tenancy agreement and ensure your deposit is protected in a UK Government-approved Tenancy Deposit Scheme (TDS/DPS).',
    category: 'Accommodation',
    officialSource: 'https://www.gov.uk/tenancy-deposit-protection',
    lastReviewed: '2025-02-10'
  }
];

export const JOBS: JobListing[] = [
  {
    id: 'job-1',
    title: 'Student Ambassador (Admissions & Campus Tours)',
    company: 'University of Manchester Student Union',
    city: 'Manchester',
    category: 'Campus Job',
    payPerHourGbp: 12.50,
    hoursPerWeek: '6 to 12 hours (Flexible around lectures)',
    jobType: 'Campus',
    isVisaCompliant20h: true,
    postedDate: '2025-02-10',
    description: 'Represent the university at open days, guide prospective Indian & international students, assist at registration fairs.',
    requirements: ['Enrolled full-time student', 'Friendly communication skills', 'Reliable and punctual'],
    applyUrl: 'https://manchester.ac.uk/careers/students'
  },
  {
    id: 'job-2',
    title: 'Customer Assistant (Evenings & Weekends)',
    company: "Marks & Spencer (M&S Food)",
    city: 'Manchester',
    category: 'Retail',
    payPerHourGbp: 12.00,
    hoursPerWeek: '12 to 16 hours',
    jobType: 'Part-Time',
    isVisaCompliant20h: true,
    postedDate: '2025-02-12',
    description: 'Stock management, customer checkout assistance, friendly service in bustling city center store.',
    requirements: ['Eligible to work 20h in UK', 'Customer service mindset', 'Team player'],
    applyUrl: 'https://jobs.marksandspencer.com'
  },
  {
    id: 'job-3',
    title: 'Barista & Cafe Front of House',
    company: 'Caffè Nero (Oxford Road)',
    city: 'Manchester',
    category: 'Hospitality',
    payPerHourGbp: 11.75,
    hoursPerWeek: '10 to 15 hours',
    jobType: 'Part-Time',
    isVisaCompliant20h: true,
    postedDate: '2025-02-14',
    description: 'Crafting artisan coffees, maintaining clean cafe environment, welcoming students and faculty.',
    requirements: ['Good English fluency', 'Enthusiastic attitude', 'Barista training provided'],
    applyUrl: 'https://caffenero.com/uk/careers'
  },
  {
    id: 'job-4',
    title: 'Library Information Desk Assistant',
    company: 'UCL Library Services',
    city: 'London',
    category: 'Campus Job',
    payPerHourGbp: 13.45,
    hoursPerWeek: '8 to 12 hours',
    jobType: 'Campus',
    isVisaCompliant20h: true,
    postedDate: '2025-02-11',
    description: 'Help students locate books, check out media items, answer basic IT and printing queries in main library.',
    requirements: ['Current UCL student', 'Basic digital literacy', 'Patient communicator'],
    applyUrl: 'https://ucl.ac.uk/careers'
  }
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    userId: 'user-post-1',
    userName: 'Aarav Patel (Ahmedabad)',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    userCity: 'Manchester bound',
    category: 'September 2025',
    title: 'Anyone travelling from Delhi to Manchester on Sept 10th for UoM?',
    content: 'Hi everyone! Got my CAS yesterday for MSc Data Science at Manchester. Looking for batchmates flying from Delhi to MAN on Sept 10/11th to travel together and share an airport cab. Let’s connect!',
    likes: 18,
    createdAt: '2025-02-14T14:30:00Z',
    commentsCount: 3,
    comments: [
      {
        id: 'c-1',
        userId: 'user-student-1',
        userName: 'Rahul Sharma',
        content: 'Hey Aarav! I am also taking the Virgin Atlantic/Air India flight on Sept 10 from Delhi! Sending you a message.',
        createdAt: '2025-02-14T15:00:00Z'
      },
      {
        id: 'c-2',
        userId: 'user-c-2',
        userName: 'Simran Kaur',
        content: 'Have you guys booked Vita or iQ? I am looking for flatmates at Vita Circle Square!',
        createdAt: '2025-02-14T16:20:00Z'
      }
    ]
  },
  {
    id: 'post-2',
    userId: 'user-post-2',
    userName: 'Priya Sundaram (Chennai)',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    userCity: 'Leeds',
    category: 'Visa Q&A',
    title: 'VFS Chennai student visa processing timeline update (Took 9 working days)',
    content: 'Sharing for anyone anxious about visa decisions: Attended biometrics at VFS Chennai on Jan 28. Standard service. Got the decision email and passport dispatch on Feb 9! All smooth.',
    likes: 34,
    createdAt: '2025-02-10T11:15:00Z',
    commentsCount: 4,
    comments: [
      {
        id: 'c-3',
        userId: 'user-c-3',
        userName: 'Vikram Mehta',
        content: 'Did you use loan sanction letter or 28 days bank statement?',
        createdAt: '2025-02-10T12:00:00Z'
      },
      {
        id: 'c-4',
        userId: 'user-post-2',
        userName: 'Priya Sundaram',
        content: 'I used HDFC Credila loan sanction letter along with TB certificate and CAS.',
        createdAt: '2025-02-10T12:30:00Z'
      }
    ]
  }
];

export const INITIAL_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: 'TICK-8841',
    userId: 'user-student-1',
    userName: 'Rahul Sharma',
    userEmail: 'rahul.sharma@example.com',
    subject: 'Clarification on Manchester CAS deposit payment receipt update',
    category: 'CAS',
    priority: 'high',
    status: 'In Progress',
    journeyStage: 'cas_preparation',
    createdAt: '2025-02-12T09:30:00Z',
    updatedAt: '2025-02-13T14:10:00Z',
    assignedTo: 'Dr. Neha Verma (Advisor)',
    messages: [
      {
        id: 'm-1',
        senderId: 'user-student-1',
        senderName: 'Rahul Sharma',
        senderRole: 'student',
        text: 'Hello Dr. Neha, I transferred my £2,000 tuition deposit via Convera 3 days ago. How long does the University of Manchester typically take to issue the Pre-CAS questionnaire?',
        timestamp: '2025-02-12T09:30:00Z'
      },
      {
        id: 'm-2',
        senderId: 'user-advisor-1',
        senderName: 'Dr. Neha Verma',
        senderRole: 'advisor',
        text: 'Hi Rahul! Convera payments usually reconcile within 4 to 5 working days. Once confirmed, the Manchester admissions team will trigger the CAS shield verification link on your self-service portal. I have flagged your profile in our system as well.',
        timestamp: '2025-02-13T14:10:00Z'
      }
    ]
  }
];

export const INITIAL_DOCUMENTS = [
  {
    id: 'doc-1',
    userId: 'user-student-1',
    name: 'Indian_Passport_Bio_Page_RahulSharma.pdf',
    category: 'Identity' as const,
    fileSize: '1.4 MB',
    fileType: 'PDF',
    uploadDate: '2025-01-20',
    expiryDate: '2032-05-14',
    verificationStatus: 'verified' as const,
    notes: 'Primary passport. Valid for 7+ years.',
    isPrivate: true
  },
  {
    id: 'doc-2',
    userId: 'user-student-1',
    name: 'BTech_Degree_Transcripts_Consolidated.pdf',
    category: 'Academic' as const,
    fileSize: '3.8 MB',
    fileType: 'PDF',
    uploadDate: '2025-01-22',
    verificationStatus: 'verified' as const,
    notes: '8.4 CGPA verified against original university stamps.',
    isPrivate: true
  },
  {
    id: 'doc-3',
    userId: 'user-student-1',
    name: 'IELTS_Academic_TRF_Scorecard.pdf',
    category: 'English' as const,
    fileSize: '890 KB',
    fileType: 'PDF',
    uploadDate: '2025-01-25',
    expiryDate: '2026-11-20',
    verificationStatus: 'verified' as const,
    notes: 'Overall Band 7.5 (TRF Number: 24IN083920SHAR)',
    isPrivate: true
  },
  {
    id: 'doc-4',
    userId: 'user-student-1',
    name: 'Univ_Manchester_Offer_Letter_Conditional.pdf',
    category: 'University' as const,
    fileSize: '1.1 MB',
    fileType: 'PDF',
    uploadDate: '2025-02-02',
    verificationStatus: 'verified' as const,
    notes: 'Conditional offer for MSc Advanced Computer Science 2025.',
    isPrivate: true
  },
  {
    id: 'doc-5',
    userId: 'user-student-1',
    name: 'Education_Loan_Sanction_Letter_AxisBank.pdf',
    category: 'Financial' as const,
    fileSize: '2.2 MB',
    fileType: 'PDF',
    uploadDate: '2025-02-10',
    verificationStatus: 'pending' as const,
    notes: 'Loan sanction for ₹35,00,000 for UK Master studies.',
    isPrivate: true
  }
];

export const SIM_PROVIDERS = [
  {
    name: 'giffgaff',
    network: 'O2 Network (99% UK 5G/4G coverage)',
    planName: 'Monthly Rolling Golden Plan',
    costPerMonthGbp: 10,
    dataGb: '20 GB (5G included)',
    callsAndTexts: 'Unlimited UK Calls & Texts',
    eSimSupported: true,
    freeSimToIndia: true,
    euRoaming: '5 GB EU roaming included',
    keyBenefit: 'Order free physical SIM to India or download eSIM before departure. No contract lock-in.',
    officialUrl: 'https://www.giffgaff.com'
  },
  {
    name: 'VOXI (by Vodafone)',
    network: 'Vodafone 5G Network',
    planName: 'Unlimited Social Media Plan',
    costPerMonthGbp: 12,
    dataGb: '25 GB + Unlimited Social Media (WhatsApp, Insta, TikTok, Facebook)',
    callsAndTexts: 'Unlimited UK Calls & Texts',
    eSimSupported: true,
    freeSimToIndia: false,
    euRoaming: 'Available with £2 pass',
    keyBenefit: 'Using WhatsApp, Instagram, Snapchat does NOT eat your 25 GB allowance. Ideal for students.',
    officialUrl: 'https://www.voxi.co.uk'
  },
  {
    name: 'Smarty (by Three UK)',
    network: 'Three 5G Network',
    planName: 'Best Value Data Plan',
    costPerMonthGbp: 10,
    dataGb: '40 GB High Speed',
    callsAndTexts: 'Unlimited UK Calls & Texts',
    eSimSupported: true,
    freeSimToIndia: false,
    euRoaming: '12 GB EU roaming included',
    keyBenefit: 'Exceptional data-per-pound value with 30-day flexibility.',
    officialUrl: 'https://smarty.co.uk'
  },
  {
    name: 'Lyca Mobile UK',
    network: 'EE Network',
    planName: 'India International Calling Plan',
    costPerMonthGbp: 10,
    dataGb: '15 GB 5G Data',
    callsAndTexts: 'Unlimited UK + 100 Free Mins to India',
    eSimSupported: true,
    freeSimToIndia: false,
    euRoaming: 'Included',
    keyBenefit: 'Direct calling minutes to landlines & mobiles in India without third-party apps.',
    officialUrl: 'https://www.lycamobile.co.uk'
  }
];

export const BANK_PROVIDERS = [
  {
    name: 'Monzo Bank (App-based UK Licensed Bank)',
    type: 'Digital Neobank',
    setupTime: '15 minutes on smartphone app upon landing in UK',
    docsRequired: 'Passport, UK address (even student accommodation), short selfie video.',
    features: ['Instant Apple Pay / Google Pay', 'Zero international transaction fee', 'Salary deposits & part-time wage direct pay', 'Instant bill splitting with flatmates'],
    isFscsProtected: true,
    officialUrl: 'https://monzo.com',
    recommendedFor: 'Instant account on Day 1 without waiting for university proof letter.'
  },
  {
    name: 'Revolut (Global Digital Multi-Currency)',
    type: 'Digital Money Account',
    setupTime: '10 minutes online',
    docsRequired: 'Passport & UK mobile number.',
    features: ['Hold GBP and INR simultaneously', 'Super-fast bank transfers to India', 'Virtual single-use disposable debit cards for scam safety'],
    isFscsProtected: false,
    officialUrl: 'https://www.revolut.com',
    recommendedFor: 'Easy international transfers from parents in India.'
  },
  {
    name: 'HSBC UK (High-Street International Student Account)',
    type: 'Traditional High-Street Bank',
    setupTime: '2 to 5 days (Online + In-branch verification)',
    docsRequired: 'Passport, Visa / eVisa, Official University Bank Letter confirming UK address.',
    features: ['Physical branches in every university town', 'Global transfers linked with HSBC India', 'Contactless Visa debit card', 'Overdraft facilities where eligible'],
    isFscsProtected: true,
    officialUrl: 'https://www.hsbc.co.uk/international/student-bank-account/',
    recommendedFor: 'Building formal UK credit history and traditional banking presence.'
  },
  {
    name: 'Lloyds Bank (Classic Student Account)',
    type: 'Traditional High-Street Bank',
    setupTime: '3 to 5 days',
    docsRequired: 'Passport, Biometric visa status, University enrollment letter.',
    features: ['Free everyday banking', 'Save the Change round-ups', 'Extensive ATM network across UK'],
    isFscsProtected: true,
    officialUrl: 'https://www.lloydsbank.com',
    recommendedFor: 'Reliable UK banking with strong branch support.'
  }
];
