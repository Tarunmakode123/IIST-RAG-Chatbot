import {
  Conversation,
  SourceReference,
  SuggestedTopic,
  SuggestionCardItem,
} from "@/types/chat";

export const SUGGESTED_TOPICS: SuggestedTopic[] = [
  {
    id: "admissions",
    label: "Admissions",
    prompt: "What is the admission process at IIST?",
    iconName: "GraduationCap",
  },
  {
    id: "courses",
    label: "Courses & Departments",
    prompt: "Which engineering programmes are offered?",
    iconName: "BookOpen",
  },
  {
    id: "fees",
    label: "Fee Structure",
    prompt: "What is the fee structure for B.Tech programmes?",
    iconName: "IndianRupee",
  },
  {
    id: "scholarships",
    label: "Scholarships",
    prompt: "What scholarship opportunities are available?",
    iconName: "Award",
  },
  {
    id: "placements",
    label: "Placements",
    prompt: "How are campus placements and career support structured?",
    iconName: "Briefcase",
  },
  {
    id: "facilities",
    label: "Campus Facilities",
    prompt: "What facilities are available on campus?",
    iconName: "Building2",
  },
  {
    id: "academics",
    label: "Academic Information",
    prompt: "Can you share academic calendar and examination guidelines?",
    iconName: "CalendarDays",
  },
];

export const WELCOME_SUGGESTIONS: SuggestionCardItem[] = [
  {
    id: "card-admissions",
    title: "Admission Information",
    question: "What is the admission process at IIST?",
    category: "Admissions",
    iconName: "GraduationCap",
  },
  {
    id: "card-courses",
    title: "Courses & Departments",
    question: "Which engineering programmes are offered?",
    category: "Academics",
    iconName: "BookOpen",
  },
  {
    id: "card-scholarships",
    title: "Scholarships",
    question: "What scholarship opportunities are available?",
    category: "Financial Aid",
    iconName: "Award",
  },
  {
    id: "card-facilities",
    title: "Campus Facilities",
    question: "What facilities are available on campus?",
    category: "Campus Life",
    iconName: "Building2",
  },
];

export interface MockKnowledgeEntry {
  id: string;
  keywords: string[];
  answer: string;
  sources: SourceReference[];
}

export const MOCK_KNOWLEDGE_BASE: MockKnowledgeEntry[] = [
  {
    id: "admissions",
    keywords: [
      "admission",
      "admissions",
      "apply",
      "eligibility",
      "jee",
      "dte",
      "counseling",
      "counselling",
      "process",
      "enroll",
    ],
    answer: `> **Illustrative Demo Response:** The details below are sample placeholder content for UI demonstration and are not verified official admission rules.

### Illustrative Admission Overview (IIST Indore)

Admissions to undergraduate and postgraduate engineering programmes at **Indore Institute of Science and Technology (IIST)** typically follow state-level counselling and institutional guidelines:

1. **Entrance & Eligibility Screening**
   - Undergraduate (B.Tech) admissions generally consider **JEE Main** scores and **10+2 (PCM)** qualifying marks as per state technical education norms.
   - Postgraduate (M.Tech) admissions typically reference **GATE** scores or qualifying degree merit.

2. **Counselling & Seat Allotment**
   - Candidates participate in **DTE (Directorate of Technical Education, MP)** online counselling rounds.
   - Institute-level counselling may be conducted for remaining seats as per official notifications.

3. **Document Verification & Reporting**
   - Shortlisted applicants complete document verification, fee submission, and enrolment confirmation at the campus admission cell.

For verified dates, cut-offs, and official circulars, please consult the [Official Admissions Portal (Sample Link)](https://example.com/iist-demo/admissions-portal).`,
    sources: [
      {
        id: "src-adm-1",
        title: "Sample Admissions Information Brochure",
        category: "Admissions Guide",
        pageNumber: 4,
        url: "https://example.com/iist-demo/admissions-brochure",
      },
      {
        id: "src-adm-2",
        title: "Sample DTE Counselling & Eligibility Checklist",
        category: "Official Notice (Demo)",
        pageNumber: 2,
        url: "https://example.com/iist-demo/dte-checklist",
      },
    ],
  },
  {
    id: "courses",
    keywords: [
      "course",
      "courses",
      "branch",
      "branches",
      "department",
      "departments",
      "btech",
      "b.tech",
      "mtech",
      "m.tech",
      "engineering",
      "programme",
      "programmes",
      "program",
      "cse",
      "ai",
      "ml",
      "mechanical",
      "civil",
      "electronics",
    ],
    answer: `> **Illustrative Demo Response:** The programmes listed below are sample data for frontend demonstration. Always verify current intake and approvals from official sources.

### Sample Engineering Programmes & Departments

IIST Indore offers undergraduate and postgraduate engineering programmes affiliated with the state technical university framework:

- **Computer Science & Engineering (CSE)** — Core computing, algorithms, software engineering, and systems.
- **Artificial Intelligence & Machine Learning / Data Science** — Specialised tracks in applied AI, analytics, and intelligent systems.
- **Information Technology (IT)** — Enterprise software, networking, cloud fundamentals, and web technologies.
- **Electronics & Communication Engineering (ECE)** — Embedded systems, VLSI, signal processing, and communication networks.
- **Mechanical Engineering (ME)** — Design, thermal engineering, manufacturing, and robotics fundamentals.
- **Civil Engineering (CE)** — Structural engineering, surveying, construction management, and sustainable infrastructure.

For detailed curriculum, credit structure, and syllabus PDFs, refer to the [Academic Programmes Directory (Sample Link)](https://example.com/iist-demo/programmes).`,
    sources: [
      {
        id: "src-crs-1",
        title: "Sample Academic Programmes & Intake Handbook",
        category: "Academic Handbook",
        pageNumber: 7,
        url: "https://example.com/iist-demo/academic-handbook",
      },
      {
        id: "src-crs-2",
        title: "Sample Department Overview & Curriculum Guide",
        category: "Departments",
        pageNumber: 12,
        url: "https://example.com/iist-demo/departments",
      },
    ],
  },
  {
    id: "fees",
    keywords: [
      "fee",
      "fees",
      "tuition",
      "cost",
      "payment",
      "semester",
      "charges",
      "installment",
    ],
    answer: `> **Illustrative Demo Response:** Fee figures and policies are intentionally omitted or shown as placeholders. Please confirm exact fee schedules with the IIST Accounts Office.

### Sample Fee Structure & Payment Guidelines

In a production RAG deployment, CampusGPT will retrieve the latest approved fee circular for each programme. Typically, institutional fee documentation covers:

- **Tuition & Academic Fees** — Structured per academic year or semester as notified by the regulatory fee committee.
- **Examination & University Enrolment Fees** — Collected as per affiliating university schedules.
- **Optional Campus Services** — Hostel accommodation, mess charges, and bus/transport routes billed separately.
- **Payment Modes** — Online portal transfer, demand draft, or approved institutional payment gateway.

View the [Sample Fee Notification Archive (Sample Link)](https://example.com/iist-demo/fee-structure) for demonstration formatting.`,
    sources: [
      {
        id: "src-fee-1",
        title: "Sample Annual Fee Schedule Circular",
        category: "Accounts & Fees",
        pageNumber: 1,
        url: "https://example.com/iist-demo/fee-circular",
      },
      {
        id: "src-fee-2",
        title: "Sample Hostel & Transport Fee Addendum",
        category: "Campus Services",
        pageNumber: 3,
        url: "https://example.com/iist-demo/hostel-transport-fees",
      },
    ],
  },
  {
    id: "scholarships",
    keywords: [
      "scholarship",
      "scholarships",
      "financial",
      "aid",
      "merit",
      "waiver",
      "medhavi",
      "tfw",
      "grant",
    ],
    answer: `> **Illustrative Demo Response:** Scholarship categories below are illustrative examples for demo purposes. Eligibility criteria must be verified with official scholarship notices.

### Illustrative Scholarship Opportunities

Students at IIST may explore institutional merit support as well as state and central government scholarship schemes:

- **Merit-Based Tuition Waivers (Illustrative)**
  - Recognition for top academic performers in qualifying examinations or semester results.
- **Government Scholarship Schemes**
  - State post-matric scholarships and **Mukhyamantri Medhavi Vidyarthi Yojana (MMVY)** for eligible students meeting official domicile and score thresholds.
- **Tuition Fee Waiver (TFW) Quota**
  - Allotted through state counselling norms based on family income and entrance rank criteria.

Students are advised to track deadlines on the [Sample Scholarship Cell Page (Sample Link)](https://example.com/iist-demo/scholarships).`,
    sources: [
      {
        id: "src-sch-1",
        title: "Sample Scholarship & Financial Aid Compendium",
        category: "Scholarships & Aid",
        pageNumber: 5,
        url: "https://example.com/iist-demo/scholarships-guide",
      },
      {
        id: "src-sch-2",
        title: "Sample State Scholarship Portal Instructions",
        category: "Student Welfare",
        pageNumber: 2,
        url: "https://example.com/iist-demo/state-scholarship-steps",
      },
    ],
  },
  {
    id: "placements",
    keywords: [
      "placement",
      "placements",
      "package",
      "recruiter",
      "recruiters",
      "company",
      "companies",
      "internship",
      "tpo",
      "career",
      "job",
    ],
    answer: `> **Illustrative Demo Response:** This summary is a frontend demonstration and does not represent audited placement statistics.

### Campus Placements & Career Development (Sample)

The **Training & Placement Cell** supports students across technical readiness, internships, and campus recruitment drives:

1. **Skill & Aptitude Readiness**
   - Structured modules in coding, problem solving, communication skills, and mock interviews.
2. **Industry Internships & Projects**
   - Guidance for summer internships, industry certifications, and capstone project mentorship.
3. **Recruiter Engagement**
   - Campus drives featuring IT services, product engineering, core manufacturing, and consulting organisations.

Explore sample placement reports at the [Training & Placement Overview (Sample Link)](https://example.com/iist-demo/placements).`,
    sources: [
      {
        id: "src-plc-1",
        title: "Sample Training & Placement Annual Summary",
        category: "Placements",
        pageNumber: 9,
        url: "https://example.com/iist-demo/placement-summary",
      },
      {
        id: "src-plc-2",
        title: "Sample Career Readiness Curriculum",
        category: "Training Cell",
        pageNumber: 4,
        url: "https://example.com/iist-demo/career-training",
      },
    ],
  },
  {
    id: "facilities",
    keywords: [
      "facility",
      "facilities",
      "hostel",
      "library",
      "lab",
      "labs",
      "transport",
      "bus",
      "canteen",
      "wifi",
      "sports",
      "campus",
      "infrastructure",
    ],
    answer: `> **Illustrative Demo Response:** Campus facility descriptions below are illustrative placeholders for demonstrating CampusGPT.

### Illustrative Campus Facilities

IIST Indore provides academic, residential, and student-life infrastructure designed for engineering education:

- **Central Library & Digital Resources** — Textbooks, reference journals, quiet reading zones, and e-library access.
- **Departmental Laboratories** — Computing labs, electronics workshops, mechanical/civil testing labs, and project spaces.
- **Campus Transport** — Scheduled bus routes connecting major areas across Indore and nearby localities.
- **Hostel & Dining** — Separate residential facilities with mess services, common rooms, and security support.
- **Sports & Student Clubs** — Outdoor grounds, indoor recreation, technical societies, and annual cultural/tech events.

See the [Sample Campus Infrastructure Tour (Sample Link)](https://example.com/iist-demo/facilities) for more details.`,
    sources: [
      {
        id: "src-fac-1",
        title: "Sample Campus Infrastructure & Amenities Guide",
        category: "Campus Facilities",
        pageNumber: 11,
        url: "https://example.com/iist-demo/campus-guide",
      },
      {
        id: "src-fac-2",
        title: "Sample Transport Routes & Hostel Handbook",
        category: "Student Services",
        pageNumber: 6,
        url: "https://example.com/iist-demo/transport-hostel",
      },
    ],
  },
  {
    id: "academics",
    keywords: [
      "academic",
      "academics",
      "exam",
      "exams",
      "calendar",
      "syllabus",
      "rgpv",
      "attendance",
      "faculty",
      "credit",
      "timetable",
    ],
    answer: `> **Illustrative Demo Response:** Academic calendar and examination rules shown here are sample placeholders for UI demonstration.

### Academic Information & Examination Overview (Sample)

- **Semester System:** Academic sessions are organised into odd and even semesters with internal assessments and end-semester examinations.
- **Attendance Policy:** Students are expected to meet minimum attendance requirements prescribed by the university and institution before appearing in exams.
- **Mentorship & Labs:** Each student cohort is assigned faculty mentors alongside continuous lab and project evaluations.
- **Academic Calendar:** Key dates for registration, mid-semester tests, practicals, and holidays are published prior to each term.

Review the [Sample Academic Calendar & Rules (Sample Link)](https://example.com/iist-demo/academic-calendar).`,
    sources: [
      {
        id: "src-aca-1",
        title: "Sample Academic Calendar & Examination Manual",
        category: "Academic Information",
        pageNumber: 3,
        url: "https://example.com/iist-demo/academic-manual",
      },
    ],
  },
  {
    id: "about",
    keywords: ["about", "iist", "indore", "overview", "location", "institute"],
    answer: `> **Illustrative Demo Response:** This overview is illustrative sample content for the CampusGPT frontend demo.

### About Indore Institute of Science and Technology (IIST)

**Indore Institute of Science and Technology (IIST)**, Indore, is an engineering and technology institution focused on undergraduate and postgraduate technical education, applied research, and industry readiness.

- **Mission Focus:** Combining foundational engineering academics with hands-on laboratories, skill development, and career mentorship.
- **Location:** Indore, Madhya Pradesh.
- **CampusGPT Role:** Once connected to the RAG backend, CampusGPT will index official brochures, circulars, and handbooks to answer prospective student, parent, and current student queries with verified citations.

Visit the [Sample Institutional Profile (Sample Link)](https://example.com/iist-demo/about-iist).`,
    sources: [
      {
        id: "src-abt-1",
        title: "Sample Institutional Profile & Fact Sheet",
        category: "About IIST",
        pageNumber: 1,
        url: "https://example.com/iist-demo/about-iist",
      },
    ],
  },
];

export const FALLBACK_MOCK_RESPONSE = {
  answer: `> **Illustrative Demo Response:** IIST CampusGPT is currently running in **Frontend Demo Mode** without a live RAG backend.

I couldn't find an exact keyword match for your question in the local demo dataset, but once connected to the **FastAPI + Supabase pgvector** pipeline, I will retrieve answers directly from official IIST documents.

In the meantime, try asking about:
- **Admissions** (e.g., *"What is the admission process at IIST?"*)
- **Courses & Departments** (e.g., *"Which engineering programmes are offered?"*)
- **Fee Structure** & **Scholarships**
- **Placements**, **Campus Facilities**, or **Academic Information**`,
  sources: [
    {
      id: "src-demo-fallback",
      title: "CampusGPT Demo Knowledge Index",
      category: "Demo Reference",
      url: "https://example.com/iist-demo/knowledge-index",
    },
  ],
};

export const INITIAL_MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-demo-1",
    title: "B.Tech Admission Process & DTE",
    topic: "Admissions",
    createdAt: "2026-12-13T10:15:00.000Z",
    updatedAt: "2026-12-13T10:16:00.000Z",
    messages: [
      {
        id: "msg-demo-1-u",
        role: "user",
        content: "What is the admission process at IIST?",
        createdAt: "2026-12-13T10:15:00.000Z",
      },
      {
        id: "msg-demo-1-a",
        role: "assistant",
        content: MOCK_KNOWLEDGE_BASE[0].answer,
        sources: MOCK_KNOWLEDGE_BASE[0].sources,
        isDemo: true,
        createdAt: "2026-12-13T10:15:02.000Z",
        feedback: null,
      },
    ],
  },
  {
    id: "conv-demo-2",
    title: "Engineering Programmes Offered",
    topic: "Courses & Departments",
    createdAt: "2026-12-12T15:40:00.000Z",
    updatedAt: "2026-12-12T15:41:00.000Z",
    messages: [
      {
        id: "msg-demo-2-u",
        role: "user",
        content: "Which engineering programmes are offered?",
        createdAt: "2026-12-12T15:40:00.000Z",
      },
      {
        id: "msg-demo-2-a",
        role: "assistant",
        content: MOCK_KNOWLEDGE_BASE[1].answer,
        sources: MOCK_KNOWLEDGE_BASE[1].sources,
        isDemo: true,
        createdAt: "2026-12-12T15:40:02.000Z",
        feedback: "helpful",
      },
    ],
  },
  {
    id: "conv-demo-3",
    title: "Campus Hostel & Library Facilities",
    topic: "Campus Facilities",
    createdAt: "2026-12-11T09:20:00.000Z",
    updatedAt: "2026-12-11T09:21:00.000Z",
    messages: [
      {
        id: "msg-demo-3-u",
        role: "user",
        content: "What facilities are available on campus?",
        createdAt: "2026-12-11T09:20:00.000Z",
      },
      {
        id: "msg-demo-3-a",
        role: "assistant",
        content: MOCK_KNOWLEDGE_BASE[5].answer,
        sources: MOCK_KNOWLEDGE_BASE[5].sources,
        isDemo: true,
        createdAt: "2026-12-11T09:20:02.000Z",
        feedback: null,
      },
    ],
  },
];
