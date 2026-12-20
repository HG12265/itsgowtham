const records=[
  [
    "University Campus Placement & Recruitment Management Portal",
    "RECRUITMENT / INDIVIDUAL PROJECT",
    "Students track applications and offers while Periyar University’s placement team manages recruitment drives.",
    "Coordinators import student records from Excel, preview the data and correct invalid entries before registration. The placement team then schedules drives, notifies eligible students and records attendance. Students can follow their applications, while staff can generate résumés and record signed offers. To enforce the two-offer limit, the portal checks each student’s offer count inside a database transaction. If two updates arrive together, the second waits and checks the latest count.",
    "https://periyaruniversity.ac.in/placement_centre/",
    "https://github.com/HG12265/periyar-university-placement-centre",
    {
      "Frontend": "React, Vite, React Router, Recharts",
      "Backend": "Node.js, Express",
      "Database": "MySQL, Prisma ORM",
      "Tools & services": "ExcelJS, JSZip, Multer"
    },
    "shots/01-placement.webp"
  ],
  [
    "Bharath Delight Foods — E-Commerce",
    "E-COMMERCE / INDIVIDUAL PROJECT",
    "An online food store where customers compare pack sizes, apply offers and pay through PhonePe.",
    "Shoppers can search the catalogue, compare prices for different pack sizes and add a specific variant to their cart. At checkout, the store reserves that variant for 15 minutes so two customers cannot purchase the same remaining stock. An automated process releases expired reservations. The store checks payment updates from PhonePe and records the order status. Staff can then manage fulfilment, generate GST invoices and export sales reports.",
    "https://www.bharathdelightfoods.com/",
    "https://github.com/HG12265/bharath-delight-foods",
    {
      "Frontend": "React, TypeScript, Vite, Tailwind CSS",
      "Backend": "Node.js, Express",
      "Database": "MongoDB",
      "Tools & services": "PhonePe, Cloudinary, Google OAuth, PDFKit"
    },
    "shots/02-bharath-delight.webp"
  ],
  [
    "University Department Portal & Automated Faculty Resume System",
    "ACADEMIC PUBLISHING / TEAM PROJECT",
    "A department directory that lets visitors explore academic programmes and helps staff publish faculty résumés.",
    "Visitors browse Periyar University’s schools and departments, then open a department page to explore programmes, syllabi, faculty profiles and facilities. Authorised editors maintain each page through a content management system. They can update academic records across 13 categories and generate a formatted faculty résumé as a PDF. Visitors can also open syllabus documents directly in the browser, keeping course information and faculty details together.",
    "https://periyaruniversity.ac.in/dept/",
    "https://github.com/HG12265/periyar-university-department-page",
    {
      "Frontend": "Next.js, React, Tailwind CSS, PDF.js",
      "Backend": "Node.js, TypeScript, Express",
      "Database": "MySQL",
      "Tools & services": "Zod, pdfmake, Docker Compose"
    },
    "shots/03-departments.webp"
  ],
  [
    "University Ph.D. Entrance Examination Portal",
    "EXAMINATIONS / TEAM PROJECT",
    "A campus examination portal that supports Tamil text, mathematical notation and diagrams in timed Ph.D. entrance tests.",
    "Exam staff configure sessions, import candidate records and prepare department question banks from Excel. The importer converts embedded diagrams into browser-friendly images and keeps each illustration with its question. The exam interface supports Unicode Tamil, legacy Baamini text and mathematical expressions rendered with MathJax. During a test, the portal saves answers automatically, detects connection interruptions and resynchronises the timer. Administrators can monitor sessions and review results.",
    "",
    "https://github.com/HG12265/phd-entrance-portal",
    {
      "Frontend": "React, Vite, MathJax",
      "Backend": "Python, FastAPI, SQLAlchemy",
      "Database": "MySQL",
      "Tools & services": "Docker, Nginx, pandas, openpyxl, ReportLab"
    },
    "shots/04-phd-entrance.webp"
  ],
  [
    "Department Mentor-Mentee Management System",
    "STUDENT SUPPORT / INDIVIDUAL PROJECT",
    "A mentoring portal that helps departments assign students to faculty, schedule meetings and review progress.",
    "Coordinators import student records from Excel and preview the proposed assignments before confirming them. They can review each mentor’s workload and choose how to distribute students. Faculty members can then view their mentees, check academic records and schedule meetings. Department leads who also mentor students have separate views for these responsibilities. The system checks both role and record ownership, and staff can generate individual or department-wide PDF reports.",
    "https://periyaruniversity.ac.in/mentor/",
    "https://github.com/HG12265/Mentor-Mentee-Management-System",
    {
      "Frontend": "React, Vite, Tailwind CSS, React Hook Form",
      "Backend": "Node.js, Express",
      "Database": "MySQL",
      "Tools & services": "SheetJS, Zod, pdfmake"
    },
    "shots/05-mentor-mentee.webp"
  ],
  [
    "Guest Faculty Information & Academic Dossier Management System",
    "FACULTY ADMINISTRATION / INDIVIDUAL PROJECT",
    "A faculty records system for managing academic credentials, supporting certificates and optional public CVs.",
    "Administrators create guest faculty accounts and assign them to departments. Faculty members maintain qualifications, teaching experience, publications and other academic records across 13 modules. They can attach supporting PDF certificates and choose whether to publish a printable academic CV. The public view excludes private contact fields. Shared validation rules keep entries consistent across forms and exports, which administrators can prepare in Excel, PDF or CSV for accreditation reviews.",
    "https://periyaruniversity.ac.in/guestfaculty/",
    "https://github.com/HG12265/guest-faculty-info-system",
    {
      "Frontend": "React, TypeScript, Vite, Tailwind CSS",
      "Backend": "Node.js, Express, Zod",
      "Database": "MySQL",
      "Tools & services": "Sharp, SheetJS, jsPDF, Nodemailer"
    },
    "shots/06-guest-faculty.webp"
  ],
  [
    "University PG Entrance Exam & Counselling Portal",
    "ADMISSIONS / TEAM PROJECT",
    "A campus admissions system connecting postgraduate entrance exams, merit ranking and seat allocation.",
    "Staff import applications and link candidates who have applied to several programmes. During the timed exam, the browser stores unsent answers locally and retries delivery after a connection interruption. Before submission, it attempts to send any remaining answers. The portal gives equal weight to undergraduate and entrance marks, then applies tie-breaking rules to prepare the merit list. During counselling, it checks linked applications to prevent conflicting seat allocations.",
    "",
    "https://github.com/HG12265/pu-entrance-portal",
    {
      "Frontend": "React, Vite, React Router",
      "Backend": "Python, FastAPI, SQLAlchemy, Pydantic",
      "Database": "MySQL",
      "Tools & services": "Docker Compose, Nginx, pandas, openpyxl"
    },
    "shots/07-pg-entrance.webp"
  ],
  [
    "LearnMate — AI-Powered Career Roadmap & Study Lab",
    "AI LEARNING / INDIVIDUAL PROJECT",
    "An AI study platform that turns a learner’s career goal and current skills into a personalised learning plan.",
    "Learners start by choosing a target role and describing their education, current skills and preferred language. LearnMate organises the resulting roadmap into five phases that learners can explore as a timeline or grid. Each study lab combines explanations, examples, practice tasks and quizzes. A progress dashboard helps learners revisit completed milestones. If an AI provider returns unusable content, the system can retry with another model or use prepared learning material.",
    "https://the-learnmate.vercel.app/",
    "https://github.com/HG12265/Learnmate",
    {
      "Frontend": "React, JavaScript, Vite, CSS",
      "Backend": "Python, FastAPI, Pydantic",
      "Database": "MongoDB, Motor",
      "Tools & services": "Groq, Google Gemini, html2pdf.js"
    },
    "shots/08-learnmate.webp"
  ],
  [
    "LifeDrop AI — Smart Blood Donation & Matching Platform",
    "BLOOD DONATION / INDIVIDUAL PROJECT",
    "A blood donation platform that helps requesters find potential donors by location, blood group and availability.",
    "Donors register and update their availability. Requesters provide the hospital location and details of the blood request. LifeDrop estimates the distance to potential donors and considers blood group and availability when suggesting contacts. It masks phone numbers during matching and gives blood bank staff a separate inventory view. The platform helps coordinate requests, while medical professionals remain responsible for donor screening and final compatibility decisions.",
    "https://life-drop-ai.vercel.app/",
    "https://github.com/HG12265/LifeDrop-AI",
    {
      "Frontend": "React, Vite, Tailwind CSS, Leaflet",
      "Backend": "Node.js, Express",
      "Database": "MongoDB, Mongoose",
      "Tools & services": "Capacitor, OpenStreetMap, Google Gemini, Chart.js"
    },
    "shots/09-lifedrop.webp"
  ],
  [
    "Periyar University Common Computer Centre Portal",
    "CAMPUS IT / INDIVIDUAL PROJECT",
    "A campus IT portal where students and staff can find services and prepare official LAN, Wi-Fi and email application forms.",
    "Visitors can search the centre’s services, explore campus computing facilities and access application forms. After an applicant chooses a service, the form displays the relevant fields and checks entries such as phone numbers and network identifiers. The print view positions the applicant’s details in the correct boxes on the university’s existing template. Applicants can preview and print the completed form or download a blank original.",
    "https://periyaruniversity.ac.in/computer-centre/",
    "https://github.com/HG12265/Computer_Centre",
    {
      "Frontend": "React, JavaScript, HTML5, CSS3",
      "Routing": "Browser History API",
      "Forms & printing": "Print CSS, HTML5 form validation",
      "Build & hosting": "Vite, Apache"
    },
    "shots/10-computer-centre.webp"
  ]
]