export type UserRole = 'student' | 'advisor' | 'admin';

export type JourneyStageId = 
  | 'explore'
  | 'choose_course'
  | 'choose_university'
  | 'prepare_application'
  | 'application_submitted'
  | 'offer_received'
  | 'cas_preparation'
  | 'visa_preparation'
  | 'visa_submitted'
  | 'visa_approved'
  | 'prepare_travel'
  | 'arriving_uk'
  | 'find_accommodation'
  | 'uk_essentials'
  | 'start_university'
  | 'settling_in'
  | 'part_time_work'
  | 'career_prep';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  city?: string;
  phone?: string;
  whatsapp?: string;
  assignedAdvisorId?: string;
  assignedAdvisorName?: string;
  createdAt: string;
}

export interface StudentProfile {
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  indianCity: string;
  indianState: string;
  dob?: string;
  gender?: string;
  
  // Academic
  highestQualification: string;
  tenthPercentage?: string;
  twelfthPercentage?: string;
  bachelorsDegree?: string;
  bachelorsPercentage?: string;
  mastersDegree?: string;
  graduationYear?: string;
  backlogs?: string;
  gapYears?: string;
  workExperienceYears?: string;
  
  // English Test
  englishTest: 'IELTS' | 'PTE' | 'TOEFL' | 'Duolingo' | 'MOI' | 'Not Taken Yet';
  overallScore?: string;
  readingScore?: string;
  writingScore?: string;
  listeningScore?: string;
  speakingScore?: string;
  testDate?: string;
  
  // Preferences
  studyLevel: 'Undergraduate' | 'Postgraduate' | 'PhD' | 'Foundation' | 'Pre-Masters';
  preferredFields: string[];
  intake: 'September 2025' | 'January 2026' | 'September 2026' | 'January 2027';
  budgetRange: 'Under ₹20 lakh' | '₹20–30 lakh' | '₹30–40 lakh' | '₹40–50 lakh' | '₹50 lakh+';
  fundingSource: 'Family funded' | 'Education loan' | 'Savings' | 'Scholarship' | 'Mixed';
  preferredCities: string[];
  
  // Journey state
  currentStage: JourneyStageId;
  targetCourse?: string;
  targetUniversity?: string;
  courseStartDate?: string;
  flightDate?: string;
  casNumber?: string;
  visaVignetteExpiry?: string;
  isSettled?: boolean;
  completionScore: number;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  stage: JourneyStageId;
  completed: boolean;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  category: 'academic' | 'visa' | 'financial' | 'travel' | 'settlement';
  govUkLink?: string;
}

export interface University {
  id: string;
  name: string;
  slug: string;
  city: string;
  region: string;
  country: string;
  logo: string;
  image: string;
  rankingUk: number;
  rankingWorld?: number;
  russellGroup: boolean;
  avgTuitionGbp: number;
  avgLivingCostGbp: number;
  popularSubjects: string[];
  ieltsMin: number;
  website: string;
  established: number;
  internationalStudentsPercent: number;
  description: string;
  campusType: 'City Campus' | 'Campus University' | 'Collegiate';
  studentSatisfactionRating?: number;
}

export interface Course {
  id: string;
  universityId: string;
  universityName: string;
  universityLogo: string;
  city: string;
  title: string;
  slug: string;
  level: 'Undergraduate' | 'Postgraduate' | 'PhD' | 'Foundation';
  subject: string;
  durationMonths: number;
  tuitionFeeGbp: number;
  intakes: string[];
  ieltsRequirement: {
    overall: number;
    subscoreMin: number;
  };
  academicRequirement: string;
  hasPlacementOption: boolean;
  scholarshipAvailable: boolean;
  overview: string;
  modules: string[];
  careerOutcomes: string[];
  applicationDeadline: string;
  officialUrl: string;
}

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  universityId: string;
  universityName: string;
  intake: string;
  appliedDate: string;
  status: 
    | 'Planning'
    | 'Ready to Apply'
    | 'Submitted'
    | 'Under Review'
    | 'Interview'
    | 'Conditional Offer'
    | 'Unconditional Offer'
    | 'Offer Accepted'
    | 'Deposit Paid'
    | 'CAS Requested'
    | 'CAS Received'
    | 'Rejected'
    | 'Withdrawn';
  offerConditions?: string[];
  depositAmountGbp?: number;
  depositDeadline?: string;
  casNumber?: string;
  casIssueDate?: string;
  notes?: string;
}

export interface VaultDocument {
  id: string;
  userId: string;
  name: string;
  category: 'Identity' | 'Academic' | 'English' | 'University' | 'Financial' | 'Travel' | 'Visa';
  fileSize: string;
  fileType: string;
  uploadDate: string;
  expiryDate?: string;
  verificationStatus: 'verified' | 'pending' | 'action_required';
  notes?: string;
  isPrivate: boolean;
  downloadUrl?: string;
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  universityId?: string;
  universityName?: string;
  amountGbp: number;
  amountDescription: string;
  level: 'Undergraduate' | 'Postgraduate' | 'All';
  eligibility: string;
  nationalityAllowed: string[];
  deadline: string;
  isExpired: boolean;
  officialUrl: string;
  criteria: string[];
  applicationProcess: string;
}

export interface AccommodationListing {
  id: string;
  name: string;
  slug: string;
  city: string;
  universityNearby: string[];
  type: 'University Halls' | 'PBSA (Private Student Halls)' | 'Shared House' | 'Private Studio';
  pricePerWeekGbp: number;
  pricePerMonthGbp: number;
  billsIncluded: boolean;
  depositGbp: number;
  contractLengthWeeks: number;
  isFurnished: boolean;
  roomType: 'Ensuite' | 'Studio' | 'Non-Ensuite Shared' | '1-Bed Flat';
  distanceToCampus: string;
  amenities: string[];
  images: string[];
  providerName: string;
  isPlatformVerified: boolean;
  officialUrl: string;
  availableFrom: string;
}

export interface CityGuide {
  id: string;
  name: string;
  region: string;
  image: string;
  avgRentGbpMonth: number;
  avgLivingGbpMonth: number;
  topUniversities: string[];
  indianCommunityResources: string[];
  indianGroceries: string[];
  transportOverview: string;
  airportsNearby: string[];
  weatherOverview: string;
  partTimeJobMarket: string;
  studentSafetyScore: number;
  popularAreas: string[];
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  city: string;
  category: 'Hospitality' | 'Retail' | 'Customer Service' | 'Warehouse' | 'Campus Job' | 'Internship' | 'Admin';
  payPerHourGbp: number;
  hoursPerWeek: string;
  jobType: 'Part-Time' | 'Casual' | 'Campus' | 'Seasonal';
  isVisaCompliant20h: boolean;
  postedDate: string;
  description: string;
  requirements: string[];
  applyUrl: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  subject: string;
  category: 'University' | 'Application' | 'CAS' | 'Visa' | 'Accommodation' | 'Finance' | 'Travel' | 'UK Setup' | 'Technical' | 'General';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'Open' | 'Assigned' | 'In Progress' | 'Waiting for Student' | 'Resolved' | 'Closed';
  journeyStage?: JourneyStageId;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  messages: {
    id: string;
    senderId: string;
    senderName: string;
    senderRole: UserRole;
    text: string;
    timestamp: string;
    attachmentName?: string;
  }[];
}

export type Accommodation = AccommodationListing;
export type City = CityGuide;

export interface PackingItem {
  id: string;
  category: 'Documents & Hand Luggage' | 'Clothing & Winter Wear' | 'Kitchen & Spices' | 'Electronics & Adapters' | 'Medicines & First Aid' | 'Toiletries';
  item: string;
  essential: boolean;
  packed: boolean;
  notes?: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userCity?: string;
  category: 'September 2025' | 'January 2026' | 'London' | 'Manchester' | 'Birmingham' | 'Leeds' | 'Visa Q&A' | 'Accommodation' | 'General';
  title: string;
  content: string;
  likes: number;
  likedByCurrentUser?: boolean;
  createdAt: string;
  commentsCount: number;
  comments: {
    id: string;
    userId: string;
    userName: string;
    content: string;
    createdAt: string;
  }[];
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: 'Visa & Immigration' | 'Finance & Budget' | 'Accommodation' | 'Arrival & Setup' | 'Careers & Work' | 'University Prep';
  author: string;
  readingTimeMin: number;
  publishedDate: string;
  lastReviewedDate: string;
  officialSource?: {
    name: string;
    url: string;
    lastChecked: string;
  };
  summary: string;
  content: string[];
  isImportantGuide: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'Visa' | 'Finances' | 'CAS' | 'Accommodation' | 'Travel' | 'Part-time Work' | 'Banking & SIM';
  officialSource?: string;
  lastReviewed: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'deadline' | 'cas' | 'visa' | 'task' | 'ticket' | 'community' | 'system';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface SavedItems {
  courseIds: string[];
  universityIds: string[];
  scholarshipIds: string[];
  accommodationIds: string[];
  jobIds: string[];
  articleIds: string[];
}
