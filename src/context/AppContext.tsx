import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  User, UserRole, StudentProfile, JourneyStageId, TaskItem, 
  University, Course, Scholarship, AccommodationListing, 
  CityGuide, JobListing, Article, FAQ, SupportTicket, 
  CommunityPost, VaultDocument, NotificationItem, SavedItems 
} from '../types';
import { 
  DEMO_USERS, INITIAL_STUDENT_PROFILE, UNIVERSITIES, 
  COURSES, SCHOLARSHIPS, ACCOMMODATIONS, CITIES, 
  INITIAL_TASKS, ARTICLES, FAQS, JOBS, COMMUNITY_POSTS, 
  INITIAL_SUPPORT_TICKETS, INITIAL_DOCUMENTS 
} from '../data/seedData';

export type ActiveView = 
  | 'landing'
  | 'onboarding'
  | 'dashboard'
  | 'journey'
  | 'universities'
  | 'university_detail'
  | 'courses'
  | 'course_detail'
  | 'compare'
  | 'quiz_course'
  | 'quiz_city'
  | 'applications'
  | 'visa_hub'
  | 'document_vault'
  | 'budget'
  | 'scholarships'
  | 'accommodation'
  | 'cities'
  | 'city_detail'
  | 'travel_arrival'
  | 'uk_setup'
  | 'jobs'
  | 'cv_builder'
  | 'community'
  | 'support'
  | 'profile'
  | 'knowledge_hub'
  | 'faq'
  | 'emergency'
  | 'admin'
  | 'advisor';

export interface CVData {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  location: string;
  summary: string;
  education: {
    institution: string;
    degree: string;
    score: string;
    dates: string;
    highlights: string;
  }[];
  experience: {
    role: string;
    company: string;
    dates: string;
    location: string;
    bullets: string[];
  }[];
  skills: {
    category: string;
    items: string;
  }[];
  projects: {
    title: string;
    tech: string;
    description: string;
  }[];
}

interface AppContextType {
  // User & Role
  currentUser: User;
  currentRole: UserRole;
  switchRole: (role: UserRole) => void;
  studentProfile: StudentProfile;
  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  
  // Navigation & View
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  selectedUniversitySlug: string | null;
  setSelectedUniversitySlug: (slug: string | null) => void;
  selectedCourseSlug: string | null;
  setSelectedCourseSlug: (slug: string | null) => void;
  selectedCityId: string | null;
  setSelectedCityId: (id: string | null) => void;
  
  // Currency
  currency: 'GBP' | 'INR';
  setCurrency: (c: 'GBP' | 'INR') => void;
  exchangeRateGbpToInr: number;
  formatCurrency: (amountInGbp: number) => string;
  
  // Journey Stages
  currentStage: JourneyStageId;
  setJourneyStage: (stage: JourneyStageId) => void;
  triggerConfetti: () => void;
  
  // Tasks
  tasks: TaskItem[];
  toggleTask: (id: string) => void;
  addTask: (task: Omit<TaskItem, 'id'>) => void;
  deleteTask: (id: string) => void;
  
  // Saved Items
  savedItems: SavedItems;
  toggleSaveItem: (type: keyof SavedItems, id: string) => void;
  isItemSaved: (type: keyof SavedItems, id: string) => boolean;
  
  // Comparison
  comparedCourseIds: string[];
  toggleCompareCourse: (courseId: string) => void;
  clearComparedCourses: () => void;
  
  // Applications
  applications: any[];
  addApplication: (app: any) => void;
  updateApplicationStatus: (id: string, status: string, notes?: string) => void;
  
  // Documents
  documents: VaultDocument[];
  addDocument: (doc: Omit<VaultDocument, 'id' | 'uploadDate'>) => void;
  deleteDocument: (id: string) => void;
  
  // Support Tickets
  tickets: SupportTicket[];
  createTicket: (ticket: Partial<SupportTicket>) => void;
  addTicketMessage: (ticketId: string, text: string) => void;
  updateTicketStatus: (ticketId: string, status: SupportTicket['status']) => void;
  
  // Community
  communityPosts: CommunityPost[];
  addCommunityPost: (post: { title: string; content: string; category: CommunityPost['category'] }) => void;
  likeCommunityPost: (postId: string) => void;
  addCommunityComment: (postId: string, text: string) => void;
  
  // Notifications
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  
  // CV Data
  cvData: CVData;
  updateCVData: (updates: Partial<CVData>) => void;
  
  // Modals & Assistant
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAIAssistantOpen: boolean;
  setIsAIAssistantOpen: (open: boolean) => void;
  aiInitialPrompt: string;
  openAIAssistantWithPrompt: (prompt: string) => void;
  
  // CMS & Admin mutable items
  universities: University[];
  courses: Course[];
  scholarships: Scholarship[];
  accommodations: AccommodationListing[];
  cities: CityGuide[];
  jobs: JobListing[];
  faqs: FAQ[];
  articles: Article[];
  addOrUpdateUniversity: (uni: University) => void;
  addOrUpdateCourse: (course: Course) => void;
  addOrUpdateScholarship: (sch: Scholarship) => void;
  addOrUpdateAccommodation: (acc: AccommodationListing) => void;
  addOrUpdateFAQ: (faq: FAQ) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(DEMO_USERS[0]);
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(INITIAL_STUDENT_PROFILE);
  const [activeView, setActiveView] = useState<ActiveView>('landing');
  
  const [selectedUniversitySlug, setSelectedUniversitySlug] = useState<string | null>(null);
  const [selectedCourseSlug, setSelectedCourseSlug] = useState<string | null>(null);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);
  
  const [currency, setCurrency] = useState<'GBP' | 'INR'>('GBP');
  const exchangeRateGbpToInr = 108.5; // Realistic Live GBP/INR Rate
  
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  
  const [savedItems, setSavedItems] = useState<SavedItems>({
    courseIds: ['course-man-cs', 'course-leeds-cs'],
    universityIds: ['uni-manchester', 'uni-leeds'],
    scholarshipIds: ['sch-great-india'],
    accommodationIds: ['acc-man-parklane'],
    jobIds: ['job-1'],
    articleIds: ['art-visa-guide']
  });
  
  const [comparedCourseIds, setComparedCourseIds] = useState<string[]>(['course-man-cs', 'course-leeds-cs']);
  
  const [applications, setApplications] = useState<any[]>([
    {
      id: 'app-man-1',
      studentId: 'user-student-1',
      studentName: 'Rahul Sharma',
      courseId: 'course-man-cs',
      courseTitle: 'MSc Advanced Computer Science',
      universityId: 'uni-manchester',
      universityName: 'University of Manchester',
      intake: 'September 2025',
      appliedDate: '2024-12-10',
      status: 'Offer Accepted',
      offerConditions: ['Submit final degree certificate', 'Pay £2,000 tuition deposit'],
      depositAmountGbp: 2000,
      depositDeadline: '2025-04-15',
      casNumber: 'CAS-MAN-8839210-25',
      notes: 'Tuition deposit paid. Pre-CAS questionnaire submitted.',
    },
    {
      id: 'app-leeds-2',
      studentId: 'user-student-1',
      studentName: 'Rahul Sharma',
      courseId: 'course-leeds-cs',
      courseTitle: 'MSc Advanced Computer Science with Industry Placement',
      universityId: 'uni-leeds',
      universityName: 'University of Leeds',
      intake: 'September 2025',
      appliedDate: '2024-12-15',
      status: 'Unconditional Offer',
      offerConditions: [],
      depositAmountGbp: 1500,
      depositDeadline: '2025-05-01',
      notes: 'Backup choice with 1-year placement option.',
    }
  ]);
  
  const [documents, setDocuments] = useState<VaultDocument[]>(INITIAL_DOCUMENTS);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_SUPPORT_TICKETS);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(COMMUNITY_POSTS);
  
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      userId: 'user-student-1',
      title: 'CAS Pre-Screening Ready',
      message: 'University of Manchester has opened your CAS pre-screening task.',
      type: 'cas',
      timestamp: '10 mins ago',
      read: false,
      actionUrl: 'visa_hub'
    },
    {
      id: 'notif-2',
      userId: 'user-student-1',
      title: 'GREAT Scholarship Deadline Alert',
      message: 'GREAT Scholarships India closes in 45 days. Make sure to finalize your application.',
      type: 'deadline',
      timestamp: '2 hours ago',
      read: false,
      actionUrl: 'scholarships'
    },
    {
      id: 'notif-3',
      userId: 'user-student-1',
      title: 'Advisor Note from Dr. Neha',
      message: 'Dr. Neha replied to your support ticket regarding CAS deposit receipt verification.',
      type: 'ticket',
      timestamp: 'Yesterday',
      read: true,
      actionUrl: 'support'
    }
  ]);

  // Master Data collections allowing Admin updates
  const [universities, setUniversities] = useState<University[]>(UNIVERSITIES);
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [scholarships, setScholarships] = useState<Scholarship[]>(SCHOLARSHIPS);
  const [accommodations, setAccommodations] = useState<AccommodationListing[]>(ACCOMMODATIONS);
  const [cities, setCities] = useState<CityGuide[]>(CITIES);
  const [jobs, setJobs] = useState<JobListing[]>(JOBS);
  const [faqs, setFaqs] = useState<FAQ[]>(FAQS);
  const [articles, setArticles] = useState<Article[]>(ARTICLES);

  // Modals & AI
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState('');

  // CV Builder initial state
  const [cvData, setCvData] = useState<CVData>({
    fullName: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    phone: '+44 7700 900123 / +91 98765 43210',
    linkedin: 'linkedin.com/in/rahulsharma-tech',
    location: 'Manchester, UK (Eligible to work 20h/week on Student Visa)',
    summary: 'Proactive MSc Advanced Computer Science candidate at the University of Manchester with 1.5 years of industry software development experience. Skilled in Python, TypeScript, React, Distributed Systems, and Cloud Architecture. Seeking part-time software/data engineering roles or university campus opportunities.',
    education: [
      {
        institution: 'University of Manchester',
        degree: 'MSc Advanced Computer Science',
        score: 'Expected Distinction (Commencing Sept 2025)',
        dates: 'Sept 2025 – Sept 2026',
        highlights: 'Key Modules: Cloud Computing Architecture, Machine Learning Foundations, Automated Reasoning.'
      },
      {
        institution: 'Delhi Technological University (DTU)',
        degree: 'B.Tech in Computer Science and Engineering',
        score: '8.4 CGPA (First Class with Distinction)',
        dates: 'Aug 2019 – July 2023',
        highlights: 'Head of Developer Student Club; Published undergraduate paper on Real-time Vision Tracking.'
      }
    ],
    experience: [
      {
        role: 'Associate Software Engineer',
        company: 'Infosys Limited (Digital Experience Group)',
        dates: 'July 2023 – Dec 2024',
        location: 'Bengaluru / New Delhi, India',
        bullets: [
          'Developed responsive micro-frontend modules using React, TypeScript, and Redux, boosting page performance by 28%.',
          'Architected RESTful and GraphQL backend endpoints in Node.js and PostgreSQL handling 50k+ daily transactions.',
          'Collaborated in an agile cross-functional squad, conducting bi-weekly code reviews and automated CI/CD pipeline deployments.'
        ]
      }
    ],
    skills: [
      { category: 'Programming Languages', items: 'Python, TypeScript, JavaScript, Java, SQL, C++' },
      { category: 'Frameworks & Tools', items: 'React, Node.js, Express, Tailwind CSS, Git, Docker, AWS, PostgreSQL' },
      { category: 'Interpersonal & Compliance', items: 'UK Work-ready, Strong Communication, Agile Scrum, Team Leadership' }
    ],
    projects: [
      {
        title: 'Intelligent Real-time Transit Tracker',
        tech: 'React, Node.js, Leaflet, GTFS Realtime APIs',
        description: 'Built a live bus & train transit locator with predictive delay estimation used by 2,000+ local commuters.'
      },
      {
        title: 'Decentralized Student Credentials Vault',
        tech: 'Solidity, Ethereum, IPFS, Web3.js',
        description: 'Secured academic transcripts with cryptographic verification to eliminate paper-based credential fraud.'
      }
    ]
  });

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti triggered');
    }
  };

  const switchRole = (role: UserRole) => {
    setCurrentRole(role);
    const targetUser = DEMO_USERS.find(u => u.role === role) || DEMO_USERS[0];
    setCurrentUser(targetUser);
    if (role === 'admin') {
      setActiveView('admin');
    } else if (role === 'advisor') {
      setActiveView('advisor');
    } else {
      setActiveView('dashboard');
    }
  };

  const updateStudentProfile = (updates: Partial<StudentProfile>) => {
    setStudentProfile(prev => {
      const updated = { ...prev, ...updates };
      // recalculate completion score
      let score = 30;
      if (updated.fullName) score += 10;
      if (updated.bachelorsDegree) score += 10;
      if (updated.englishTest !== 'Not Taken Yet') score += 10;
      if (updated.budgetRange) score += 10;
      if (updated.preferredCities.length > 0) score += 10;
      if (updated.casNumber) score += 10;
      if (updated.isSettled) score += 10;
      updated.completionScore = Math.min(100, score);
      return updated;
    });
  };

  const setJourneyStage = (stage: JourneyStageId) => {
    setStudentProfile(prev => ({ ...prev, currentStage: stage }));
    triggerConfetti();
  };

  const formatCurrency = (amountInGbp: number) => {
    if (currency === 'INR') {
      const inrValue = Math.round(amountInGbp * exchangeRateGbpToInr);
      return `₹${inrValue.toLocaleString('en-IN')}`;
    }
    return `£${amountInGbp.toLocaleString('en-GB')}`;
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextState = !t.completed;
        if (nextState) triggerConfetti();
        return { ...t, completed: nextState };
      }
      return t;
    }));
  };

  const addTask = (task: Omit<TaskItem, 'id'>) => {
    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      ...task
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleSaveItem = (type: keyof SavedItems, id: string) => {
    setSavedItems(prev => {
      const currentList = prev[type] as string[];
      const exists = currentList.includes(id);
      const updated = exists 
        ? currentList.filter(item => item !== id)
        : [...currentList, id];
      return { ...prev, [type]: updated };
    });
  };

  const isItemSaved = (type: keyof SavedItems, id: string) => {
    return (savedItems[type] as string[]).includes(id);
  };

  const toggleCompareCourse = (courseId: string) => {
    setComparedCourseIds(prev => {
      if (prev.includes(courseId)) {
        return prev.filter(id => id !== courseId);
      }
      if (prev.length >= 4) {
        alert('You can compare up to 4 courses at a time.');
        return prev;
      }
      return [...prev, courseId];
    });
  };

  const clearComparedCourses = () => {
    setComparedCourseIds([]);
  };

  const addApplication = (app: any) => {
    const newApp = {
      id: `app-${Date.now()}`,
      studentId: currentUser.id,
      studentName: currentUser.name,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Ready to Apply',
      ...app
    };
    setApplications(prev => [newApp, ...prev]);
    triggerConfetti();
  };

  const updateApplicationStatus = (id: string, status: string, notes?: string) => {
    setApplications(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, status, notes: notes || a.notes };
      }
      return a;
    }));
    triggerConfetti();
  };

  const addDocument = (doc: Omit<VaultDocument, 'id' | 'uploadDate'>) => {
    const newDoc: VaultDocument = {
      id: `doc-${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0],
      ...doc
    };
    setDocuments(prev => [newDoc, ...prev]);
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const createTicket = (ticket: Partial<SupportTicket>) => {
    const newTicket: SupportTicket = {
      id: `TICK-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      subject: ticket.subject || 'Support request',
      category: ticket.category || 'General',
      priority: ticket.priority || 'medium',
      status: 'Open',
      journeyStage: studentProfile.currentStage,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      assignedTo: 'Dr. Neha Verma (Advisor)',
      messages: [
        {
          id: `m-${Date.now()}`,
          senderId: currentUser.id,
          senderName: currentUser.name,
          senderRole: currentRole,
          text: (ticket as any).description || 'New inquiry created.',
          timestamp: new Date().toISOString()
        }
      ]
    };
    setTickets(prev => [newTicket, ...prev]);
  };

  const addTicketMessage = (ticketId: string, text: string) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        const newMsg = {
          id: `m-${Date.now()}`,
          senderId: currentUser.id,
          senderName: currentUser.name,
          senderRole: currentRole,
          text,
          timestamp: new Date().toISOString()
        };
        return {
          ...t,
          updatedAt: new Date().toISOString(),
          messages: [...t.messages, newMsg]
        };
      }
      return t;
    }));
  };

  const updateTicketStatus = (ticketId: string, status: SupportTicket['status']) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status } : t));
  };

  const addCommunityPost = (post: { title: string; content: string; category: CommunityPost['category'] }) => {
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      userId: currentUser.id,
      userName: `${currentUser.name} (${studentProfile.indianCity})`,
      category: post.category,
      title: post.title,
      content: post.content,
      likes: 1,
      likedByCurrentUser: true,
      createdAt: new Date().toISOString(),
      commentsCount: 0,
      comments: []
    };
    setCommunityPosts(prev => [newPost, ...prev]);
  };

  const likeCommunityPost = (postId: string) => {
    setCommunityPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const isLiked = p.likedByCurrentUser;
        return {
          ...p,
          likes: isLiked ? p.likes - 1 : p.likes + 1,
          likedByCurrentUser: !isLiked
        };
      }
      return p;
    }));
  };

  const addCommunityComment = (postId: string, text: string) => {
    setCommunityPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const newComment = {
          id: `c-${Date.now()}`,
          userId: currentUser.id,
          userName: currentUser.name,
          content: text,
          createdAt: new Date().toISOString()
        };
        return {
          ...p,
          commentsCount: p.commentsCount + 1,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    }));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const updateCVData = (updates: Partial<CVData>) => {
    setCvData(prev => ({ ...prev, ...updates }));
  };

  const openAIAssistantWithPrompt = (prompt: string) => {
    setAiInitialPrompt(prompt);
    setIsAIAssistantOpen(true);
  };

  const addOrUpdateUniversity = (uni: University) => {
    setUniversities(prev => {
      const idx = prev.findIndex(u => u.id === uni.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = uni;
        return next;
      }
      return [uni, ...prev];
    });
  };

  const addOrUpdateCourse = (course: Course) => {
    setCourses(prev => {
      const idx = prev.findIndex(c => c.id === course.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = course;
        return next;
      }
      return [course, ...prev];
    });
  };

  const addOrUpdateScholarship = (sch: Scholarship) => {
    setScholarships(prev => {
      const idx = prev.findIndex(s => s.id === sch.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = sch;
        return next;
      }
      return [sch, ...prev];
    });
  };

  const addOrUpdateAccommodation = (acc: AccommodationListing) => {
    setAccommodations(prev => {
      const idx = prev.findIndex(a => a.id === acc.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = acc;
        return next;
      }
      return [acc, ...prev];
    });
  };

  const addOrUpdateFAQ = (faq: FAQ) => {
    setFaqs(prev => {
      const idx = prev.findIndex(f => f.id === faq.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = faq;
        return next;
      }
      return [faq, ...prev];
    });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        switchRole,
        studentProfile,
        updateStudentProfile,
        activeView,
        setActiveView,
        selectedUniversitySlug,
        setSelectedUniversitySlug,
        selectedCourseSlug,
        setSelectedCourseSlug,
        selectedCityId,
        setSelectedCityId,
        currency,
        setCurrency,
        exchangeRateGbpToInr,
        formatCurrency,
        currentStage: studentProfile.currentStage,
        setJourneyStage,
        triggerConfetti,
        tasks,
        toggleTask,
        addTask,
        deleteTask,
        savedItems,
        toggleSaveItem,
        isItemSaved,
        comparedCourseIds,
        toggleCompareCourse,
        clearComparedCourses,
        applications,
        addApplication,
        updateApplicationStatus,
        documents,
        addDocument,
        deleteDocument,
        tickets,
        createTicket,
        addTicketMessage,
        updateTicketStatus,
        communityPosts,
        addCommunityPost,
        likeCommunityPost,
        addCommunityComment,
        notifications,
        markNotificationRead,
        clearAllNotifications,
        cvData,
        updateCVData,
        isSearchOpen,
        setIsSearchOpen,
        isAIAssistantOpen,
        setIsAIAssistantOpen,
        aiInitialPrompt,
        openAIAssistantWithPrompt,
        universities,
        courses,
        scholarships,
        accommodations,
        cities,
        jobs,
        faqs,
        articles,
        addOrUpdateUniversity,
        addOrUpdateCourse,
        addOrUpdateScholarship,
        addOrUpdateAccommodation,
        addOrUpdateFAQ,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
