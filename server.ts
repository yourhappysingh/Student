import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

  // Initialize Gemini AI Client lazily / securely
  let genAI: GoogleGenAI | null = null;
  function getGenAI(): GoogleGenAI | null {
    if (!genAI && process.env.GEMINI_API_KEY) {
      genAI = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return genAI;
  }

  // In-memory data store with live state manipulation capabilities
  let serverState = {
    applications: [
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
        offerConditions: ['Submit final graduation certificate', 'Pay £2,000 tuition deposit'],
        depositAmountGbp: 2000,
        depositDeadline: '2025-04-15',
        casNumber: 'CAS-MAN-8839210-25',
        notes: 'Deposit paid via Convera. Pre-CAS questionnaire verified.',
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
        notes: 'Alternative offer held. Back-up choice.',
      }
    ],
    supportTickets: [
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
    ]
  };

  // --- API Endpoints ---

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'UK Student Journey API', timestamp: new Date().toISOString() });
  });

  // AI Student Buddy Chat Route using Gemini 3.7 Flash
  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const { message, history, studentContext } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const client = getGenAI();
      if (!client) {
        // Fallback intelligent response if API key is not configured yet
        return res.json({
          reply: `Hello! I am UK Student Buddy. Here is key guidance on your question: "${message}"\n\n📌 **Key Guidance for Indian Students**:\n• Always refer to official [GOV.UK Student Visa Guidance](https://www.gov.uk/student-visa) for immigration rules.\n• Remember the 28-day financial rule for living costs (£1,483/mo London vs £1,136/mo Outside London for 9 months).\n• For part-time work: Maximum 20 hours/week in term time on a Degree-level student visa.\n\n*Note: Add your GEMINI_API_KEY in Secrets for live generative AI responses.*`,
          officialSources: [
            { name: 'GOV.UK Student Visa', url: 'https://www.gov.uk/student-visa' },
            { name: 'UKCISA International Students', url: 'https://www.ukcisa.org.uk' }
          ]
        });
      }

      const systemInstruction = `You are "UK Student Buddy", an empathetic, highly knowledgeable, and trustworthy AI Concierge designed specifically for Indian students planning to study and live in the United Kingdom ("India se UK tak").

Core Principles:
1. Speak in a friendly, encouraging, professional tone. If the student speaks in Hindi or Hinglish (e.g., "Mera visa status", "PTE accepted hai kya", "Part time job kaise milegi"), respond seamlessly in warm Hinglish/English with crystal clarity.
2. Contextual understanding: Indian academic background (CBSE, ICSE, State boards, BTech, CGPA, IELTS vs PTE vs MOI waivers), currency perspective (converting GBP to INR at approx ~₹108/£), financial options (HDFC Credila, SBI, Axis loan sanction letters, 28-day rule), arrival essentials (eSIM, Monzo/Revolut, TB test at IOM/Apollo, NI Number, GP registration).
3. STRICT IMMIGRATION & LEGAL RULE:
   - For all visa, immigration, legal, and financial queries: Give clear, educational guidance based on official UK Visas and Immigration (UKVI / GOV.UK) standards.
   - NEVER guarantee visa approval or university admission.
   - Always state: "Immigration rules can change. This is educational guidance; please verify the latest rules on official GOV.UK or consult an OISC-regulated adviser."
   - If a student mentions a visa rejection, explain that the refusal notice letter is the foundation, advise reviewing grounds, and suggest consulting their university international office or qualified legal counsel.
4. Keep answers well-structured with clear bullet points, bold headings, and actionable next steps.

Student Profile Context:
${JSON.stringify(studentContext || {}, null, 2)}
`;

      const response = await client.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemInstruction}\n\nUser Question: ${message}` }]
          }
        ],
        config: {
          temperature: 0.7,
        }
      });

      const reply = response.text || 'I am ready to help you with your UK journey! Could you please specify your query?';

      res.json({
        reply,
        officialSources: [
          { name: 'GOV.UK Student Visa', url: 'https://www.gov.uk/student-visa' },
          { name: 'UKCISA Guidance for International Students', url: 'https://www.ukcisa.org.uk' },
          { name: 'NHS Healthcare for Students', url: 'https://www.nhs.uk/using-the-nhs/healthcare-abroad/moving-to-england/' }
        ]
      });
    } catch (err: any) {
      console.error('Gemini API error:', err);
      res.status(500).json({
        error: 'Failed to generate AI response',
        details: err?.message || 'Unknown error'
      });
    }
  });

  // Applications endpoints
  app.get('/api/applications', (req, res) => {
    res.json(serverState.applications);
  });

  app.post('/api/applications', (req, res) => {
    const newApp = {
      id: `app-${Date.now()}`,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Ready to Apply',
      ...req.body
    };
    serverState.applications.push(newApp);
    res.status(201).json(newApp);
  });

  app.patch('/api/applications/:id', (req, res) => {
    const { id } = req.params;
    const index = serverState.applications.findIndex(a => a.id === id);
    if (index !== -1) {
      serverState.applications[index] = { ...serverState.applications[index], ...req.body };
      return res.json(serverState.applications[index]);
    }
    res.status(404).json({ error: 'Application not found' });
  });

  // Support Tickets endpoints
  app.get('/api/support/tickets', (req, res) => {
    res.json(serverState.supportTickets);
  });

  app.post('/api/support/tickets', (req, res) => {
    const newTicket = {
      id: `TICK-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'Open',
      messages: [
        {
          id: `m-${Date.now()}`,
          senderId: req.body.userId || 'user-student-1',
          senderName: req.body.userName || 'Student',
          senderRole: 'student',
          text: req.body.description || req.body.initialMessage || 'Ticket created',
          timestamp: new Date().toISOString()
        }
      ],
      ...req.body
    };
    serverState.supportTickets.unshift(newTicket);
    res.status(201).json(newTicket);
  });

  app.post('/api/support/tickets/:id/messages', (req, res) => {
    const { id } = req.params;
    const ticket = serverState.supportTickets.find(t => t.id === id);
    if (ticket) {
      const newMsg = {
        id: `m-${Date.now()}`,
        senderId: req.body.senderId,
        senderName: req.body.senderName,
        senderRole: req.body.senderRole || 'student',
        text: req.body.text,
        timestamp: new Date().toISOString()
      };
      ticket.messages.push(newMsg);
      ticket.updatedAt = new Date().toISOString();
      if (req.body.status) {
        ticket.status = req.body.status;
      }
      return res.json(ticket);
    }
    res.status(404).json({ error: 'Ticket not found' });
  });

  // Admin stats endpoint
  app.get('/api/admin/metrics', (req, res) => {
    res.json({
      totalStudents: 1482,
      activeStudents: 934,
      applicationsSubmitted: 2180,
      visaStageStudents: 312,
      arrivingSoonStudents: 185,
      openTickets: serverState.supportTickets.filter(t => t.status !== 'Closed').length,
      averageSatisfactionScore: 4.8,
      popularDestinations: [
        { city: 'Manchester', count: 420 },
        { city: 'London', count: 395 },
        { city: 'Leeds', count: 210 },
        { city: 'Birmingham', count: 195 },
        { city: 'Edinburgh', count: 142 }
      ],
      popularCourses: [
        { name: 'MSc Computer Science & AI', count: 540 },
        { name: 'MSc Data Science & Analytics', count: 480 },
        { name: 'MSc Business Analytics / MBA', count: 320 },
        { name: 'MSc Finance & FinTech', count: 240 }
      ]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UK Student Journey server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
