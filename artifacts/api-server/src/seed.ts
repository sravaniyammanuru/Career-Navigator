import { db } from "@workspace/db";
import {
  careersTable,
  roadmapStepsTable,
  youtubeLinksTable,
  faqsTable,
} from "@workspace/db";
import { eq } from "drizzle-orm";
import { logger } from "./lib/logger";
import { careerDetails } from "./seed-career-details";

export async function seed() {
  logger.info("Seeding database...");

  await db.delete(faqsTable);
  await db.delete(youtubeLinksTable);
  await db.delete(roadmapStepsTable);
  await db.delete(careersTable);

  const careers = await db.insert(careersTable).values([
    // ── TECHNOLOGY ────────────────────────────────────────────────
    {
      title: "Software Engineer",
      category: "Technology",
      description: "Build software applications, websites, and systems that power the digital world. One of the highest-demand careers in India with opportunities at top MNCs and startups.",
      icon: "💻",
      duration: "4 years B.Tech + ongoing learning",
      difficulty: "intermediate",
      averageSalary: "₹4–50 LPA",
      jobProspects: "Excellent — 1M+ openings annually in India",
      tags: ["Engineering", "Coding", "Tech", "IT", "JEE"],
      featured: true,
    },
    {
      title: "Data Scientist / AI Engineer",
      category: "Technology",
      description: "Use data and machine learning to solve complex business problems. The hottest career of the decade with massive demand across every industry.",
      icon: "🤖",
      duration: "4 years B.Tech/BSc + 6 months specialization",
      difficulty: "intermediate",
      averageSalary: "₹6–30 LPA",
      jobProspects: "Outstanding — fastest growing field globally",
      tags: ["AI", "ML", "Python", "Data", "Tech"],
      featured: true,
    },
    {
      title: "Cybersecurity Analyst",
      category: "Technology",
      description: "Protect organizations from hackers and cyber threats. With every company going digital, cybersecurity is one of the most critical and high-paying fields.",
      icon: "🔒",
      duration: "4 years B.Tech + certifications (CEH, CISSP)",
      difficulty: "intermediate",
      averageSalary: "₹5–25 LPA",
      jobProspects: "Excellent — massive shortage of cybersecurity professionals",
      tags: ["Security", "Hacking", "Tech", "Ethical Hacking", "CEH"],
      featured: false,
    },
    {
      title: "Cloud & DevOps Engineer",
      category: "Technology",
      description: "Manage cloud infrastructure and automate deployments. AWS, Azure, GCP skills are among the most valued in the tech industry today.",
      icon: "☁️",
      duration: "4 years B.Tech + AWS/Azure certifications",
      difficulty: "intermediate",
      averageSalary: "₹6–35 LPA",
      jobProspects: "Excellent — every tech company needs cloud infrastructure",
      tags: ["AWS", "Azure", "DevOps", "Cloud", "Tech"],
      featured: false,
    },
    {
      title: "Mobile App Developer",
      category: "Technology",
      description: "Build iOS and Android applications used by millions. India has over 700M smartphone users — the mobile app market is booming.",
      icon: "📱",
      duration: "4 years B.Tech/BCA + self-learning",
      difficulty: "intermediate",
      averageSalary: "₹4–25 LPA",
      jobProspects: "Very Good — huge demand for Flutter/React Native developers",
      tags: ["Android", "iOS", "Flutter", "React Native", "Tech"],
      featured: false,
    },
    {
      title: "Product Manager",
      category: "Technology",
      description: "Lead product strategy and bridge business with engineering. PMs are the 'mini-CEOs' of products at top tech companies.",
      icon: "🎯",
      duration: "4 years any degree + 2–3 years engineering experience",
      difficulty: "intermediate",
      averageSalary: "₹12–60 LPA",
      jobProspects: "Very Good — highly sought after at startups and MNCs",
      tags: ["Product", "Strategy", "Tech", "MBA", "Leadership"],
      featured: false,
    },
    // ── MEDICAL ────────────────────────────────────────────────────
    {
      title: "Doctor (MBBS)",
      category: "Medical",
      description: "One of India's most respected professions. Diagnose and treat patients, specialize in various medical fields. A noble career that directly saves lives.",
      icon: "🏥",
      duration: "5.5 years MBBS + 3 years MD/MS (optional)",
      difficulty: "advanced",
      averageSalary: "₹6–80 LPA",
      jobProspects: "Very Good — growing healthcare sector",
      tags: ["NEET", "Medical", "Science", "PCB", "Healthcare"],
      featured: true,
    },
    {
      title: "Dentist (BDS)",
      category: "Medical",
      description: "Diagnose and treat dental conditions. With increasing oral health awareness, dentistry is a highly profitable and flexible career option in India.",
      icon: "🦷",
      duration: "5 years BDS + optional MDS",
      difficulty: "advanced",
      averageSalary: "₹4–20 LPA (own clinic: much higher)",
      jobProspects: "Good — growing dental health awareness in India",
      tags: ["NEET", "Dental", "BDS", "PCB", "Medical"],
      featured: false,
    },
    {
      title: "Nurse (BSc Nursing)",
      category: "Medical",
      description: "The backbone of healthcare. Nurses provide direct patient care and are in massive demand globally, with excellent overseas opportunities in the UK, Canada, and Australia.",
      icon: "💉",
      duration: "4 years BSc Nursing",
      difficulty: "intermediate",
      averageSalary: "₹3–8 LPA (abroad: ₹15–30 LPA)",
      jobProspects: "Excellent — massive global demand, especially post-COVID",
      tags: ["Nursing", "Healthcare", "PCB", "Medical", "Abroad"],
      featured: false,
    },
    {
      title: "Pharmacist",
      category: "Medical",
      description: "Dispense medicines, counsel patients, and work in pharma companies. India is the pharmacy of the world — exports medicines to 200+ countries.",
      icon: "💊",
      duration: "4 years B.Pharm",
      difficulty: "intermediate",
      averageSalary: "₹3–12 LPA",
      jobProspects: "Excellent — India's pharma industry is world's largest",
      tags: ["Pharmacy", "Medical", "PCB", "Science", "Healthcare"],
      featured: false,
    },
    {
      title: "Physiotherapist",
      category: "Medical",
      description: "Help patients recover from injuries, surgeries, and disabilities through physical therapy. A growing and personally rewarding career in sports, hospitals, and clinics.",
      icon: "🏃",
      duration: "4.5 years BPT (Bachelor of Physiotherapy)",
      difficulty: "intermediate",
      averageSalary: "₹3–10 LPA",
      jobProspects: "Good — growing awareness of physiotherapy in India",
      tags: ["Physiotherapy", "Healthcare", "PCB", "Sports", "Rehabilitation"],
      featured: false,
    },
    // ── COMMERCE / FINANCE ─────────────────────────────────────────
    {
      title: "Chartered Accountant (CA)",
      category: "Commerce",
      description: "India's most prestigious finance qualification. CAs are the financial backbone of every business — from startups to multinational corporations.",
      icon: "📊",
      duration: "4–5 years (Foundation to Final)",
      difficulty: "advanced",
      averageSalary: "₹7–40 LPA",
      jobProspects: "Excellent — Every company needs a CA",
      tags: ["Finance", "Commerce", "Accounting", "Tax", "Audit"],
      featured: true,
    },
    {
      title: "MBA Professional",
      category: "Management",
      description: "Master of Business Administration opens doors to senior management roles. IIM graduates command among the highest salaries in India.",
      icon: "💼",
      duration: "3 years graduation + 2 years MBA",
      difficulty: "intermediate",
      averageSalary: "₹8–50 LPA (IIM: ₹20–80 LPA)",
      jobProspects: "Excellent — management skills valued in every industry",
      tags: ["CAT", "IIM", "MBA", "Management", "Business"],
      featured: true,
    },
    {
      title: "Company Secretary (CS)",
      category: "Commerce",
      description: "Manage corporate governance, legal compliance, and board meetings. CS professionals are mandatory for all listed companies in India.",
      icon: "🏛️",
      duration: "3–4 years (Foundation to Professional)",
      difficulty: "advanced",
      averageSalary: "₹5–25 LPA",
      jobProspects: "Good — mandatory requirement for listed companies",
      tags: ["Commerce", "Law", "Corporate", "CS", "ICSI"],
      featured: false,
    },
    {
      title: "Investment Banker / Financial Analyst",
      category: "Commerce",
      description: "Work in the most high-paying corporate finance roles — M&A, IPOs, valuations, and investment strategy. Wall Street glamour, Indian edition.",
      icon: "📈",
      duration: "4 years BCom/Economics + MBA Finance",
      difficulty: "advanced",
      averageSalary: "₹8–60 LPA",
      jobProspects: "Good — high earning but competitive entry",
      tags: ["Finance", "Commerce", "CFA", "Investment", "Banking"],
      featured: false,
    },
    {
      title: "Actuary",
      category: "Commerce",
      description: "Use mathematics and statistics to assess financial risk for insurance companies. Actuaries are among the highest-paid professionals globally.",
      icon: "🧮",
      duration: "3 years BSc Maths/Stats + 5–7 years actuarial exams",
      difficulty: "advanced",
      averageSalary: "₹8–40 LPA",
      jobProspects: "Excellent — only ~5000 actuaries in India vs 50,000 needed",
      tags: ["Maths", "Statistics", "Insurance", "Finance", "Risk"],
      featured: false,
    },
    // ── GOVERNMENT ─────────────────────────────────────────────────
    {
      title: "IAS / Civil Services",
      category: "Government",
      description: "The most prestigious government career in India. IAS officers run the administration of the entire country — powerful, respected, and well-compensated.",
      icon: "🏛️",
      duration: "2–3 years preparation + 2 years training",
      difficulty: "advanced",
      averageSalary: "₹15–25 LPA + extensive perks",
      jobProspects: "Very prestigious — limited seats (~1000 per year)",
      tags: ["UPSC", "Government", "IAS", "IPS", "Civil Services"],
      featured: true,
    },
    {
      title: "Defence Officer (Army/Navy/Air Force)",
      category: "Government",
      description: "Serve and protect the nation in one of the most respected careers. Officers enjoy excellent salaries, housing, healthcare, and lifelong prestige.",
      icon: "⚔️",
      duration: "3 years graduation + NDA/CDS/AFCAT training",
      difficulty: "advanced",
      averageSalary: "₹8–20 LPA + extensive perks",
      jobProspects: "Stable — regular recruitment by Indian Armed Forces",
      tags: ["NDA", "CDS", "Defence", "Army", "Navy", "Air Force"],
      featured: false,
    },
    {
      title: "Bank PO / Banking Professional",
      category: "Government",
      description: "Join nationalized banks as a Probationary Officer. Banking offers excellent stability, salary, perks, and growth in one of India's largest sectors.",
      icon: "🏦",
      duration: "3 years graduation + IBPS/SBI PO exam",
      difficulty: "intermediate",
      averageSalary: "₹5–15 LPA + perks",
      jobProspects: "Very Good — thousands of vacancies every year",
      tags: ["IBPS", "SBI", "Banking", "Government", "PO"],
      featured: false,
    },
    // ── LAW ────────────────────────────────────────────────────────
    {
      title: "Lawyer / Advocate",
      category: "Law",
      description: "Represent clients, argue cases, and uphold justice. Law is one of the most intellectually stimulating and socially impactful careers.",
      icon: "⚖️",
      duration: "5 years BA-LLB or 3 years LLB (after graduation)",
      difficulty: "intermediate",
      averageSalary: "₹3–50 LPA",
      jobProspects: "Good — growing legal market in India",
      tags: ["CLAT", "NLU", "Law", "Advocate", "Legal"],
      featured: true,
    },
    // ── ENGINEERING ────────────────────────────────────────────────
    {
      title: "Civil Engineer",
      category: "Engineering",
      description: "Design and build infrastructure — roads, bridges, buildings, dams. With India's ₹100 lakh crore infrastructure pipeline, civil engineers are in massive demand.",
      icon: "🏗️",
      duration: "4 years B.Tech Civil Engineering",
      difficulty: "intermediate",
      averageSalary: "₹3–20 LPA (PSU/GATE: ₹8–25 LPA)",
      jobProspects: "Excellent — infrastructure boom in India",
      tags: ["JEE", "Civil", "GATE", "Engineering", "Infrastructure"],
      featured: false,
    },
    {
      title: "Mechanical Engineer",
      category: "Engineering",
      description: "Design and build machines, engines, and mechanical systems. Mechanical engineering is one of the broadest engineering disciplines with opportunities in auto, aerospace, manufacturing, and more.",
      icon: "⚙️",
      duration: "4 years B.Tech Mechanical Engineering",
      difficulty: "intermediate",
      averageSalary: "₹3–20 LPA",
      jobProspects: "Good — automotive and manufacturing sectors growing",
      tags: ["JEE", "Mechanical", "GATE", "Engineering", "Auto"],
      featured: false,
    },
    {
      title: "Architect",
      category: "Engineering",
      description: "Design buildings, spaces, and cities. Architecture blends engineering precision with artistic creativity. India's construction boom creates massive demand.",
      icon: "🏛️",
      duration: "5 years B.Arch (via NATA/JEE Paper 2)",
      difficulty: "intermediate",
      averageSalary: "₹3–20 LPA",
      jobProspects: "Good — infrastructure boom in India",
      tags: ["NATA", "Architecture", "Design", "Engineering", "PCM"],
      featured: false,
    },
    {
      title: "Pilot / Aviation",
      category: "Engineering",
      description: "Fly commercial aircraft for domestic and international airlines. A dream career with global mobility and among the best salaries in India.",
      icon: "✈️",
      duration: "2 years CPL training (after 12th PCM)",
      difficulty: "advanced",
      averageSalary: "₹8–40 LPA",
      jobProspects: "Good — growing aviation sector in India",
      tags: ["Aviation", "Pilot", "PCM", "DGCA", "CPL"],
      featured: false,
    },
    // ── DESIGN / CREATIVE ──────────────────────────────────────────
    {
      title: "UI/UX Designer",
      category: "Design",
      description: "Design digital products that are beautiful and easy to use. UI/UX designers are the bridge between technology and humans — one of the most in-demand creative tech roles.",
      icon: "🎨",
      duration: "3–4 years BDes/BCA + portfolio building",
      difficulty: "intermediate",
      averageSalary: "₹4–25 LPA",
      jobProspects: "Excellent — every app and website needs good UX",
      tags: ["Design", "Figma", "UI", "UX", "Tech"],
      featured: true,
    },
    {
      title: "Fashion Designer",
      category: "Design",
      description: "Create clothing, accessories, and lifestyle products. India's fashion industry is booming with global exports and a massive domestic market.",
      icon: "👗",
      duration: "4 years B.Des (NIFT/NID)",
      difficulty: "intermediate",
      averageSalary: "₹3–20 LPA",
      jobProspects: "Good — growing fashion and textile industry",
      tags: ["NIFT", "Design", "Fashion", "Creative", "Arts"],
      featured: false,
    },
    {
      title: "Animation / VFX Artist",
      category: "Design",
      description: "Create visual effects for films, games, and advertisements. Bollywood, OTT platforms (Netflix, Amazon), and gaming are driving massive demand for VFX talent.",
      icon: "🎬",
      duration: "3–4 years BSc Animation/BDes",
      difficulty: "intermediate",
      averageSalary: "₹3–20 LPA",
      jobProspects: "Good — OTT and gaming boom driving demand",
      tags: ["Animation", "VFX", "Film", "Gaming", "Creative"],
      featured: false,
    },
    // ── MEDIA / CONTENT ────────────────────────────────────────────
    {
      title: "Digital Marketing Specialist",
      category: "Media",
      description: "Drive business growth through SEO, social media, paid ads, and content. Every business needs digital marketing — making this one of the most accessible high-paying careers.",
      icon: "📣",
      duration: "3 years graduation + certifications (Google, Meta)",
      difficulty: "beginner",
      averageSalary: "₹3–20 LPA",
      jobProspects: "Excellent — every business needs digital marketing",
      tags: ["Marketing", "SEO", "Social Media", "Google Ads", "Content"],
      featured: false,
    },
    {
      title: "Journalist / Media Professional",
      category: "Media",
      description: "Report news, tell stories, and inform the public. Digital media has created thousands of new opportunities beyond traditional TV and print.",
      icon: "📰",
      duration: "3 years BA Mass Communication",
      difficulty: "beginner",
      averageSalary: "₹2–15 LPA",
      jobProspects: "Moderate — Digital media is growing rapidly",
      tags: ["Media", "Journalism", "Arts", "Communication", "Digital"],
      featured: false,
    },
    {
      title: "Content Creator / YouTuber",
      category: "Media",
      description: "Build an audience on YouTube, Instagram, or podcasts. Top Indian creators earn crores from ad revenue, brand deals, and courses. A viable career for the digital generation.",
      icon: "🎥",
      duration: "1–3 years to monetize consistently",
      difficulty: "intermediate",
      averageSalary: "₹0–5 Crore+ (highly variable)",
      jobProspects: "Good — growing creator economy in India",
      tags: ["YouTube", "Content", "Social Media", "Creator", "Digital"],
      featured: false,
    },
    // ── EDUCATION ──────────────────────────────────────────────────
    {
      title: "Teacher / Professor",
      category: "Education",
      description: "Shape the next generation. Teaching is one of the most noble and stable careers in India with government positions offering excellent benefits.",
      icon: "📚",
      duration: "3 years graduation + 2 years B.Ed",
      difficulty: "beginner",
      averageSalary: "₹3–15 LPA (Government: ₹7–20 LPA)",
      jobProspects: "Excellent — 1M+ government teaching vacancies",
      tags: ["CTET", "TET", "B.Ed", "Education", "Government"],
      featured: false,
    },
    // ── SCIENCE ────────────────────────────────────────────────────
    {
      title: "Psychologist / Counselor",
      category: "Science",
      description: "Help people manage mental health, relationships, and emotional well-being. Mental health awareness in India is growing rapidly, creating massive opportunities for counselors.",
      icon: "🧠",
      duration: "5 years (BSc + MSc Psychology)",
      difficulty: "intermediate",
      averageSalary: "₹3–15 LPA",
      jobProspects: "Growing — mental health awareness rising in India",
      tags: ["Psychology", "Counseling", "Mental Health", "Science", "Humanities"],
      featured: false,
    },
    {
      title: "Biotechnologist / Researcher",
      category: "Science",
      description: "Apply biological sciences to solve problems in medicine, agriculture, and environment. India's biotech sector is growing at 15% annually with huge research funding.",
      icon: "🧬",
      duration: "3 years BSc + 2 years MSc Biotechnology",
      difficulty: "advanced",
      averageSalary: "₹4–20 LPA (Research: ₹3–15 LPA)",
      jobProspects: "Good — growing biotech and pharma sectors",
      tags: ["Biotech", "Research", "PCB", "Science", "Pharma"],
      featured: false,
    },
    // ── HOSPITALITY ────────────────────────────────────────────────
    {
      title: "Hotel Management Professional",
      category: "Hospitality",
      description: "Manage hotels, restaurants, and hospitality businesses. India's tourism is growing with the government's massive push — creating lakhs of management-level jobs.",
      icon: "🏨",
      duration: "3–4 years BHM (via NCHMCT JEE)",
      difficulty: "beginner",
      averageSalary: "₹3–15 LPA (abroad: ₹10–30 LPA)",
      jobProspects: "Good — tourism and hospitality sector recovering strongly",
      tags: ["Hotel", "Hospitality", "NCHMCT", "Tourism", "Management"],
      featured: false,
    },
    // ── FULL STACK / SPECIALISED TECH ──────────────────────────────
    {
      title: "Java Full Stack Developer",
      category: "Technology",
      description: "Build enterprise-grade web applications using Java (Spring Boot) on backend and React/Angular on frontend. Java powers banking, insurance, and large-scale enterprise systems — massive demand in India and globally.",
      icon: "☕",
      duration: "4 years B.Tech/BCA + 6 months specialisation",
      difficulty: "intermediate",
      averageSalary: "₹4–30 LPA",
      jobProspects: "Excellent — Java is #1 language in enterprise IT",
      tags: ["Java", "Spring Boot", "Full Stack", "Backend", "Enterprise"],
      featured: true,
    },
    {
      title: "MERN Stack Developer",
      category: "Technology",
      description: "Build modern web apps with MongoDB, Express.js, React, and Node.js — the most popular full-stack combination for startups and product companies. High demand with attractive salaries.",
      icon: "🌐",
      duration: "3–4 years B.Tech/BCA + 4–6 months self-learning",
      difficulty: "intermediate",
      averageSalary: "₹4–25 LPA",
      jobProspects: "Excellent — most startups hire MERN developers",
      tags: ["MongoDB", "Express", "React", "Node.js", "Full Stack"],
      featured: true,
    },
    {
      title: "Python Full Stack Developer",
      category: "Technology",
      description: "Build web applications using Python (Django/FastAPI) on backend with React/Vue on frontend. Python's versatility means Python developers can also move into Data Science and AI — the most flexible tech career.",
      icon: "🐍",
      duration: "3–4 years degree + 4 months Python specialisation",
      difficulty: "intermediate",
      averageSalary: "₹4–28 LPA",
      jobProspects: "Excellent — Python demand is at all-time high",
      tags: ["Python", "Django", "FastAPI", "Full Stack", "AI"],
      featured: false,
    },
    {
      title: "React.js Developer",
      category: "Technology",
      description: "Build fast, interactive frontend web applications using React.js — the most popular JavaScript library. React developers are in extremely high demand at startups, product companies, and MNCs.",
      icon: "⚛️",
      duration: "3–4 years degree + 3–4 months React specialisation",
      difficulty: "intermediate",
      averageSalary: "₹4–22 LPA",
      jobProspects: "Excellent — React is used by 40% of all web developers globally",
      tags: ["React", "JavaScript", "Frontend", "TypeScript", "UI"],
      featured: false,
    },
    {
      title: "DevOps / Kubernetes Engineer",
      category: "Technology",
      description: "Automate software delivery pipelines, manage containers with Docker/Kubernetes, and ensure high availability of production systems. One of the highest-paying specialisations in tech.",
      icon: "🚢",
      duration: "4 years B.Tech + CKA/AWS certifications",
      difficulty: "intermediate",
      averageSalary: "₹7–40 LPA",
      jobProspects: "Excellent — every large company needs DevOps engineers",
      tags: ["Kubernetes", "Docker", "DevOps", "CI/CD", "Cloud"],
      featured: false,
    },
    {
      title: "Blockchain / Web3 Developer",
      category: "Technology",
      description: "Build decentralised applications (dApps), smart contracts, and DeFi platforms on Ethereum, Solana, and other blockchains. Web3 is nascent in India but globally is one of the highest-paying tech fields.",
      icon: "⛓️",
      duration: "4 years B.Tech + 6 months Web3 specialisation",
      difficulty: "advanced",
      averageSalary: "₹8–50 LPA (globally: $100K–500K)",
      jobProspects: "Growing — early mover advantage is huge",
      tags: ["Blockchain", "Web3", "Ethereum", "Solidity", "DeFi"],
      featured: false,
    },
    {
      title: "Game Developer",
      category: "Technology",
      description: "Create video games for PC, mobile, and consoles using Unity or Unreal Engine. India's gaming market is growing 28% annually — with 500M+ gamers, the industry is booming.",
      icon: "🎮",
      duration: "4 years B.Tech/BSc + Unity/Unreal certification",
      difficulty: "intermediate",
      averageSalary: "₹3–20 LPA (senior: ₹20–50 LPA)",
      jobProspects: "Growing — India's gaming industry growing at 28% annually",
      tags: ["Unity", "Unreal", "Gaming", "C#", "Game Design"],
      featured: false,
    },
    {
      title: "AWS Cloud Architect",
      category: "Technology",
      description: "Design and implement cloud infrastructure on Amazon Web Services — the world's largest cloud platform. AWS certified professionals are among the highest paid IT professionals globally.",
      icon: "☁️",
      duration: "4 years B.Tech + AWS certifications (SAA, SAP)",
      difficulty: "intermediate",
      averageSalary: "₹8–50 LPA",
      jobProspects: "Excellent — AWS powers 32% of global internet",
      tags: ["AWS", "Cloud", "Architecture", "Lambda", "EC2"],
      featured: false,
    },
    {
      title: "Azure Cloud Engineer",
      category: "Technology",
      description: "Design and manage cloud solutions on Microsoft Azure — the preferred cloud for enterprises and government. Azure skills are crucial as India's largest companies move to cloud.",
      icon: "🔷",
      duration: "4 years B.Tech + AZ-900, AZ-104, AZ-305 certifications",
      difficulty: "intermediate",
      averageSalary: "₹7–45 LPA",
      jobProspects: "Excellent — Microsoft Azure dominates enterprise cloud",
      tags: ["Azure", "Microsoft", "Cloud", "DevOps", "Enterprise"],
      featured: false,
    },
    {
      title: "Machine Learning Engineer",
      category: "Technology",
      description: "Build and deploy ML models at scale. Unlike Data Scientists who analyse data, ML Engineers productionise models using MLOps, distributed computing, and cloud infrastructure. Highest-paying sub-field in tech.",
      icon: "🧠",
      duration: "4 years B.Tech CS + 1 year ML specialisation",
      difficulty: "advanced",
      averageSalary: "₹10–60 LPA",
      jobProspects: "Outstanding — AI adoption creating millions of ML engineering jobs",
      tags: ["Machine Learning", "Python", "TensorFlow", "MLOps", "AI"],
      featured: true,
    },
    // ── DESIGN (ADDITIONAL) ────────────────────────────────────────
    {
      title: "Graphic Designer",
      category: "Design",
      description: "Create visual content for brands, packaging, social media, and advertising. Every company needs design — from logos to entire brand identities. Freelancing offers uncapped income.",
      icon: "🖌️",
      duration: "3–4 years BDes/BFA or self-taught with portfolio",
      difficulty: "beginner",
      averageSalary: "₹2–15 LPA (freelance: ₹1–5 lakh/month)",
      jobProspects: "Good — every business needs visual design",
      tags: ["Photoshop", "Illustrator", "Branding", "Design", "Creative"],
      featured: false,
    },
    {
      title: "Interior Designer",
      category: "Design",
      description: "Design beautiful and functional living and commercial spaces. India's real-estate boom is creating massive demand for interior designers — both residential and commercial.",
      icon: "🛋️",
      duration: "4 years B.Des (Interior Design) or BID",
      difficulty: "intermediate",
      averageSalary: "₹3–20 LPA (own firm: much higher)",
      jobProspects: "Good — real estate boom driving demand",
      tags: ["Interior Design", "AutoCAD", "3D Max", "Creative", "Architecture"],
      featured: false,
    },
    // ── MANAGEMENT (ADDITIONAL) ────────────────────────────────────
    {
      title: "Event Manager",
      category: "Management",
      description: "Plan and execute weddings, corporate events, concerts, and festivals. India's events industry is ₹10,000 crore and growing — weddings alone generate massive business.",
      icon: "🎪",
      duration: "3 years BBA/BEM + internship",
      difficulty: "beginner",
      averageSalary: "₹3–15 LPA (own agency: much higher)",
      jobProspects: "Good — events industry recovering strongly post-COVID",
      tags: ["Events", "Management", "Wedding", "Corporate", "Hospitality"],
      featured: false,
    },
    // ── MEDIA (ADDITIONAL) ─────────────────────────────────────────
    {
      title: "Social Media Manager",
      category: "Media",
      description: "Manage brands' presence on Instagram, LinkedIn, Twitter, and YouTube. Every brand needs a social media manager — one of the most accessible high-paying digital careers.",
      icon: "📲",
      duration: "3 years graduation + 3 months platform specialisation",
      difficulty: "beginner",
      averageSalary: "₹3–18 LPA",
      jobProspects: "Excellent — every brand needs social media management",
      tags: ["Instagram", "LinkedIn", "Content", "Social Media", "Marketing"],
      featured: false,
    },
    {
      title: "Photographer / Videographer",
      category: "Media",
      description: "Create stunning visual content for weddings, brands, films, and journalism. With Instagram and YouTube, visual content is more in demand than ever. Top photographers earn lakhs per assignment.",
      icon: "📸",
      duration: "3 years BA/BSc Photography or self-taught with portfolio",
      difficulty: "beginner",
      averageSalary: "₹2–20 LPA (freelance: unlimited)",
      jobProspects: "Good — visual content demand is exploding",
      tags: ["Photography", "Videography", "Camera", "Editing", "Creative"],
      featured: false,
    },
    // ── COMMERCE (ADDITIONAL) ──────────────────────────────────────
    {
      title: "Financial Planner / Wealth Manager",
      category: "Commerce",
      description: "Help individuals and families manage investments, insurance, tax planning, and retirement. As India's middle class grows, demand for financial advisors is surging.",
      icon: "💰",
      duration: "3 years BCom/BBA + CFP certification",
      difficulty: "intermediate",
      averageSalary: "₹4–25 LPA (top advisors: ₹50 LPA+)",
      jobProspects: "Excellent — India's wealth management market growing at 20%",
      tags: ["Finance", "Investment", "CFP", "Wealth", "Insurance"],
      featured: false,
    },
    // ── MEDICAL (ADDITIONAL) ───────────────────────────────────────
    {
      title: "Veterinary Doctor (BVSc)",
      category: "Medical",
      description: "Treat animals and contribute to food security. India's livestock sector is the world's largest — vets are crucial for dairy, poultry, and the booming pet care industry.",
      icon: "🐾",
      duration: "5.5 years BVSc & AH (via NEET)",
      difficulty: "advanced",
      averageSalary: "₹4–20 LPA (private/own clinic: higher)",
      jobProspects: "Good — growing pet industry and livestock sector",
      tags: ["Veterinary", "NEET", "Animals", "Medical", "PCB"],
      featured: false,
    },
    // ── ENGINEERING (ADDITIONAL) ───────────────────────────────────
    {
      title: "Aeronautical / Aerospace Engineer",
      category: "Engineering",
      description: "Design aircraft, spacecraft, satellites, and missile systems. ISRO, HAL, DRDO, and global aerospace companies offer exciting and prestigious careers with excellent pay.",
      icon: "🚀",
      duration: "4 years B.Tech Aerospace/Aeronautical Engineering",
      difficulty: "advanced",
      averageSalary: "₹4–25 LPA (ISRO/DRDO: ₹8–20 LPA)",
      jobProspects: "Good — ISRO, HAL, DRDO, and private aerospace growing",
      tags: ["Aerospace", "ISRO", "JEE", "Engineering", "Space"],
      featured: false,
    },
    {
      title: "Marine Engineer",
      category: "Engineering",
      description: "Work on ships, submarines, and offshore oil platforms. Merchant Navy offers some of the highest salaries in engineering — Chief Engineers earn ₹30–60 LPA tax-free abroad.",
      icon: "⚓",
      duration: "4 years B.Tech Marine Engineering + MMD certification",
      difficulty: "intermediate",
      averageSalary: "₹6–60 LPA (onboard: tax-free, very high)",
      jobProspects: "Very Good — India has 2nd largest merchant navy globally",
      tags: ["Marine", "Merchant Navy", "Shipping", "Engineering", "Offshore"],
      featured: false,
    },
    // ── TECHNOLOGY SPECIALISATIONS ──────────────────────────────────────────
    {
      title: "Android Developer",
      category: "Technology",
      description: "Build native Android apps using Kotlin for 3+ billion Android devices globally. India has 550 million+ Android users — the world's 2nd largest market. Android developers are in consistent high demand.",
      icon: "🤖",
      duration: "3–4 years degree + 4 months Android specialisation",
      difficulty: "intermediate",
      averageSalary: "₹4–25 LPA",
      jobProspects: "Excellent — Android powers 72% of all smartphones globally",
      tags: ["Android", "Kotlin", "Java", "Mobile", "Google"],
      featured: false,
    },
    {
      title: "iOS Developer",
      category: "Technology",
      description: "Build premium apps for iPhone and iPad using Swift. iOS users spend 2x more on apps than Android users. Indian iOS developers are highly sought by global startups and product companies.",
      icon: "🍎",
      duration: "3–4 years degree + 4 months Swift specialisation",
      difficulty: "intermediate",
      averageSalary: "₹5–30 LPA",
      jobProspects: "Very Good — iOS developers are scarcer and better paid than Android",
      tags: ["iOS", "Swift", "Xcode", "Apple", "Mobile"],
      featured: false,
    },
    {
      title: "Data Engineer",
      category: "Technology",
      description: "Build data pipelines, data warehouses, and the infrastructure that powers data science and analytics. One of the fastest-growing and highest-paying roles in tech — the backbone of every data-driven company.",
      icon: "🔧",
      duration: "4 years B.Tech CS + 6 months data engineering specialisation",
      difficulty: "intermediate",
      averageSalary: "₹8–40 LPA",
      jobProspects: "Outstanding — every data-driven company needs data engineers",
      tags: ["Data Engineering", "Spark", "Airflow", "SQL", "Python"],
      featured: false,
    },
    {
      title: "QA / Test Engineer",
      category: "Technology",
      description: "Ensure software quality through manual and automated testing. QA engineers are essential in every tech company — without them, bugs reach customers. Growing demand for automation testing (Selenium, Cypress, Playwright).",
      icon: "🧪",
      duration: "3–4 years degree + 3 months testing specialisation",
      difficulty: "beginner",
      averageSalary: "₹3–20 LPA",
      jobProspects: "Good — every software company needs QA engineers",
      tags: ["Testing", "QA", "Selenium", "Automation", "SDET"],
      featured: false,
    },
    {
      title: "Network Engineer (CCNA/CCNP)",
      category: "Technology",
      description: "Design, build, and maintain computer networks for organisations. Cisco certifications (CCNA/CCNP) are the gold standard. Every large company, data centre, and ISP needs skilled network engineers.",
      icon: "🌐",
      duration: "3–4 years degree + CCNA/CCNP certifications",
      difficulty: "intermediate",
      averageSalary: "₹4–25 LPA",
      jobProspects: "Good — critical infrastructure role in every organisation",
      tags: ["Networking", "Cisco", "CCNA", "CCNP", "Routing"],
      featured: false,
    },
    {
      title: "SAP Consultant",
      category: "Technology",
      description: "Implement and customise SAP ERP systems for large enterprises. SAP runs 77% of global transaction revenue — consultants who implement it earn premium salaries, especially with 3+ years experience.",
      icon: "💼",
      duration: "3–4 years degree + SAP certification",
      difficulty: "intermediate",
      averageSalary: "₹5–35 LPA",
      jobProspects: "Excellent — SAP powers most Fortune 500 companies in India",
      tags: ["SAP", "ERP", "FICO", "MM", "SD"],
      featured: false,
    },
    {
      title: "Salesforce Developer / Admin",
      category: "Technology",
      description: "Build and customise Salesforce CRM platforms used by 150,000+ companies globally. Salesforce is the world's #1 CRM and its ecosystem is growing rapidly in India. Certifications open high-paying roles quickly.",
      icon: "☁️",
      duration: "Any graduation + Salesforce Trailhead certifications",
      difficulty: "intermediate",
      averageSalary: "₹5–30 LPA",
      jobProspects: "Excellent — Salesforce ecosystem growing 25% annually",
      tags: ["Salesforce", "CRM", "Apex", "Lightning", "Admin"],
      featured: false,
    },
    {
      title: "Ethical Hacker / Bug Bounty Hunter",
      category: "Technology",
      description: "Find and report security vulnerabilities before criminals do. Bug bounty programs (HackerOne, Bugcrowd) pay $500–$100,000 per bug. Indian ethical hackers are making lakhs monthly through bug bounty programs.",
      icon: "🔐",
      duration: "4 years CS/IT + CEH/OSCP certification",
      difficulty: "advanced",
      averageSalary: "₹5–30 LPA (bug bounty: ₹1–20 lakh/month)",
      jobProspects: "Excellent — cyberattacks growing 300% annually, demand is massive",
      tags: ["Hacking", "Penetration Testing", "Bug Bounty", "Security", "OSCP"],
      featured: false,
    },
    {
      title: "Robotics Engineer",
      category: "Technology",
      description: "Design and build robots for manufacturing, healthcare, agriculture, and space. India's manufacturing PLI scheme and defence modernisation are creating massive demand for robotics engineers.",
      icon: "🦾",
      duration: "4 years B.Tech Robotics/Mechatronics/ECE",
      difficulty: "advanced",
      averageSalary: "₹5–30 LPA",
      jobProspects: "Growing — Industry 4.0 and automation driving demand",
      tags: ["Robotics", "ROS", "Arduino", "Automation", "AI"],
      featured: false,
    },
    {
      title: "AR/VR Developer",
      category: "Technology",
      description: "Build augmented reality and virtual reality applications for gaming, education, healthcare, and retail. Meta Quest, Apple Vision Pro, and India's growing gaming industry are creating new opportunities.",
      icon: "🥽",
      duration: "4 years B.Tech + Unity/Unreal XR specialisation",
      difficulty: "advanced",
      averageSalary: "₹6–35 LPA",
      jobProspects: "Growing — AR/VR market to reach ₹1 lakh crore by 2028",
      tags: ["AR", "VR", "Unity", "Unreal", "XR", "Meta"],
      featured: false,
    },
    {
      title: "Database Administrator (DBA)",
      category: "Technology",
      description: "Manage, optimise, and secure databases (MySQL, PostgreSQL, Oracle, SQL Server) for organisations. Every company stores data — DBAs ensure it's safe, fast, and available 24/7.",
      icon: "🗄️",
      duration: "3–4 years CS/IT degree + SQL/Oracle certification",
      difficulty: "intermediate",
      averageSalary: "₹4–22 LPA",
      jobProspects: "Good — critical role in every data-dependent organisation",
      tags: ["Database", "SQL", "Oracle", "MySQL", "PostgreSQL"],
      featured: false,
    },
    // ── MEDICAL SPECIALISATIONS ─────────────────────────────────────────────
    {
      title: "Cardiologist",
      category: "Medical",
      description: "Diagnose and treat heart diseases — the #1 cause of death globally. India has 7 crore+ heart disease patients and only 4,000 cardiologists. The demand-supply gap makes this one of the most lucrative medical specialisations.",
      icon: "❤️",
      duration: "MBBS (5.5 yrs) + MD Medicine (3 yrs) + DM Cardiology (3 yrs) = 11.5 years",
      difficulty: "advanced",
      averageSalary: "₹15–80 LPA (own practice: ₹1–5 crore/year)",
      jobProspects: "Outstanding — critical shortage of cardiologists in India",
      tags: ["Cardiology", "NEET", "MBBS", "DM", "Heart"],
      featured: false,
    },
    {
      title: "Dermatologist / Cosmetologist",
      category: "Medical",
      description: "Treat skin, hair, and nail conditions and perform cosmetic procedures. India's beauty and wellness market is ₹1 lakh crore+ and growing — cosmetic dermatologists in metros earn phenomenally well.",
      icon: "🧴",
      duration: "MBBS (5.5 yrs) + MD Dermatology (3 yrs) = 8.5 years",
      difficulty: "advanced",
      averageSalary: "₹10–50 LPA (cosmetic practice: ₹50 lakh–2 crore/year)",
      jobProspects: "Excellent — beauty and cosmetic medicine booming in India",
      tags: ["Dermatology", "Skin", "Cosmetic", "NEET", "MBBS"],
      featured: false,
    },
    {
      title: "Orthopaedic Surgeon",
      category: "Medical",
      description: "Specialise in bones, joints, and musculoskeletal conditions. India's ageing population, road accidents, and sports injuries create consistent high demand. Joint replacement surgery is a fast-growing high-value procedure.",
      icon: "🦴",
      duration: "MBBS (5.5 yrs) + MS Orthopaedics (3 yrs) = 8.5 years",
      difficulty: "advanced",
      averageSalary: "₹12–60 LPA",
      jobProspects: "Excellent — growing elderly population and sports injuries driving demand",
      tags: ["Orthopaedics", "Surgery", "Bones", "NEET", "MBBS"],
      featured: false,
    },
    {
      title: "Paediatrician",
      category: "Medical",
      description: "Specialise in medical care for children from birth to 18 years. Every child needs a paediatrician — from routine vaccinations to treating complex childhood diseases. One of the most emotionally rewarding medical careers.",
      icon: "👶",
      duration: "MBBS (5.5 yrs) + MD Paediatrics (3 yrs) = 8.5 years",
      difficulty: "advanced",
      averageSalary: "₹8–30 LPA (private clinic: ₹20–60 LPA)",
      jobProspects: "Excellent — India has 450 million children under 18",
      tags: ["Paediatrics", "Children", "NEET", "MBBS", "MD"],
      featured: false,
    },
    {
      title: "Radiologist",
      category: "Medical",
      description: "Interpret medical images (X-rays, CT scans, MRI, ultrasound) to diagnose diseases. Radiology is increasingly AI-assisted but still requires expert human interpretation. One of the highest-paid medical specialisations in India.",
      icon: "🩻",
      duration: "MBBS (5.5 yrs) + MD Radiology (3 yrs) = 8.5 years",
      difficulty: "advanced",
      averageSalary: "₹15–70 LPA",
      jobProspects: "Excellent — diagnostic imaging expanding rapidly in tier 2/3 cities",
      tags: ["Radiology", "Imaging", "MRI", "CT Scan", "NEET"],
      featured: false,
    },
    {
      title: "Psychiatrist",
      category: "Medical",
      description: "Diagnose and treat mental health disorders — depression, anxiety, schizophrenia, bipolar disorder. India has only 9,000 psychiatrists for 1.4 billion people (WHO recommends 3/1 lakh). The mental health crisis creates massive opportunity.",
      icon: "🧠",
      duration: "MBBS (5.5 yrs) + MD Psychiatry (3 yrs) = 8.5 years",
      difficulty: "advanced",
      averageSalary: "₹8–40 LPA (private practice: ₹20–80 LPA)",
      jobProspects: "Outstanding — India faces a severe mental health professional shortage",
      tags: ["Psychiatry", "Mental Health", "NEET", "MBBS", "Psychology"],
      featured: false,
    },
    {
      title: "Ophthalmologist (Eye Specialist)",
      category: "Medical",
      description: "Diagnose and treat eye diseases and perform eye surgeries (cataract, LASIK, retinal). India has the world's largest blind population — 12 million people. Ophthalmology chains like Dr. Agarwal's, Sankara Nethralaya are expanding rapidly.",
      icon: "👁️",
      duration: "MBBS (5.5 yrs) + MS Ophthalmology (3 yrs) = 8.5 years",
      difficulty: "advanced",
      averageSalary: "₹10–50 LPA",
      jobProspects: "Excellent — India's eye care sector growing 15% annually",
      tags: ["Ophthalmology", "Eye", "Surgery", "NEET", "MBBS"],
      featured: false,
    },
    // ── GOVERNMENT/CIVIL SERVICES ───────────────────────────────────────────
    {
      title: "IPS Officer (Police Service)",
      category: "Government",
      description: "Lead India's police forces as an IPS officer — the most powerful law enforcement role in India. IPS officers command districts, state police forces, and central agencies like CBI, IB, and RAW.",
      icon: "👮",
      duration: "Any graduation + UPSC Civil Services (3–5 years prep)",
      difficulty: "advanced",
      averageSalary: "₹8–20 LPA + perks (bungalow, car, staff)",
      jobProspects: "Very Good — 200 IPS vacancies annually, massive prestige",
      tags: ["IPS", "UPSC", "Police", "Government", "Civil Services"],
      featured: false,
    },
    {
      title: "IFS Officer (Foreign Service / Diplomat)",
      category: "Government",
      description: "Represent India as a diplomat in embassies worldwide. IFS officers become Ambassadors, High Commissioners, and India's face to the world. Live and work across 190 countries — one of India's most prestigious careers.",
      icon: "🌍",
      duration: "Any graduation + UPSC Civil Services (IFS cadre)",
      difficulty: "advanced",
      averageSalary: "₹8–25 LPA + housing, travel, diplomatic privileges",
      jobProspects: "Good — 35–40 IFS vacancies annually, extremely competitive",
      tags: ["IFS", "UPSC", "Diplomat", "Foreign Service", "Embassy"],
      featured: false,
    },
    {
      title: "State PCS / PSC Officer",
      category: "Government",
      description: "Serve as a gazetted officer in state administration through the State Public Service Commission. More accessible than UPSC IAS but equally prestigious within the state. Manage districts, departments, and public services.",
      icon: "🏛️",
      duration: "Any graduation + State PSC exam (1–3 years prep)",
      difficulty: "advanced",
      averageSalary: "₹6–18 LPA + pension, housing, perks",
      jobProspects: "Good — 500–2000 vacancies per state annually",
      tags: ["PCS", "PSC", "State Government", "SDM", "BDO"],
      featured: false,
    },
    {
      title: "Railway Officer (IRMS)",
      category: "Government",
      description: "Join India's largest employer — Indian Railways — as a Group A officer through UPSC. Manage train operations, civil engineering, traffic, accounts, and personnel across 8,000+ stations and 23 million daily passengers.",
      icon: "🚂",
      duration: "Any graduation + UPSC IRMS exam",
      difficulty: "intermediate",
      averageSalary: "₹7–18 LPA + quarters, travel passes, pension",
      jobProspects: "Good — Indian Railways employs 1.4 million people",
      tags: ["Railways", "IRMS", "UPSC", "Government", "Transport"],
      featured: false,
    },
    {
      title: "Income Tax Officer",
      category: "Government",
      description: "Work with the Income Tax Department to assess and collect taxes, conduct raids, and prevent tax evasion. IT Officers have significant authority and earn well with perks. Entry through SSC CGL or UPSC IRS.",
      icon: "💰",
      duration: "Any graduation + SSC CGL / UPSC IRS",
      difficulty: "intermediate",
      averageSalary: "₹6–15 LPA + HRA, perks",
      jobProspects: "Good — government tax collections increasing, department expanding",
      tags: ["Income Tax", "SSC", "IRS", "UPSC", "Finance"],
      featured: false,
    },
    {
      title: "SSC CGL Officer",
      category: "Government",
      description: "Join various central government departments (CBI, Income Tax, Audit, Postal) through the Staff Selection Commission Combined Graduate Level exam. One of the most popular exams in India with 30 lakh+ applicants annually.",
      icon: "📋",
      duration: "Any graduation + SSC CGL exam (6–12 months prep)",
      difficulty: "intermediate",
      averageSalary: "₹5–12 LPA + DA, HRA, perks",
      jobProspects: "Good — 10,000+ vacancies annually across central government",
      tags: ["SSC CGL", "Government", "Central Government", "CBI", "Audit"],
      featured: false,
    },
    {
      title: "Indian Army / Defence Officer",
      category: "Government",
      description: "Serve as a commissioned officer in the Indian Army through NDA (after Class 12), CDS, or TES. Lead soldiers, defend the nation, and experience India's most disciplined and honoured profession.",
      icon: "🪖",
      duration: "After Class 12 (NDA) or Graduation (CDS)",
      difficulty: "advanced",
      averageSalary: "₹7–25 LPA + all perks (canteen, medical, housing, pension)",
      jobProspects: "Good — 200–400 vacancies per entry scheme",
      tags: ["Army", "NDA", "CDS", "Defence", "Military"],
      featured: false,
    },
    // ── ENGINEERING (MORE) ──────────────────────────────────────────────────
    {
      title: "Chemical Engineer",
      category: "Engineering",
      description: "Design and optimise chemical processes for manufacturing petroleum, pharmaceuticals, food, and materials. India's chemicals sector is the world's 6th largest — massive employment in refineries, pharma, and polymer companies.",
      icon: "⚗️",
      duration: "4 years B.Tech Chemical Engineering",
      difficulty: "intermediate",
      averageSalary: "₹4–20 LPA",
      jobProspects: "Good — pharma, petrochemical, and FMCG sectors hiring steadily",
      tags: ["Chemical", "Process", "Petrochemical", "Pharma", "JEE"],
      featured: false,
    },
    {
      title: "Electrical Engineer",
      category: "Engineering",
      description: "Design power systems, electrical equipment, and electronics. India's power sector modernisation, EV revolution, and renewable energy transition create massive demand for electrical engineers.",
      icon: "⚡",
      duration: "4 years B.Tech Electrical Engineering",
      difficulty: "intermediate",
      averageSalary: "₹4–22 LPA",
      jobProspects: "Excellent — EV and renewable energy boom driving demand",
      tags: ["Electrical", "Power", "EV", "Renewable Energy", "JEE"],
      featured: false,
    },
    {
      title: "Electronics & Communication Engineer",
      category: "Engineering",
      description: "Design circuits, embedded systems, communication networks, and IoT devices. ECE is the most versatile engineering branch — opens doors to ISRO, DRDO, telecom companies, chip design, and 5G infrastructure.",
      icon: "📡",
      duration: "4 years B.Tech ECE",
      difficulty: "intermediate",
      averageSalary: "₹4–25 LPA",
      jobProspects: "Excellent — 5G rollout and IoT creating massive demand",
      tags: ["ECE", "Electronics", "Communication", "Embedded", "VLSI"],
      featured: false,
    },
    {
      title: "Petroleum / Oil & Gas Engineer",
      category: "Engineering",
      description: "Work with ONGC, Cairn, Schlumberger, and global oil companies to extract and process petroleum. Despite the energy transition, oil and gas will remain critical for decades. Offshore and international roles pay exceptionally well.",
      icon: "🛢️",
      duration: "4 years B.Tech Petroleum Engineering",
      difficulty: "intermediate",
      averageSalary: "₹6–30 LPA (offshore international: ₹20–60 LPA)",
      jobProspects: "Good — ONGC, OIL, Cairn, Schlumberger hiring consistently",
      tags: ["Petroleum", "Oil Gas", "ONGC", "Offshore", "Engineering"],
      featured: false,
    },
    {
      title: "Agricultural Engineer",
      category: "Engineering",
      description: "Apply engineering to improve farming — design irrigation systems, farm machinery, food processing plants, and precision agriculture technology. India's farm modernisation creates excellent government and private sector opportunities.",
      icon: "🌾",
      duration: "4 years B.Tech Agricultural Engineering",
      difficulty: "intermediate",
      averageSalary: "₹3–15 LPA (government: ₹6–12 LPA)",
      jobProspects: "Good — farm modernisation and agri-tech sector growing",
      tags: ["Agriculture", "Irrigation", "Farm Machinery", "Agri-tech", "ICAR"],
      featured: false,
    },
    {
      title: "Environmental Engineer",
      category: "Engineering",
      description: "Solve pollution, waste management, and sustainability challenges. Climate change, industrial pollution, and green energy transition make environmental engineering one of the most important careers of the 21st century.",
      icon: "🌿",
      duration: "4 years B.Tech Environmental Engineering",
      difficulty: "intermediate",
      averageSalary: "₹4–18 LPA",
      jobProspects: "Growing — ESG regulations and climate action driving demand",
      tags: ["Environment", "Sustainability", "Pollution Control", "ESG", "Green"],
      featured: false,
    },
    // ── SCIENCE & RESEARCH ──────────────────────────────────────────────────
    {
      title: "Astronomer / Astrophysicist",
      category: "Science",
      description: "Study the universe — stars, galaxies, black holes, and cosmology. ISRO's Aditya-L1 and Chandrayaan missions signal India's growing space ambitions. Research careers at IIA, TIFR, NCRA-PUNE, and international observatories.",
      icon: "🔭",
      duration: "BSc Physics → MSc Astrophysics → PhD (8+ years total)",
      difficulty: "advanced",
      averageSalary: "₹6–18 LPA (research) + international: ₹25–60 LPA",
      jobProspects: "Limited but growing — ISRO, TIFR, IISc research positions",
      tags: ["Astronomy", "Space", "Physics", "Research", "ISRO"],
      featured: false,
    },
    {
      title: "Geologist / Geophysicist",
      category: "Science",
      description: "Study the Earth's structure, minerals, rocks, and natural resources. Geologists work in oil exploration, mining, environmental consulting, and natural disaster assessment. GSI (Geological Survey of India) is a major employer.",
      icon: "🪨",
      duration: "BSc Geology → MSc Geology → PhD (optional)",
      difficulty: "intermediate",
      averageSalary: "₹4–18 LPA",
      jobProspects: "Good — mining, oil exploration, and environmental sectors",
      tags: ["Geology", "Mining", "Earth Science", "GSI", "Research"],
      featured: false,
    },
    {
      title: "Forensic Scientist",
      category: "Science",
      description: "Apply science to criminal investigation — analyse DNA, fingerprints, handwriting, and trace evidence. India's National Forensic Sciences University is the world's only forensic university. Growing demand as courts require scientific evidence.",
      icon: "🔬",
      duration: "BSc Forensic Science → MSc (5 years total)",
      difficulty: "intermediate",
      averageSalary: "₹3–15 LPA",
      jobProspects: "Growing — courts and police increasingly require forensic evidence",
      tags: ["Forensic", "Crime", "DNA", "Investigation", "Science"],
      featured: false,
    },
    {
      title: "Meteorologist / Weather Scientist",
      category: "Science",
      description: "Study and predict weather and climate. IMD (India Meteorological Department) employs meteorologists nationwide. Climate change is making this field more critical — accurate forecasting saves lives and billions in agriculture.",
      icon: "🌦️",
      duration: "BSc Physics/Maths → MSc Meteorology (5 years total)",
      difficulty: "intermediate",
      averageSalary: "₹5–15 LPA",
      jobProspects: "Good — IMD, ISRO, aviation, and agriculture sectors",
      tags: ["Meteorology", "Weather", "Climate", "IMD", "Science"],
      featured: false,
    },
    {
      title: "Food Scientist / Nutritionist",
      category: "Science",
      description: "Develop new food products, ensure food safety, and improve nutrition. India's packaged food industry (₹5 lakh crore) and the growing health-consciousness of consumers create excellent opportunities in R&D, quality, and regulatory roles.",
      icon: "🍎",
      duration: "BSc Food Science / Nutrition → MSc (5 years total)",
      difficulty: "intermediate",
      averageSalary: "₹3–15 LPA",
      jobProspects: "Good — food industry growing at 12% annually",
      tags: ["Food Science", "Nutrition", "FSSAI", "R&D", "Food Tech"],
      featured: false,
    },
    // ── COMMERCE / FINANCE ──────────────────────────────────────────────────
    {
      title: "Stock Broker / Equity Dealer",
      category: "Commerce",
      description: "Execute trades for clients in stocks, derivatives, currencies, and commodities. With 10 crore+ Demat accounts in India and explosive retail investor growth, the stock broking industry is booming.",
      icon: "📈",
      duration: "Any graduation + NISM certifications + SEBI registration",
      difficulty: "intermediate",
      averageSalary: "₹3–15 LPA + incentives (high performers: ₹50 LPA+)",
      jobProspects: "Good — India's equity market growing 15% annually",
      tags: ["Stock Market", "Trading", "SEBI", "NISM", "Finance"],
      featured: false,
    },
    {
      title: "Real Estate Developer / Agent",
      category: "Commerce",
      description: "Buy, sell, or develop property — the most popular investment asset in India. Real estate agents earn 1–2% commission on each transaction. Developers build projects worth crores. India's housing market is growing with PMAY and urbanisation.",
      icon: "🏘️",
      duration: "Any graduation + RERA registration",
      difficulty: "beginner",
      averageSalary: "₹3–20 LPA (developers: crores per project)",
      jobProspects: "Good — India's real estate sector growing at 10% annually",
      tags: ["Real Estate", "Property", "RERA", "Construction", "Investment"],
      featured: false,
    },
    {
      title: "Insurance Professional (IRDA)",
      category: "Commerce",
      description: "Sell, underwrite, and manage insurance products (life, health, motor, property). India's insurance penetration is just 4.2% vs global average of 7% — massive untapped market. LIC, HDFC Life, Max Life, New India Assurance are major employers.",
      icon: "🛡️",
      duration: "Any graduation + IRDA exam + company training",
      difficulty: "beginner",
      averageSalary: "₹3–20 LPA + high commission on policies sold",
      jobProspects: "Excellent — India's insurance market growing 15% annually",
      tags: ["Insurance", "IRDA", "LIC", "Underwriting", "Finance"],
      featured: false,
    },
    {
      title: "CMA / Cost Accountant",
      category: "Commerce",
      description: "Cost Accountant (CMA) — the management accountant specialising in cost analysis, budget planning, and financial management. Required by law for companies with turnover above ₹5 crore. The ICAI-CMA qualification is India's 3rd major professional accounting body.",
      icon: "🧮",
      duration: "BCom/BBA + CMA Foundation → Intermediate → Final (3–5 years)",
      difficulty: "intermediate",
      averageSalary: "₹5–20 LPA",
      jobProspects: "Good — manufacturing and large companies need CMAs",
      tags: ["CMA", "Cost Accountant", "ICMAI", "Management Accounting", "Finance"],
      featured: false,
    },
    {
      title: "Startup Founder / Entrepreneur",
      category: "Commerce",
      description: "Build your own company from scratch. India's startup ecosystem (100+ unicorns, 90,000+ startups) is the world's 3rd largest. Zepto, CRED, Meesho, Razorpay — all founded by young Indians. The risk is high but rewards are extraordinary.",
      icon: "🚀",
      duration: "Any education + idea + persistence",
      difficulty: "advanced",
      averageSalary: "Loss to ₹100 crore+ (high variance, high potential)",
      jobProspects: "Self-created — India's startup ecosystem is world's 3rd largest",
      tags: ["Startup", "Entrepreneur", "Founder", "Business", "Innovation"],
      featured: true,
    },
    {
      title: "E-commerce / Amazon Seller",
      category: "Commerce",
      description: "Sell products on Amazon, Flipkart, Meesho, and your own website. India's e-commerce market will reach ₹10 lakh crore by 2030. With low capital, anyone can build a 7-figure e-commerce business from home.",
      icon: "🛒",
      duration: "Any background + learning product sourcing and digital marketing",
      difficulty: "beginner",
      averageSalary: "₹1–5 lakh/month (top sellers: ₹5–50 lakh/month)",
      jobProspects: "Excellent — e-commerce growing 25% annually",
      tags: ["E-commerce", "Amazon", "Flipkart", "Dropshipping", "Business"],
      featured: false,
    },
    {
      title: "Digital Marketing Manager",
      category: "Commerce",
      description: "Lead digital marketing strategy for brands — SEO, paid ads, email marketing, and analytics. Every business needs digital marketing. Growth Hackers, performance marketers, and CMOs are among the highest-paid non-technical roles.",
      icon: "📊",
      duration: "Any graduation + Google/Meta digital marketing certifications",
      difficulty: "intermediate",
      averageSalary: "₹4–25 LPA",
      jobProspects: "Excellent — every business shifting to digital marketing",
      tags: ["Digital Marketing", "SEO", "Meta Ads", "Performance Marketing", "Analytics"],
      featured: false,
    },
    // ── MANAGEMENT ──────────────────────────────────────────────────────────
    {
      title: "Human Resources (HR) Manager",
      category: "Management",
      description: "Recruit, develop, and retain talent in organisations. HR is evolving from admin to strategic business partner. CHRO (Chief Human Resources Officer) is now a C-suite role. India's hiring boom post-COVID made HR professionals extremely valuable.",
      icon: "👥",
      duration: "BBA/BCom → MBA HR (5 years total)",
      difficulty: "intermediate",
      averageSalary: "₹4–25 LPA",
      jobProspects: "Good — every organisation needs HR professionals",
      tags: ["HR", "Recruitment", "People Management", "MBA", "HRBP"],
      featured: false,
    },
    {
      title: "Marketing Manager",
      category: "Management",
      description: "Plan and execute marketing campaigns, build brand awareness, and drive revenue growth. Marketing managers in FMCG, tech, and consumer brands are well-compensated and highly influential in company strategy.",
      icon: "📢",
      duration: "BBA → MBA Marketing (5 years total)",
      difficulty: "intermediate",
      averageSalary: "₹5–30 LPA",
      jobProspects: "Good — every brand needs skilled marketing professionals",
      tags: ["Marketing", "Branding", "MBA", "Campaign", "Brand Management"],
      featured: false,
    },
    {
      title: "Supply Chain / Logistics Manager",
      category: "Management",
      description: "Manage the flow of goods from manufacturer to customer — procurement, warehousing, transportation, and distribution. India's logistics sector (₹14 lakh crore) is the backbone of the economy, growing with e-commerce and infrastructure.",
      icon: "📦",
      duration: "BBA/BE + MBA Supply Chain (5 years) or IIPMR/IIMM certification",
      difficulty: "intermediate",
      averageSalary: "₹5–25 LPA",
      jobProspects: "Excellent — logistics sector growing 10-15% annually",
      tags: ["Supply Chain", "Logistics", "Procurement", "Warehouse", "APICS"],
      featured: false,
    },
    {
      title: "Operations Manager",
      category: "Management",
      description: "Ensure smooth day-to-day business operations — process optimisation, resource management, and efficiency improvements. Every company — from hospitals to factories to tech startups — needs skilled operations managers.",
      icon: "⚙️",
      duration: "Any engineering or BBA/BCom → MBA Operations (5 years)",
      difficulty: "intermediate",
      averageSalary: "₹5–25 LPA",
      jobProspects: "Good — every organisation needs operations expertise",
      tags: ["Operations", "Process", "Lean", "Six Sigma", "Management"],
      featured: false,
    },
    {
      title: "Business Development Manager",
      category: "Management",
      description: "Drive company growth through new client acquisition, partnerships, and market expansion. BDMs are high-energy, high-reward roles — often earning large commissions on top of base salary. Critical for any growth-stage company.",
      icon: "📊",
      duration: "Any graduation + 2-3 years sales experience",
      difficulty: "intermediate",
      averageSalary: "₹4–20 LPA + incentives (top performers: ₹40 LPA+)",
      jobProspects: "Excellent — every growing company needs BDMs",
      tags: ["Business Development", "Sales", "BD", "Revenue", "Partnerships"],
      featured: false,
    },
    // ── SPORTS ─────────────────────────────────────────────────────────────
    {
      title: "Professional Cricketer / Athlete",
      category: "Sports",
      description: "Play cricket at district → state → national level. BCCI central contracts pay ₹1–7 crore/year. IPL contracts: ₹20 lakh – 24 crore per season. India's most loved sport offers incredible financial rewards for the top 50 players.",
      icon: "🏏",
      duration: "Start age 6–10, professional debut age 18–25",
      difficulty: "advanced",
      averageSalary: "₹2–25 LPA (state) → ₹1–7 crore (India)",
      jobProspects: "Very competitive but highly rewarding at top level",
      tags: ["Cricket", "BCCI", "IPL", "Sports", "Athletics"],
      featured: false,
    },
    {
      title: "Sports Coach / Trainer",
      category: "Sports",
      description: "Train athletes and sports teams as a professional coach. NIS (National Institute of Sports) Patiala produces India's elite coaches. With India's rising sports culture (Olympics, ISL, PKL, PBL), coaching is a growing profession.",
      icon: "🏋️",
      duration: "Sports background + NIS Patiala certificate or degree",
      difficulty: "intermediate",
      averageSalary: "₹3–15 LPA (elite coaches: ₹25–75 LPA)",
      jobProspects: "Growing — sports academies, schools, and professional teams",
      tags: ["Coaching", "Sports", "NIS", "Training", "Athletics"],
      featured: false,
    },
    {
      title: "Sports Management Professional",
      category: "Sports",
      description: "Manage sports teams, events, athlete careers, and sponsorships. India's sports industry (IPL, ISL, PKL, PWL) is a multi-thousand crore business needing managers, marketers, and operations professionals.",
      icon: "🏟️",
      duration: "BPE/MBA Sports Management",
      difficulty: "intermediate",
      averageSalary: "₹4–20 LPA",
      jobProspects: "Growing — India's sports industry expanding rapidly",
      tags: ["Sports Management", "IPL", "Events", "Marketing", "Athlete Management"],
      featured: false,
    },
    {
      title: "eSports Player / Coach",
      category: "Sports",
      description: "Compete or coach in professional eSports — BGMI, Valorant, Free Fire, CS2, Dota 2. India's eSports industry is booming with Nodwin Gaming, ESL India and global prize pools reaching millions of dollars.",
      icon: "🎮",
      duration: "Skill development from age 14+, professional at 18+",
      difficulty: "advanced",
      averageSalary: "₹2–20 LPA (top players: ₹50 LPA+ with sponsorships)",
      jobProspects: "Growing — India's eSports ecosystem expanding rapidly",
      tags: ["eSports", "Gaming", "BGMI", "Valorant", "Professional Gaming"],
      featured: false,
    },
    // ── ARTS & MEDIA ────────────────────────────────────────────────────────
    {
      title: "Film Director / Filmmaker",
      category: "Media",
      description: "Direct movies, web series, and short films. India's film industry is the world's largest by number of films — Bollywood, Tollywood, Kollywood combined. OTT platforms (Netflix, Amazon, Disney+) have opened unlimited opportunities.",
      icon: "🎬",
      duration: "3-year Film School (FTII, SRFTI, NSD) or self-taught",
      difficulty: "advanced",
      averageSalary: "₹3–10 LPA (assistant) → ₹25 lakh–5 crore per film (director)",
      jobProspects: "Competitive but growing with OTT boom",
      tags: ["Films", "Direction", "Bollywood", "OTT", "FTII"],
      featured: false,
    },
    {
      title: "Screenwriter / Scriptwriter",
      category: "Media",
      description: "Write scripts for films, web series, ads, and games. OTT platforms (Netflix, Amazon, Hotstar) are creating unprecedented demand for original Indian content — original stories, dialogues, and screenplays are in high demand.",
      icon: "📝",
      duration: "Any graduation + scriptwriting workshops / FTII course",
      difficulty: "intermediate",
      averageSalary: "₹3–20 LPA (per script: ₹5 lakh–5 crore for top writers)",
      jobProspects: "Growing — OTT content boom creating massive demand",
      tags: ["Screenwriting", "Script", "OTT", "Bollywood", "Content"],
      featured: false,
    },
    {
      title: "Radio Jockey (RJ) / Podcast Host",
      category: "Media",
      description: "Entertain, inform, and connect listeners on radio or podcasts. India has 400+ FM stations. Podcasting is booming with platforms like Spotify, Amazon Music and Indian apps. RJs with strong personalities build loyal audiences and multiple income streams.",
      icon: "🎙️",
      duration: "Any graduation + voice training + broadcasting experience",
      difficulty: "beginner",
      averageSalary: "₹3–15 LPA (top RJs: ₹25–50 LPA)",
      jobProspects: "Good — radio and podcasting growing in India",
      tags: ["Radio", "RJ", "Podcast", "Broadcasting", "Voice"],
      featured: false,
    },
    {
      title: "Music Director / Composer",
      category: "Media",
      description: "Compose and produce music for films, ads, OTT shows, and independent projects. Bollywood composers like A.R. Rahman, Pritam, and Vishal-Shekhar earn crores per film. Independent music on Spotify/YouTube creates global audiences.",
      icon: "🎵",
      duration: "Music training from childhood + music production school",
      difficulty: "advanced",
      averageSalary: "₹2–10 LPA (starting) → ₹1–10 crore per film (top composers)",
      jobProspects: "Competitive but high reward at top level",
      tags: ["Music", "Composition", "Bollywood", "Film Score", "Production"],
      featured: false,
    },
    {
      title: "Choreographer / Dance Artist",
      category: "Media",
      description: "Design and teach dance performances for films, reality shows, events, and stage productions. Bollywood is the world's largest choreography market. Reality shows (Dance India Dance, So You Think You Can Dance India) and dance academies offer stable careers.",
      icon: "💃",
      duration: "Dance training from childhood + formal choreography training",
      difficulty: "intermediate",
      averageSalary: "₹2–15 LPA (film choreographers: ₹1–5 lakh/song)",
      jobProspects: "Good — weddings, films, events, and dance schools all need choreographers",
      tags: ["Dance", "Choreography", "Bollywood", "Classical", "Films"],
      featured: false,
    },
    {
      title: "YouTube Creator / Influencer",
      category: "Media",
      description: "Build an audience on YouTube, Instagram, or other platforms as a full-time content creator. India has 60 crore+ YouTube viewers. Creators like Bhuvan Bam, CarryMinati, Technical Guruji earn ₹5–50 crore annually through ads, brand deals, and merchandise.",
      icon: "▶️",
      duration: "Start creating content immediately — no degree required",
      difficulty: "intermediate",
      averageSalary: "₹0 to ₹50 crore+ (highly variable)",
      jobProspects: "Self-created — consistent content creation is the key",
      tags: ["YouTube", "Content Creation", "Instagram", "Influencer", "Creator Economy"],
      featured: true,
    },
    // ── HOSPITALITY & TOURISM ───────────────────────────────────────────────
    {
      title: "Travel Agent / Tour Operator",
      category: "Hospitality",
      description: "Plan, sell, and manage travel experiences for individuals and groups. India's outbound travel market is recovering strongly — 2 crore Indians travel abroad annually. Specialised luxury travel agents earn commission-based incomes that rival corporate salaries.",
      icon: "✈️",
      duration: "Any graduation + IATA travel agent certification",
      difficulty: "beginner",
      averageSalary: "₹2–12 LPA + commissions",
      jobProspects: "Good — travel sector recovering strongly post-COVID",
      tags: ["Travel", "Tourism", "IATA", "Tour Operator", "Hospitality"],
      featured: false,
    },
    {
      title: "Cabin Crew / Air Hostess",
      category: "Hospitality",
      description: "Ensure passenger safety and comfort on commercial flights. IndiGo, Air India, Vistara, and international airlines offer well-paying, travel-filled careers. India's aviation sector is the world's fastest-growing.",
      icon: "👩‍✈️",
      duration: "12th pass + airline training (3–6 months)",
      difficulty: "beginner",
      averageSalary: "₹3–8 LPA domestic + ₹8–20 LPA international airlines",
      jobProspects: "Good — India's aviation sector growing rapidly",
      tags: ["Aviation", "Cabin Crew", "Air Hostess", "Airlines", "Hospitality"],
      featured: false,
    },
    {
      title: "Chef / Culinary Arts Professional",
      category: "Hospitality",
      description: "Create culinary experiences at hotels, restaurants, cloud kitchens, or your own restaurant. India's food service industry is ₹5 lakh crore. Celebrity chefs on YouTube and Instagram earn crores. Zomato and Swiggy have fuelled cloud kitchen opportunities.",
      icon: "👨‍🍳",
      duration: "3-year BHM/BSc Hotel Management or culinary diploma",
      difficulty: "intermediate",
      averageSalary: "₹3–20 LPA (celebrity chefs: ₹25–100 LPA+)",
      jobProspects: "Good — restaurant industry growing 15% annually",
      tags: ["Chef", "Culinary", "Cooking", "Restaurant", "Food"],
      featured: false,
    },
    // ── AGRICULTURE ─────────────────────────────────────────────────────────
    {
      title: "Agronomist / Agricultural Scientist",
      category: "Science",
      description: "Improve crop yield, soil health, and farming practices. India feeds 1.4 billion people — agricultural scientists at ICAR, state agricultural universities, and agri-tech startups work on the most critical challenge of our time.",
      icon: "🌱",
      duration: "BSc Agriculture → MSc → PhD (ICAR-JRF for funded PhD)",
      difficulty: "intermediate",
      averageSalary: "₹4–15 LPA",
      jobProspects: "Good — ICAR, state governments, agri-tech startups all hiring",
      tags: ["Agriculture", "ICAR", "Agronomy", "Crops", "Research"],
      featured: false,
    },
    {
      title: "Agricultural Officer (Government)",
      category: "Government",
      description: "Work as a government agricultural extension officer, helping farmers adopt better practices, access subsidies, and improve yields. State government exams recruit agriculture officers with BSc Agriculture qualification.",
      icon: "🌿",
      duration: "BSc Agriculture + State agricultural service exam",
      difficulty: "intermediate",
      averageSalary: "₹5–12 LPA + pension, perks",
      jobProspects: "Good — state governments recruit thousands of agriculture officers",
      tags: ["Agriculture", "Government", "Farmer", "Extension", "Rural"],
      featured: false,
    },
    {
      title: "Fisheries Officer / Marine Biologist",
      category: "Science",
      description: "Manage India's fisheries sector — the world's 2nd largest producer of fish. Marine biologists study ocean ecosystems, while fisheries officers manage aquaculture and sustainable fishing. ICAR-CIFE is India's premier fisheries research institute.",
      icon: "🐟",
      duration: "BSc Fisheries Science → MSc (5 years)",
      difficulty: "intermediate",
      averageSalary: "₹4–15 LPA",
      jobProspects: "Good — India's aquaculture sector growing 7% annually",
      tags: ["Fisheries", "Marine Biology", "Aquaculture", "Ocean", "ICAR"],
      featured: false,
    },
    // ── LEGAL ───────────────────────────────────────────────────────────────
    {
      title: "Corporate Lawyer",
      category: "Law",
      description: "Advise companies on mergers, acquisitions, contracts, IPOs, and regulatory compliance. Corporate lawyers at top firms (AZB, Cyril Amarchand, Khaitan, JSA) earn the highest salaries in the Indian legal profession.",
      icon: "🏢",
      duration: "5-year BA LLB or 3-year LLB + 3 years associate experience",
      difficulty: "advanced",
      averageSalary: "₹5–25 LPA (partner: ₹50 lakh–2 crore)",
      jobProspects: "Excellent — M&A boom, IPO surge driving corporate law demand",
      tags: ["Corporate Law", "M&A", "IPO", "Contracts", "Legal"],
      featured: false,
    },
    {
      title: "Criminal Defense Lawyer",
      category: "Law",
      description: "Defend clients in criminal cases — from white-collar fraud to serious crimes. India's district courts, High Courts, and Supreme Court are constantly active. High-profile criminal lawyers earn crores per case.",
      icon: "⚖️",
      duration: "5-year BA LLB or 3-year LLB + junior advocacy experience",
      difficulty: "advanced",
      averageSalary: "₹2–15 LPA (starting) → ₹25–100 LPA (established lawyers)",
      jobProspects: "Good — India has 4 crore+ pending court cases",
      tags: ["Criminal Law", "Advocacy", "Court", "Defense", "Legal"],
      featured: false,
    },
    {
      title: "Patent Attorney / IP Lawyer",
      category: "Law",
      description: "Protect intellectual property — patents, trademarks, copyrights, and trade secrets. India's startup boom, pharmaceutical innovation, and software IP disputes are creating massive demand for IP lawyers with technical backgrounds.",
      icon: "📜",
      duration: "5-year BA LLB (or science/engineering + LLB) + Patent Agent exam",
      difficulty: "advanced",
      averageSalary: "₹6–30 LPA",
      jobProspects: "Excellent — startup boom and pharma IP litigation growing",
      tags: ["Patent", "IP", "Intellectual Property", "Trademark", "Legal"],
      featured: false,
    },
    // ── SOCIAL/WELLNESS ─────────────────────────────────────────────────────
    {
      title: "Yoga Instructor / Wellness Coach",
      category: "Health",
      description: "Teach yoga, meditation, and wellness practices. India is the birthplace of yoga — internationally certified Indian yoga instructors earn premium incomes, especially teaching internationally or online. The global wellness industry is $1.8 trillion.",
      icon: "🧘",
      duration: "200-hour Yoga Teacher Training (YTT) certification",
      difficulty: "beginner",
      averageSalary: "₹2–15 LPA (online: $50–200/session globally)",
      jobProspects: "Good — global yoga and wellness industry growing rapidly",
      tags: ["Yoga", "Wellness", "Meditation", "Fitness", "Teaching"],
      featured: false,
    },
    {
      title: "Clinical Psychologist",
      category: "Health",
      description: "Provide therapy and mental health treatment to individuals, families, and groups. India's mental health crisis (197 million people with mental disorders) and growing awareness create huge demand. Private practice and corporate wellness roles pay well.",
      icon: "🧠",
      duration: "BA Psychology → MA Psychology → MPhil Clinical Psychology (7 years total)",
      difficulty: "advanced",
      averageSalary: "₹4–20 LPA (private practice: ₹2,000–10,000/session)",
      jobProspects: "Excellent — severe shortage of mental health professionals in India",
      tags: ["Psychology", "Mental Health", "Therapy", "Counselling", "Clinical"],
      featured: false,
    },
    {
      title: "Occupational Therapist",
      category: "Health",
      description: "Help people with physical or mental disabilities regain independence in daily life. OTs work with children with autism, adults post-stroke, and elderly patients. India's disability population of 2.7 crore is largely underserved.",
      icon: "🤲",
      duration: "4.5-year BOT (Bachelor of Occupational Therapy)",
      difficulty: "intermediate",
      averageSalary: "₹3–12 LPA (abroad: ₹25–40 LPA)",
      jobProspects: "Good — disability rehabilitation sector growing",
      tags: ["Occupational Therapy", "Rehabilitation", "Disability", "Health"],
      featured: false,
    },
    {
      title: "Speech Therapist / Audiologist",
      category: "Health",
      description: "Diagnose and treat speech, language, voice, and swallowing disorders. Children with autism, stuttering, voice disorders — speech therapists transform lives. The profession is severely undersupplied in India with only 20,000 certified practitioners.",
      icon: "🗣️",
      duration: "4.5-year BASLP (Bachelor of Audiology & Speech Language Pathology)",
      difficulty: "intermediate",
      averageSalary: "₹3–12 LPA (abroad: ₹25–50 LPA)",
      jobProspects: "Excellent — critical shortage in India, strong abroad opportunities",
      tags: ["Speech Therapy", "Audiology", "Language", "Rehabilitation", "Health"],
      featured: false,
    },
    {
      title: "Social Worker / NGO Professional",
      category: "Education",
      description: "Create positive social change through community development, child welfare, disaster relief, and advocacy. India has 3 million+ NGOs — UNICEF, Save the Children, CRY, Pratham, and thousands of local organisations seek skilled social workers.",
      icon: "🤝",
      duration: "BSW → MSW (5 years) or any graduation + NGO experience",
      difficulty: "beginner",
      averageSalary: "₹2–10 LPA (international NGO: ₹8–20 LPA)",
      jobProspects: "Good — social sector growing with CSR and international funding",
      tags: ["Social Work", "NGO", "Community", "Welfare", "Development"],
      featured: false,
    },
    // ── DESIGN (MORE) ───────────────────────────────────────────────────────
    {
      title: "Industrial / Product Designer",
      category: "Design",
      description: "Design physical products — consumer electronics, furniture, automobiles, medical devices, and everyday objects. India's manufacturing PLI scheme and 'Make in India' are creating demand for product designers who can make products both functional and beautiful.",
      icon: "🪑",
      duration: "4 years B.Des Industrial Design (NID, IIT-IDC, NIFT)",
      difficulty: "intermediate",
      averageSalary: "₹4–20 LPA",
      jobProspects: "Good — manufacturing growth and product startups driving demand",
      tags: ["Product Design", "Industrial Design", "NID", "Manufacturing", "3D"],
      featured: false,
    },
    {
      title: "Motion Graphics Designer",
      category: "Design",
      description: "Create animated visual content for ads, title sequences, explainer videos, and social media. Every brand needs motion graphics — from YouTube intros to Instagram Reels to TV commercials. Adobe After Effects is the industry standard.",
      icon: "🎞️",
      duration: "Any design background + After Effects / Cinema 4D mastery",
      difficulty: "intermediate",
      averageSalary: "₹3–18 LPA (freelance: ₹5,000–50,000 per video)",
      jobProspects: "Excellent — video content exploding across all platforms",
      tags: ["Motion Graphics", "After Effects", "Animation", "Video", "Design"],
      featured: false,
    },
    // ── EDUCATION ───────────────────────────────────────────────────────────
    {
      title: "Research Scientist / PhD Scholar",
      category: "Education",
      description: "Pursue fundamental and applied research at IITs, IISc, TIFR, CSIR, and universities. India's R&D spending is growing — PhD scholars get ₹31,000–35,000/month fellowship from CSIR/UGC. Post-PhD opens IIT faculty and industry R&D roles.",
      icon: "🔬",
      duration: "Graduation → PG → PhD (8–10 years total)",
      difficulty: "advanced",
      averageSalary: "₹31,000/month fellowship → ₹10–25 LPA (post-PhD)",
      jobProspects: "Good — India's research output growing rapidly",
      tags: ["Research", "PhD", "Science", "IIT", "CSIR"],
      featured: false,
    },
    {
      title: "UX Researcher",
      category: "Design",
      description: "Study how users interact with products and provide insights to design better experiences. UX Research is a fast-growing field in tech — companies like Flipkart, Swiggy, Razorpay, and Google India have dedicated UX research teams.",
      icon: "🔍",
      duration: "Any graduation (psychology or design preferred) + UX research portfolio",
      difficulty: "intermediate",
      averageSalary: "₹6–25 LPA",
      jobProspects: "Growing — product companies investing heavily in user research",
      tags: ["UX Research", "User Testing", "Psychology", "Design", "Usability"],
      featured: false,
    },
    {
      title: "Dietitian / Clinical Nutritionist",
      category: "Health",
      description: "Prescribe therapeutic diets and nutrition plans for patients and wellness clients. India's diabetes epidemic (10 crore+ patients), obesity crisis, and growing health consciousness create massive demand for qualified nutritionists.",
      icon: "🥗",
      duration: "BSc Nutrition & Dietetics → MSc + ICDA registration (5 years)",
      difficulty: "intermediate",
      averageSalary: "₹3–12 LPA (private practice: ₹15–40 LPA)",
      jobProspects: "Excellent — India's preventive healthcare and wellness sector growing",
      tags: ["Nutrition", "Dietetics", "Health", "Wellness", "Clinical"],
      featured: false,
    },
    {
      title: "Cybersecurity Manager / CISO",
      category: "Technology",
      description: "Lead an organisation's cybersecurity strategy as a senior manager or Chief Information Security Officer. With India reporting 13 lakh+ cyber incidents annually, CISOs are among the highest-paid IT executives.",
      icon: "🛡️",
      duration: "4 years CS/IT + CEH/CISSP + 5+ years experience",
      difficulty: "advanced",
      averageSalary: "₹15–60 LPA (CISO at large company: ₹50–1.5 crore)",
      jobProspects: "Outstanding — India's cyber threat landscape growing rapidly",
      tags: ["CISO", "Cybersecurity", "CISSP", "Security Management", "Leadership"],
      featured: false,
    },
    {
      title: "Actuary (Life Insurance)",
      category: "Commerce",
      description: "Specialise in life insurance product pricing, reserving, and valuation. With LIC, HDFC Life, ICICI Pru, Max Life and 23 other life insurers — qualified life actuaries are in exceptional demand and earn top-tier salaries.",
      icon: "📊",
      duration: "Maths/Statistics degree + IAI exams (6–8 years)",
      difficulty: "advanced",
      averageSalary: "₹12–50 LPA (Chief Actuary: ₹50 lakh–2 crore)",
      jobProspects: "Outstanding — only 5,000 actuaries for 50,000+ needed in India",
      tags: ["Actuary", "Life Insurance", "IAI", "Statistics", "Finance"],
      featured: false,
    },
    {
      title: "Fashion Stylist",
      category: "Design",
      description: "Style celebrities, editorial shoots, film sets, and brand campaigns. India's fashion industry and Bollywood create consistent demand for stylists. Celebrity stylists like Anaita Shroff Adajania and Rhea Kapoor built iconic careers.",
      icon: "👗",
      duration: "4-year Fashion Design + 2-3 years assisting an established stylist",
      difficulty: "intermediate",
      averageSalary: "₹2–15 LPA (celebrity styling: ₹1–10 lakh per shoot)",
      jobProspects: "Good — Bollywood, OTT, and fashion brands all need stylists",
      tags: ["Fashion", "Styling", "Bollywood", "Editorial", "Celebrity"],
      featured: false,
    },
    {
      title: "Microbiologist / Virologist",
      category: "Science",
      description: "Study microscopic organisms — bacteria, viruses, fungi, and parasites. Post-COVID, virology and public health microbiology became critical globally. ICMR, NCDC, NIV Pune, and pharma companies like Serum Institute hire microbiologists.",
      icon: "🦠",
      duration: "BSc Microbiology → MSc → PhD (7–9 years for research)",
      difficulty: "advanced",
      averageSalary: "₹3–15 LPA (industry) | ₹6–18 LPA (research/ICMR)",
      jobProspects: "Good — public health importance highlighted post-COVID",
      tags: ["Microbiology", "Virology", "ICMR", "Research", "Pharma"],
      featured: false,
    },
    {
      title: "Clinical Research Associate (CRA)",
      category: "Medical",
      description: "Monitor clinical trials for pharmaceutical companies — ensuring trials are conducted safely and data collected accurately. India runs 200+ clinical trials annually. CRAs earn well and gain global exposure working with MNCs.",
      icon: "📋",
      duration: "BSc Life Sciences / Pharmacy → PGCR certification (3–4 years)",
      difficulty: "intermediate",
      averageSalary: "₹4–20 LPA",
      jobProspects: "Good — India is global hub for clinical trials",
      tags: ["Clinical Research", "Pharma", "Trials", "CRO", "Medical"],
      featured: false,
    },
    {
      title: "Embedded Systems Engineer",
      category: "Technology",
      description: "Program microcontrollers and embedded software for IoT devices, automobiles, medical equipment, and consumer electronics. Every smart device — from your AC to the Mars rover — runs on embedded software. High demand in automotive and IoT sectors.",
      icon: "🔌",
      duration: "4 years B.Tech ECE/CS + C/C++/embedded specialisation",
      difficulty: "advanced",
      averageSalary: "₹5–25 LPA",
      jobProspects: "Excellent — IoT and automotive electronics booming",
      tags: ["Embedded", "IoT", "C++", "Microcontroller", "RTOS"],
      featured: false,
    },
    {
      title: "Public Health Professional",
      category: "Medical",
      description: "Prevent disease and promote health at community and population level. India's National Health Mission, COVID-19 response, and healthcare infrastructure expansion need thousands of public health professionals annually.",
      icon: "🏥",
      duration: "MBBS + MPH / or any science degree + MPH (2–5 years)",
      difficulty: "intermediate",
      averageSalary: "₹4–18 LPA",
      jobProspects: "Growing — government health programs expanding",
      tags: ["Public Health", "Epidemiology", "MPH", "WHO", "Health Policy"],
      featured: false,
    },
    {
      title: "Textile / Fashion Technology Engineer",
      category: "Engineering",
      description: "Design and engineer textile fibres, fabrics, dyes, and manufacturing processes. India is the world's 2nd largest textile exporter — NIT Jalandhar, NIFT, and IIT Delhi offer excellent textile engineering programs.",
      icon: "🧵",
      duration: "4 years B.Tech Textile Technology",
      difficulty: "intermediate",
      averageSalary: "₹3–15 LPA",
      jobProspects: "Good — India's textile exports growing under PLI scheme",
      tags: ["Textile", "Fabric", "Manufacturing", "Engineering", "Export"],
      featured: false,
    },
    {
      title: "Nuclear / Power Plant Engineer",
      category: "Engineering",
      description: "Work at nuclear power plants, thermal stations, and renewable energy facilities. India plans 20+ new nuclear reactors by 2040. NPCIL, NTPC, and BHEL offer stable, well-paying careers in power engineering.",
      icon: "⚛️",
      duration: "4 years B.Tech Mechanical/Electrical/Nuclear Engineering",
      difficulty: "advanced",
      averageSalary: "₹6–20 LPA",
      jobProspects: "Good — India's power sector expanding with nuclear and renewable",
      tags: ["Nuclear", "Power", "NPCIL", "NTPC", "Engineering"],
      featured: false,
    },
    {
      title: "Tax Consultant / GST Expert",
      category: "Commerce",
      description: "File returns, optimise tax planning, and ensure compliance for individuals and businesses. India's GST regime (5,000+ pages of rules) and complex income tax laws create steady demand for skilled tax consultants.",
      icon: "📑",
      duration: "BCom + CA/CS (preferred) or Tax Practitioner certification",
      difficulty: "intermediate",
      averageSalary: "₹3–15 LPA (own practice: ₹10–50 LPA)",
      jobProspects: "Excellent — every business needs tax compliance",
      tags: ["Tax", "GST", "Income Tax", "Compliance", "CA"],
      featured: false,
    },
  ]).returning();

  logger.info(`Inserted ${careers.length} careers`);

  // Helper
  const find = (title: string) => {
    const c = careers.find((c) => c.title === title);
    if (!c) throw new Error(`Career not found: ${title}`);
    return c;
  };

  // ── SOFTWARE ENGINEER ────────────────────────────────────────────────────────
  const sw = find("Software Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: sw.id, title: "Class 10 → Choose PCM Stream", description: "Select Science with PCM. Focus on Maths — the language of coding. Start with basic Python or Scratch on the side.", duration: "Class 10–11", phase: "Foundation", order: 1, skills: ["Mathematics", "Basic Computer", "English"] },
    { careerId: sw.id, title: "Class 11–12: Prepare for JEE + Learn Coding", description: "Study PCM rigorously for JEE. Simultaneously learn Python or C++ on free platforms like freeCodeCamp. Build small projects.", duration: "2 years", phase: "Foundation", order: 2, skills: ["Physics", "Chemistry", "Mathematics", "Python Basics"] },
    { careerId: sw.id, title: "Crack JEE & Join B.Tech CS", description: "IIT/NIT via JEE Advanced/Main. Alternatively BCA, BSc CS, or private engineering colleges. Don't let college brand stop you — skills matter more.", duration: "May–June of Class 12", phase: "Entrance", order: 3, skills: ["JEE Preparation", "Problem Solving"] },
    { careerId: sw.id, title: "B.Tech Computer Science (4 years)", description: "Master DSA, DBMS, OS, Computer Networks. Build 3–5 real projects. Do GitHub commits daily. Apply for internships every summer.", duration: "4 years", phase: "Degree", order: 4, skills: ["Java/Python", "DSA", "Web Dev", "SQL", "Git"] },
    { careerId: sw.id, title: "Internships & Open Source", description: "Apply at startups, mid-tier companies, and FAANG internship programs. Contribute to open source (GitHub). Build a strong portfolio.", duration: "During B.Tech", phase: "Experience", order: 5, skills: ["React/Node.js", "System Design", "Communication"] },
    { careerId: sw.id, title: "Campus Placement / Job Search", description: "Crack coding interviews: LeetCode 300+ problems. Target FAANG (₹20–50 LPA) or product companies. Service companies (TCS, Infosys) as backup.", duration: "Final year", phase: "Career", order: 6, skills: ["DSA", "System Design", "Interview Skills"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: sw.id, title: "Complete Software Engineer Roadmap 2025 — Zero to Job", url: "https://www.youtube.com/watch?v=ysEN5RaKOlA", channelName: "Apna College", description: "Full roadmap from Class 10 to software engineer job with salary guide" },
    { careerId: sw.id, title: "DSA Full Course for Placements — Free", url: "https://www.youtube.com/watch?v=rZ41y93P2Qo", channelName: "Kunal Kushwaha", description: "Complete Data Structures & Algorithms course — 45 hours" },
    { careerId: sw.id, title: "How I Got Into Google India — ₹50 LPA Package", url: "https://www.youtube.com/watch?v=QgNe_oGWsrI", channelName: "TechWithNana", description: "Real story of cracking FAANG interview and landing top package" },
    { careerId: sw.id, title: "Web Development Full Course 2025 — HTML to React", url: "https://www.youtube.com/watch?v=ZxKM3DCV2kE", channelName: "CodeWithHarry", description: "Complete web development course in Hindi — beginner to pro" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: sw.id, question: "Do I need JEE to become a Software Engineer?", answer: "No! JEE is for IIT/NIT admission only. You can also do BCA, BSc CS, or join private colleges through state exams. Many top engineers didn't go to IIT — skills matter more than college." },
    { careerId: sw.id, question: "What programming language should I learn first?", answer: "Start with Python — beginner-friendly, widely used, and great for Data Science/AI. Then learn JavaScript for web development. Avoid jumping between too many languages early on." },
    { careerId: sw.id, question: "What is the salary for a fresher software engineer?", answer: "Service companies (TCS, Infosys): ₹3–5 LPA. Mid-tier product companies: ₹6–15 LPA. Top companies (Google, Microsoft, Amazon India): ₹20–50 LPA. IIT graduates at FAANG: ₹50 LPA–1 Crore+." },
  ]);

  // ── DATA SCIENTIST ────────────────────────────────────────────────────────────
  const ds = find("Data Scientist / AI Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: ds.id, title: "Class 10–12: Build Math Foundation", description: "Strengthen Maths and Statistics — the backbone of Data Science. Choose PCM in Class 11. Excel in Probability and Statistics.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Statistics", "Probability"] },
    { careerId: ds.id, title: "Graduate in CS/Statistics/Maths", description: "B.Tech CS, BSc Statistics, or BSc Mathematics. Learn Python basics and SQL during your degree. Join Kaggle competitions.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Python", "SQL", "Statistics", "Linear Algebra"] },
    { careerId: ds.id, title: "Master Data Science Skills", description: "Learn: Python (Pandas, NumPy, Matplotlib), Machine Learning (Scikit-learn), Deep Learning (TensorFlow/PyTorch), SQL. Take Coursera/edX courses.", duration: "6–12 months", phase: "Skills", order: 3, skills: ["ML", "Deep Learning", "Python", "Pandas"] },
    { careerId: ds.id, title: "Build Projects & Kaggle Profile", description: "Complete 5+ real data projects. Participate in Kaggle competitions. Build an end-to-end ML project. Create a GitHub portfolio.", duration: "3–6 months", phase: "Projects", order: 4, skills: ["EDA", "Model Building", "Kaggle", "GitHub"] },
    { careerId: ds.id, title: "Internship / Entry-Level Role", description: "Apply for Data Analyst → Data Scientist roles. First job might be as Data Analyst (₹4–8 LPA). Build 1–2 years experience to move to Data Scientist (₹8–20 LPA).", duration: "First 1–2 years", phase: "Career", order: 5, skills: ["Data Analysis", "ML Deployment", "Communication"] },
    { careerId: ds.id, title: "Specialize in AI/ML", description: "Specialize in NLP, Computer Vision, LLMs, or Reinforcement Learning. Consider MTech or MS abroad for research roles. Target AI Engineer positions.", duration: "Ongoing", phase: "Specialization", order: 6, skills: ["NLP", "Computer Vision", "LLMs", "MLOps"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: ds.id, title: "Data Science Roadmap 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=7IgVGSaQPaw", channelName: "Ken Jee", description: "Complete data science career roadmap from zero to job" },
    { careerId: ds.id, title: "Machine Learning Course in Hindi — Full Tutorial", url: "https://www.youtube.com/watch?v=7uwa9aPbBRU", channelName: "CampusX", description: "Full ML course in Hindi — theory + code from beginner to advanced" },
    { careerId: ds.id, title: "How I Got a Data Science Job Without a CS Degree", url: "https://www.youtube.com/watch?v=eTxyviU0Ddo", channelName: "Tina Huang", description: "Real story of breaking into data science from a non-CS background" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: ds.id, question: "Can a Commerce or Arts student become a Data Scientist?", answer: "Yes! If you're willing to learn Python and Statistics. Many top data scientists come from non-CS backgrounds. Free resources like Coursera, fast.ai, and YouTube are sufficient to start." },
    { careerId: ds.id, question: "What is the difference between Data Analyst and Data Scientist?", answer: "Data Analyst: analyzes existing data, creates dashboards, uses SQL/Excel (₹4–10 LPA). Data Scientist: builds predictive ML models, more complex math needed (₹8–25 LPA). Good entry path: Analyst → Scientist." },
  ]);

  // ── CYBERSECURITY ─────────────────────────────────────────────────────────────
  const cyber = find("Cybersecurity Analyst");
  await db.insert(roadmapStepsTable).values([
    { careerId: cyber.id, title: "Class 10–12: Choose PCM or PCM+CS", description: "Science stream with Computer Science. Learn basics of networking and Linux. Start with free Cybersecurity courses on Cybrary or TryHackMe.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Networking Basics", "Linux", "Computer Science"] },
    { careerId: cyber.id, title: "Graduate in CS/IT/Cybersecurity", description: "B.Tech CS/IT with a focus on security subjects. Learn networking (TCP/IP, DNS, HTTP), Linux administration, and basic programming (Python).", duration: "4 years", phase: "Degree", order: 2, skills: ["Networking", "Linux", "Python", "Security Fundamentals"] },
    { careerId: cyber.id, title: "Practice on Hack-the-Box / TryHackMe", description: "Solve real hacking challenges on platforms like HackTheBox, TryHackMe, and PicoCTF. This hands-on experience is more valuable than any course.", duration: "6–12 months", phase: "Practice", order: 3, skills: ["Penetration Testing", "CTF", "Ethical Hacking"] },
    { careerId: cyber.id, title: "Get CEH or CompTIA Security+ Certification", description: "Certified Ethical Hacker (CEH) from EC-Council or CompTIA Security+ are the most valued entry-level certifications. They open doors to cybersecurity jobs.", duration: "3–6 months", phase: "Certification", order: 4, skills: ["CEH", "CompTIA Security+", "VAPT"] },
    { careerId: cyber.id, title: "Cybersecurity Analyst / Penetration Tester", description: "Land a job as SOC Analyst (₹4–8 LPA) → Penetration Tester (₹6–15 LPA) → Security Engineer (₹12–25 LPA). Bug bounty hunting on HackerOne for side income.", duration: "Career", phase: "Career", order: 5, skills: ["Incident Response", "SIEM", "Malware Analysis"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: cyber.id, title: "How to Start a Career in Cybersecurity 2025", url: "https://www.youtube.com/watch?v=a83ASGn_V_s", channelName: "NetworkChuck", description: "Complete cybersecurity career guide from a professional" },
    { careerId: cyber.id, title: "Ethical Hacking Full Course — Free", url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE", channelName: "freeCodeCamp", description: "14-hour ethical hacking course using Kali Linux" },
    { careerId: cyber.id, title: "Cybersecurity Roadmap for Indian Students", url: "https://www.youtube.com/watch?v=Mj-0Q2rOeEg", channelName: "Simply Learn", description: "Cybersecurity career path explained for Indian students" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: cyber.id, question: "Is ethical hacking legal in India?", answer: "Yes! Ethical hacking (penetration testing) with written permission is completely legal. Bug bounty programs on platforms like HackerOne and Bugcrowd let you hack legally and get paid." },
    { careerId: cyber.id, question: "Do I need a degree for cybersecurity?", answer: "Not mandatory. Many cybersecurity professionals are self-taught with certifications (CEH, OSCP, CompTIA Security+). However, a CS/IT degree helps with foundational knowledge." },
  ]);

  // ── DOCTOR ────────────────────────────────────────────────────────────────────
  const doc = find("Doctor (MBBS)");
  await db.insert(roadmapStepsTable).values([
    { careerId: doc.id, title: "Class 10 → Choose PCB Stream", description: "Select Science with Biology (PCB). Maths optional but helpful. Biology is the most critical subject — love it or find another path.", duration: "Class 10–11", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics"] },
    { careerId: doc.id, title: "Class 11–12: NEET Preparation", description: "NCERT Biology is the Bible for NEET. Study all chapters thoroughly. Join NEET coaching (Allen, Aakash, Physics Wallah). Solve 10,000+ MCQs.", duration: "2 years", phase: "Foundation", order: 2, skills: ["Biology (NCERT)", "Chemistry", "Physics", "NEET PYQs"] },
    { careerId: doc.id, title: "Crack NEET-UG", description: "NEET: 720 marks total. AIIMS needs 700+. Government college: 550+. Attempt multiple times if needed — no attempt limit. Persistence wins.", duration: "May of Class 12", phase: "Entrance", order: 3, skills: ["NEET Strategy", "Time Management", "Mock Tests"] },
    { careerId: doc.id, title: "MBBS (5.5 years)", description: "4.5 years of theory + clinical training + 1 year compulsory internship. Study anatomy, physiology, pharmacology, surgery, and all specialties.", duration: "5.5 years", phase: "Degree", order: 4, skills: ["Clinical Skills", "Patient Care", "Medical Knowledge"] },
    { careerId: doc.id, title: "NEET-PG for Specialization (Optional)", description: "For MD/MS specialization in India: crack NEET-PG. For abroad: USMLE (USA), PLAB (UK), AMC (Australia). PG specialist earns ₹15–80 LPA.", duration: "1–3 years", phase: "Specialization", order: 5, skills: ["Specialization", "Research", "Advanced Clinical Skills"] },
    { careerId: doc.id, title: "Government Service / Private Practice / Clinic", description: "Join government hospital, private hospital, or start your own clinic. Rural service mandatory in some states. Specialists can earn ₹20–80 LPA.", duration: "Lifelong career", phase: "Career", order: 6, skills: ["Diagnosis", "Treatment", "Leadership", "Empathy"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: doc.id, title: "NEET 2025 Complete Preparation Strategy — From Scratch", url: "https://www.youtube.com/watch?v=JHyMtH7pNt0", channelName: "Physics Wallah", description: "Complete NEET strategy by Alakh Pandey — free NEET course overview" },
    { careerId: doc.id, title: "MBBS Student Life in India — Real Day in the Life", url: "https://www.youtube.com/watch?v=2UiE86xMOUI", channelName: "Dr. Animesh", description: "Real day-in-the-life of MBBS student — what to expect" },
    { careerId: doc.id, title: "AIIMS vs Private Medical College — Which is Better?", url: "https://www.youtube.com/watch?v=9N3Ck_rNtpI", channelName: "Medico", description: "Government vs private medical college comparison with fees" },
    { careerId: doc.id, title: "How to Score 700+ in NEET — Topper Strategy", url: "https://www.youtube.com/watch?v=kBPkMBFzh_I", channelName: "Unacademy NEET", description: "NEET toppers share their exact strategy to score 700+" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: doc.id, question: "How many times can I attempt NEET?", answer: "There is no limit on NEET attempts as per latest NTA guidelines. You can attempt as many times as needed. Many successful doctors cracked NEET in their 2nd or 3rd attempt." },
    { careerId: doc.id, question: "What is the fee for MBBS in government college?", answer: "Government college: ₹10,000–50,000/year (very affordable). AIIMS: ₹1,628/year total! Private college: ₹5–25 lakhs/year. Scholarships available for reserved categories." },
    { careerId: doc.id, question: "Can I become a doctor without NEET?", answer: "No. NEET is mandatory for all medical admissions in India including MBBS, BDS, BAMS, BHMS as per Supreme Court ruling. There are no exceptions." },
  ]);

  // ── CA ────────────────────────────────────────────────────────────────────────
  const ca = find("Chartered Accountant (CA)");
  await db.insert(roadmapStepsTable).values([
    { careerId: ca.id, title: "Class 10 → Choose Commerce Stream", description: "Take Commerce with Accountancy, Business Studies, Economics, and Maths. Build strong accounting foundations from Class 11 itself.", duration: "Class 10–11", phase: "Foundation", order: 1, skills: ["Accountancy", "Business Studies", "Economics", "Maths"] },
    { careerId: ca.id, title: "CA Foundation (After Class 12)", description: "Register with ICAI. Appear for CA Foundation: Accounting, Business Laws, Maths, Business Economics. 4 papers. Pass in first/second attempt — 35% pass rate.", duration: "4–6 months", phase: "Foundation", order: 2, skills: ["Accounting Principles", "Business Law", "Quantitative Aptitude"] },
    { careerId: ca.id, title: "CA Intermediate (2.5 years)", description: "6 papers in 2 groups: Advanced Accounting, Audit, Taxation (GST+Income Tax), Cost Management, Law, EIS & SM. Article training begins during Intermediate.", duration: "2.5 years", phase: "Intermediate", order: 3, skills: ["Advanced Accounting", "Taxation", "Audit", "Financial Management"] },
    { careerId: ca.id, title: "3 Years Articleship Training", description: "Mandatory 3-year practical training under a registered CA firm. Learn real-world accounting, auditing, GST filing, and income tax. Paid ₹3,000–15,000/month stipend.", duration: "3 years", phase: "Training", order: 4, skills: ["Tally/SAP", "GST Filing", "Income Tax Returns", "Audit"] },
    { careerId: ca.id, title: "CA Final Exam", description: "6 papers including Financial Reporting, Strategic FM, Direct & Indirect Taxes, Advanced Audit. Both groups required. Only 5–8% pass rate — very tough but worth it.", duration: "During/after articleship", phase: "Final", order: 5, skills: ["Strategic Management", "Advanced Taxation", "Financial Reporting"] },
    { careerId: ca.id, title: "CA Practice / Industry Job", description: "Big 4 firms (Deloitte, KPMG, PwC, EY): ₹8–15 LPA. Industry CFO path: ₹20–50 LPA. Own CA practice: ₹5–40 LPA. Only ~80,000 CAs in India — massive demand.", duration: "Lifelong career", phase: "Career", order: 6, skills: ["Client Management", "Tax Planning", "Financial Advisory"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: ca.id, title: "CA Journey Explained — Foundation to Final 2025", url: "https://www.youtube.com/watch?v=r8MdvJFSE1Q", channelName: "CA Wallah by PW", description: "Complete CA journey explained — all stages, time, difficulty" },
    { careerId: ca.id, title: "How to Clear CA in First Attempt — Topper Strategy", url: "https://www.youtube.com/watch?v=P3qhFpyxODE", channelName: "ICAI Official", description: "All India toppers share their strategy for CA Foundation and Intermediate" },
    { careerId: ca.id, title: "CA vs MBA — Which is Better for Your Career?", url: "https://www.youtube.com/watch?v=RNnE7EWrXsI", channelName: "Finology", description: "Detailed CA vs MBA comparison — salary, time, difficulty, career" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: ca.id, question: "Can a Science student become a CA?", answer: "Yes! CA has no stream restriction. Students from Science, Commerce, or Arts can appear for CA Foundation after Class 12. Many engineers pursue CA for a finance + tech career." },
    { careerId: ca.id, question: "What is the pass percentage for CA exams?", answer: "CA Foundation: ~30–35%. CA Intermediate: ~10–15%. CA Final: ~5–8%. Very tough, but only ~80,000 CAs in India — supply is far lower than demand, making it extremely rewarding." },
  ]);

  // ── IAS ───────────────────────────────────────────────────────────────────────
  const ias = find("IAS / Civil Services");
  await db.insert(roadmapStepsTable).values([
    { careerId: ias.id, title: "Choose Any Stream After 10th", description: "Any stream works for UPSC — Science, Commerce, or Arts. Arts students often have an advantage in GS papers. Build reading habits from school.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Current Affairs", "Reading", "General Knowledge"] },
    { careerId: ias.id, title: "Graduation in Any Subject", description: "Complete graduation in any subject — BA, BSc, BCom, B.Tech. Minimum qualification for UPSC is graduation. Use these years to read NCERTs cover to cover.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["NCERT Books", "Current Affairs", "Essay Writing"] },
    { careerId: ias.id, title: "1–2 Year Dedicated UPSC Preparation", description: "Study GS Papers 1–4 (History, Geography, Polity, Economy, Science, Ethics). Optional subject (your choice). Daily newspaper + NCERT revision. Join test series.", duration: "12–24 months", phase: "Preparation", order: 3, skills: ["History", "Geography", "Polity", "Economy", "Ethics"] },
    { careerId: ias.id, title: "UPSC Prelims (CSE)", description: "Two papers: GS Paper 1 (100 Qs, 200 marks) + CSAT (qualifying). ~500,000 candidates appear, ~15,000 qualify for Mains. Negative marking: 1/3 for wrong answers.", duration: "June each year", phase: "Prelims", order: 4, skills: ["Current Affairs", "GS", "CSAT"] },
    { careerId: ias.id, title: "UPSC Mains + Interview", description: "9 papers: Essay, GS 1–4, Optional (2 papers), Hindi/regional language, English. Then a 30-min personality test. ~2,500 appear for interview, ~1,000 selected.", duration: "October–April", phase: "Mains", order: 5, skills: ["Essay Writing", "Answer Writing", "Optional Subject"] },
    { careerId: ias.id, title: "LBSNAA Training → IAS Posting", description: "After selection, join Lal Bahadur Shastri National Academy of Administration (LBSNAA) Mussoorie for 2-year training. Then allotted to a state cadre as District Collector.", duration: "2 years", phase: "Career", order: 6, skills: ["Administration", "Leadership", "Policy Making"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: ias.id, title: "UPSC Preparation Strategy 2025 — Complete Roadmap", url: "https://www.youtube.com/watch?v=wJ0jUSVDPCo", channelName: "StudyIQ IAS", description: "Complete UPSC CSE preparation roadmap by IAS officers" },
    { careerId: ias.id, title: "How I Cracked IAS in First Attempt — AIR 1 Story", url: "https://www.youtube.com/watch?v=eMX3aW43bX0", channelName: "Unacademy IAS", description: "All India Rank 1 shares complete preparation strategy" },
    { careerId: ias.id, title: "IAS Salary, Life, and Perks Explained", url: "https://www.youtube.com/watch?v=ZI1eZiJH_Mo", channelName: "Drishti IAS", description: "Real salary, allowances, bungalow, car, and perks of an IAS officer" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: ias.id, question: "What is the age limit for UPSC?", answer: "General: 21–32 years. OBC: 21–35 years. SC/ST: 21–37 years. EWS: 21–32 years. Attempts: General (6), OBC (9), SC/ST (unlimited until age limit). You have many chances!" },
    { careerId: ias.id, question: "Is UPSC possible without coaching?", answer: "Yes! Many IAS officers cracked UPSC without coaching. Free resources: NCERT books, The Hindu/Indian Express newspapers, YouTube (Drishti IAS, StudyIQ), UPSC official PYQs. Coaching helps but isn't mandatory." },
    { careerId: ias.id, question: "Which optional subject should I choose for UPSC?", answer: "Choose based on: (1) your graduation subject, (2) availability of resources, (3) your interest. Most popular: Public Administration, Geography, History, Sociology, Political Science, PSIR. Scoring optionals: Maths, Anthropology, Literature subjects." },
  ]);

  // ── MBA ───────────────────────────────────────────────────────────────────────
  const mba = find("MBA Professional");
  await db.insert(roadmapStepsTable).values([
    { careerId: mba.id, title: "Class 10–12: Any Stream", description: "MBA accepts students from any stream — Science, Commerce, or Arts. Focus on developing communication, leadership, and analytical skills from school.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Communication", "Leadership", "Analytical Thinking"] },
    { careerId: mba.id, title: "Graduation in Any Subject", description: "Complete graduation (minimum 50% for most IIMs). Common backgrounds: BBA, BCom, B.Tech, BA. B.Tech students from IITs have strong placement from IIMs.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Domain Knowledge", "Problem Solving", "Teamwork"] },
    { careerId: mba.id, title: "2+ Years Work Experience (Recommended)", description: "IIMs prefer candidates with 2–3 years of work experience. It makes your profile stronger and interview answers richer. Not mandatory but highly recommended.", duration: "2–3 years", phase: "Experience", order: 3, skills: ["Industry Knowledge", "Leadership", "Management"] },
    { careerId: mba.id, title: "Crack CAT / GMAT / MAT", description: "CAT: IIMs need 99+ percentile. GMAT: for IIM Executive programs and international schools. XAT (XLRI), SNAP (Symbiosis), NMAT (NMIMS) as alternatives. Prepare 6–12 months.", duration: "6–12 months prep", phase: "Entrance", order: 4, skills: ["Quantitative Ability", "VARC", "Logical Reasoning"] },
    { careerId: mba.id, title: "2-Year MBA Program", description: "Specialize in Finance, Marketing, Operations, HR, or Strategy. Intense case studies, group discussions, live projects. Summer internship (₹50,000–2 lakh/month at top firms).", duration: "2 years", phase: "MBA", order: 5, skills: ["Strategy", "Finance", "Marketing", "Leadership", "Networking"] },
    { careerId: mba.id, title: "Placement / Career", description: "IIM A/B/C: average ₹25–35 LPA (top: ₹1 Crore+). IIM L/K/I/M: ₹18–25 LPA. Top B-Schools: ₹12–20 LPA. Roles: Consulting, Investment Banking, Product Management, Brand Management.", duration: "Career", phase: "Career", order: 6, skills: ["Consulting", "Strategy", "General Management"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: mba.id, title: "CAT 2025 Preparation Strategy — Zero to 99 Percentile", url: "https://www.youtube.com/watch?v=p3RtsFYNYoM", channelName: "iQuanta CAT", description: "Complete CAT preparation guide — quantitative, verbal, and LRDI" },
    { careerId: mba.id, title: "IIM Life — What Actually Happens at IIM?", url: "https://www.youtube.com/watch?v=2bGHGfHh94Q", channelName: "IIM Students", description: "Real student experience at IIM — academics, placements, and culture" },
    { careerId: mba.id, title: "MBA vs CA vs CFA — Which is Better?", url: "https://www.youtube.com/watch?v=5OHdvJAP-A4", channelName: "Finology", description: "Detailed comparison of top finance and management qualifications" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: mba.id, question: "Can an Arts student do MBA from IIM?", answer: "Absolutely! IIMs have students from all backgrounds — Engineering, Commerce, Arts, Medical. What matters is your CAT percentile, work experience, academic record, and personality shown in WAT-PI." },
    { careerId: mba.id, question: "What CAT score do I need for IIM Ahmedabad?", answer: "IIM A typically requires 99+ percentile in CAT, strong work experience (2–3 years helps), good academic record, and excellent WAT-PI performance. They look at the overall profile, not just CAT score." },
  ]);

  // ── LAWYER ────────────────────────────────────────────────────────────────────
  const law = find("Lawyer / Advocate");
  await db.insert(roadmapStepsTable).values([
    { careerId: law.id, title: "Class 10–12: Any Stream (Arts Preferred)", description: "Arts/Humanities gives advantage — History, Political Science, Sociology are helpful. But PCM/PCB students can also become lawyers. Focus on reading, writing, and debating.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["English", "Current Affairs", "Debate", "Reading"] },
    { careerId: law.id, title: "Crack CLAT for NLU (5-year BA-LLB)", description: "CLAT: Common Law Admission Test for National Law Universities (NLUs). 150 questions: English, GK/Current Affairs, Legal Reasoning, Quantitative Techniques. Top NLUs: NLSIU Bangalore, NALSAR Hyderabad, NLU Delhi.", duration: "1 year prep", phase: "Entrance", order: 2, skills: ["Legal Reasoning", "English", "Current Affairs", "Logical Reasoning"] },
    { careerId: law.id, title: "5-Year Integrated BA-LLB / BBA-LLB", description: "Study Constitutional Law, Contract Law, Criminal Law, Tort, Corporate Law, IPR. Participate in moots, debates. Intern at law firms and courts every summer.", duration: "5 years", phase: "Degree", order: 3, skills: ["Legal Research", "Moot Court", "Case Analysis", "Drafting"] },
    { careerId: law.id, title: "Enroll at Bar Council of India", description: "After LLB, enroll at State Bar Council to practice. All India Bar Examination (AIBE) is required. Start as a junior under a senior advocate to learn practical skills.", duration: "6 months", phase: "Enrollment", order: 4, skills: ["AIBE", "Bar Enrollment", "Advocacy"] },
    { careerId: law.id, title: "Practice / Corporate Law / Litigation", description: "Two paths: Litigation (court practice, ₹3–50 LPA over career) or Corporate Law (join a law firm, ₹8–40 LPA). Tier-1 law firms: AZB & Partners, Cyril Amarchand, Trilegal. LLM for specialization.", duration: "Lifelong career", phase: "Career", order: 5, skills: ["Advocacy", "Negotiation", "Legal Research", "Client Management"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: law.id, title: "CLAT 2025 Complete Preparation Guide", url: "https://www.youtube.com/watch?v=JzY9R4HFQ9M", channelName: "LegalEdge CLAT", description: "Complete CLAT preparation strategy — legal reasoning, GK, and English" },
    { careerId: law.id, title: "Life of a Lawyer in India — Reality vs Expectations", url: "https://www.youtube.com/watch?v=hWq_L7nJITk", channelName: "Legal Talks India", description: "Real talk about a lawyer's life — income, work, and growth" },
    { careerId: law.id, title: "Corporate Law vs Litigation — Which is Better?", url: "https://www.youtube.com/watch?v=T5vOXKhF_HU", channelName: "LawSikho", description: "Detailed comparison of corporate law firm career vs court litigation" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: law.id, question: "Is law a good career in India?", answer: "Absolutely! Corporate lawyers at Tier-1 firms earn ₹10–40 LPA. Senior advocates earn crores. With India's growing economy and increasing litigation, law is a strong career. It just takes time to build — first 3–5 years are tough." },
    { careerId: law.id, question: "What is the difference between LLB and BA-LLB?", answer: "BA-LLB (5 years): integrated course after 12th, starts law from Year 1. LLB (3 years): after graduation, more focused purely on law. Most students prefer 5-year BA-LLB via CLAT as it's faster overall." },
  ]);

  // ── UI/UX DESIGNER ────────────────────────────────────────────────────────────
  const uiux = find("UI/UX Designer");
  await db.insert(roadmapStepsTable).values([
    { careerId: uiux.id, title: "Class 10–12: Any Stream", description: "UI/UX is open to all streams! Develop eye for design, observation, and empathy. Start using apps critically — what works, what doesn't, and why.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Observation", "Creativity", "English", "Basic Computer"] },
    { careerId: uiux.id, title: "Degree in Design / CS / BCA", description: "BDes (NID, Pearl Academy), B.Tech CS, or BCA. Even non-design degrees work if you build skills. Apply for NID/NIF via UCEED entrance exam.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Design Principles", "Color Theory", "Typography", "Computer Skills"] },
    { careerId: uiux.id, title: "Learn UI/UX Tools", description: "Master Figma (industry standard), Adobe XD, Principle. Learn UX research methods, wireframing, prototyping, usability testing. Take Google UX Design Certificate on Coursera.", duration: "3–6 months", phase: "Skills", order: 3, skills: ["Figma", "Adobe XD", "Wireframing", "Prototyping", "User Research"] },
    { careerId: uiux.id, title: "Build a Portfolio of 5+ Projects", description: "Create case studies for 5+ projects — show your design process, not just final screens. Redesign existing apps. Take on freelance projects. Contribute to open-source design.", duration: "3–6 months", phase: "Portfolio", order: 4, skills: ["Case Studies", "Portfolio Design", "Storytelling"] },
    { careerId: uiux.id, title: "Land Your First UI/UX Job", description: "Apply as Junior UI/UX Designer (₹3–6 LPA) → UI/UX Designer (₹6–15 LPA) → Senior/Lead (₹15–25 LPA) → Design Manager (₹20–40 LPA). Strong portfolio beats degree every time.", duration: "Career", phase: "Career", order: 5, skills: ["Client Communication", "Feedback Iteration", "Agile", "Design Systems"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: uiux.id, title: "UI/UX Design Career Roadmap 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=c9Wg6Cb_YlU", channelName: "DesignCourse", description: "Complete UI/UX design career path from zero to employed" },
    { careerId: uiux.id, title: "Figma for Beginners — Full Course 2025", url: "https://www.youtube.com/watch?v=FTFaQWZBqQ8", channelName: "Figma", description: "Official Figma beginner course — master the industry standard tool" },
    { careerId: uiux.id, title: "How I Got a UI/UX Job with No Experience", url: "https://www.youtube.com/watch?v=6dRao95I-EM", channelName: "Aliena Cai", description: "How to break into UX design without a design degree" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: uiux.id, question: "Do I need a design degree to become a UI/UX designer?", answer: "No! Many top designers are self-taught. What matters is your portfolio. Take Google's free UX Design Certificate on Coursera, master Figma, and build 5+ case studies. Skills > degree in design." },
    { careerId: uiux.id, question: "What is the difference between UI and UX design?", answer: "UX (User Experience): focuses on the overall feel, research, wireframes, user flows — solving problems. UI (User Interface): focuses on visual design, colors, typography, final screens — making it beautiful. Most jobs need both skills." },
  ]);

  // ── DEFENCE OFFICER ────────────────────────────────────────────────────────────
  const defence = find("Defence Officer (Army/Navy/Air Force)");
  await db.insert(roadmapStepsTable).values([
    { careerId: defence.id, title: "Class 10–12: Science Stream (PCM)", description: "Choose PCM for maximum options. NDA requires PCM after 12th for technical branches. Keep fitness levels high from school — physical fitness is critical.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["PCM", "Physical Fitness", "Discipline", "English"] },
    { careerId: defence.id, title: "NDA After 12th (Age 16.5–19.5)", description: "National Defence Academy: written exam + SSB interview. 400-mark Maths + 900-mark GAT (English, GK, Physics). 5% success rate. Top 6,000 go to SSB, ~330 selected.", duration: "6 months prep", phase: "NDA", order: 2, skills: ["Maths", "General Knowledge", "English", "Physical Fitness"] },
    { careerId: defence.id, title: "SSB Interview (5 days)", description: "Services Selection Board: psychological tests, group discussions, group tasks, personal interview. Tests leadership, teamwork, and Officer Like Qualities (OLQs). Most important stage.", duration: "5 days", phase: "SSB", order: 3, skills: ["Leadership", "Teamwork", "Communication", "Physical Fitness"] },
    { careerId: defence.id, title: "NDA Training (3 years at Pune)", description: "Joint training for Army, Navy, Air Force. Academics + physical training. BA/BSc degree on completion. Then service-specific training (IMA, INA, AFA).", duration: "3 years", phase: "Training", order: 4, skills: ["Military Training", "Academics", "Leadership"] },
    { careerId: defence.id, title: "Commission as Officer", description: "Commissioned as Lieutenant (Army), Sub-Lieutenant (Navy), Flying Officer (Air Force). Salary: ₹56,100/month + HRA + DA + ration + free medical + accommodation. Total CTC: ₹12–15 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Command", "Operations", "Leadership", "Crisis Management"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: defence.id, title: "NDA 2025 Complete Guide — Eligibility, Syllabus, Strategy", url: "https://www.youtube.com/watch?v=yf3rGkO1P4E", channelName: "Adda247 Defence", description: "Complete NDA 2025 preparation guide by defence coaching experts" },
    { careerId: defence.id, title: "SSB Interview Complete Preparation — 5-Day Process", url: "https://www.youtube.com/watch?v=3gRAneDz8Y0", channelName: "SSBCrack", description: "Complete SSB interview preparation — psychology tests, GTO, interview" },
    { careerId: defence.id, title: "Life of an Army Officer in India — Salary, Perks, Reality", url: "https://www.youtube.com/watch?v=8n_5Vp9E1Xc", channelName: "Ex-Army Officer", description: "Real salary, life, benefits, and career growth as an Indian Army Officer" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: defence.id, question: "What is the age limit for NDA?", answer: "NDA: 16.5 to 19.5 years. CDS (after graduation): 19–24 years. AFCAT: 20–26 years. If you miss NDA age, CDS is the next best option after graduation — same prestige, same commission." },
    { careerId: defence.id, question: "Can girls join the Indian Defence forces?", answer: "Yes! Women can join the Indian Army, Navy, and Air Force as officers through CDS (Common Defence Services exam) and direct recruitment. Women pilots in Indian Air Force are now eligible for fighter pilot roles too." },
  ]);

  // ── DIGITAL MARKETING ─────────────────────────────────────────────────────────
  const dm = find("Digital Marketing Specialist");
  await db.insert(roadmapStepsTable).values([
    { careerId: dm.id, title: "Class 10–12: Any Stream", description: "Digital Marketing is open to everyone! Build social media presence early. Start a blog or Instagram account. Understand what makes content go viral.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Social Media", "Writing", "Creativity", "Basic Computer"] },
    { careerId: dm.id, title: "Graduation (Any Subject)", description: "Any graduation works — BBA, BCom, BA, B.Tech. BBA Marketing or BA Mass Communication give extra foundation. Focus on building your personal brand online.", duration: "3 years", phase: "Degree", order: 2, skills: ["Marketing Fundamentals", "Communication", "Writing"] },
    { careerId: dm.id, title: "Get Google & Meta Certifications", description: "Free: Google Digital Garage, Google Analytics, Meta Blueprint, HubSpot Inbound Marketing. These are industry-recognized and cost nothing. Complete all within 3 months.", duration: "2–3 months", phase: "Certification", order: 3, skills: ["Google Ads", "Meta Ads", "SEO Basics", "Analytics"] },
    { careerId: dm.id, title: "Master Core DM Skills", description: "SEO (Rank websites on Google), PPC/Google Ads, Social Media Marketing, Email Marketing, Content Marketing, YouTube Marketing, and Influencer Marketing. Each is a specialty.", duration: "6 months", phase: "Skills", order: 4, skills: ["SEO", "Google Ads", "Content Marketing", "Social Media", "Email Marketing"] },
    { careerId: dm.id, title: "Build Portfolio + Freelance", description: "Run campaigns for small local businesses for free/cheap to build case studies. Start freelancing on Fiverr, Upwork. Start your own blog and rank it. Build results, not just skills.", duration: "3–6 months", phase: "Portfolio", order: 5, skills: ["Campaign Management", "Analytics", "ROI Reporting"] },
    { careerId: dm.id, title: "Full-Time Job / Agency / Freelance", description: "Digital Marketing Executive (₹3–5 LPA) → Specialist (₹5–10 LPA) → Manager (₹8–20 LPA) → Head of Marketing (₹15–30 LPA). Freelancing: ₹50,000–5 lakh/month with right clients.", duration: "Career", phase: "Career", order: 6, skills: ["Campaign Strategy", "Team Management", "Budget Optimization"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: dm.id, title: "Digital Marketing Full Course 2025 — Zero to Advanced", url: "https://www.youtube.com/watch?v=wZZnxXyES80", channelName: "WsCube Tech", description: "Complete digital marketing course in Hindi — SEO, ads, social media" },
    { careerId: dm.id, title: "How to Get a Digital Marketing Job in 2025", url: "https://www.youtube.com/watch?v=3iKa4f4mD1A", channelName: "Learnify Digital", description: "Practical guide to getting your first digital marketing job" },
    { careerId: dm.id, title: "SEO Complete Tutorial in Hindi — Rank on Google", url: "https://www.youtube.com/watch?v=Iu5-kMy_B8U", channelName: "Harsh Agarwal", description: "Complete SEO tutorial from an Indian SEO expert" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: dm.id, question: "Can I become a digital marketer without a degree?", answer: "100% yes! Digital marketing is purely skills-based. Google certifications, Meta Blueprint, HubSpot — all free. Build a portfolio of results. Many top digital marketers never went to college for it." },
    { careerId: dm.id, question: "How long does it take to learn digital marketing?", answer: "Basic skills: 3 months. Job-ready: 6 months with consistent practice. Expert level: 2 years. The key is hands-on practice — run actual campaigns, even with ₹500 budget on Google/Meta Ads." },
  ]);

  // ── CONTENT CREATOR ───────────────────────────────────────────────────────────
  const cc = find("Content Creator / YouTuber");
  await db.insert(roadmapStepsTable).values([
    { careerId: cc.id, title: "Find Your Niche", description: "Choose a topic you're passionate about and knowledgeable in. Best niches in India: Finance, Education (coaching), Tech, Comedy, Food, Fitness, Gaming, Vlogs. Niche down — don't try to cover everything.", duration: "1 month", phase: "Planning", order: 1, skills: ["Content Ideation", "Research", "Passion"] },
    { careerId: cc.id, title: "Create & Publish Consistently", description: "Start with your smartphone — you don't need expensive equipment. Post 3x per week minimum for 3 months. Focus on value first, production quality second. Learn basic video editing (CapCut, DaVinci Resolve — free).", duration: "3–6 months", phase: "Creation", order: 2, skills: ["Video Editing", "Storytelling", "Consistency", "Thumbnail Design"] },
    { careerId: cc.id, title: "Learn YouTube SEO & Growth", description: "Study YouTube algorithm: title, description, tags, thumbnails, CTR, watch time. Use TubeBuddy/VidIQ (free plans). Analyze competitors. Collaborate with similar creators.", duration: "Ongoing", phase: "Growth", order: 3, skills: ["YouTube SEO", "Analytics", "Thumbnail Optimization", "Shorts"] },
    { careerId: cc.id, title: "Monetize: Multiple Income Streams", description: "YouTube: 1,000 subscribers + 4,000 watch hours → AdSense (₹50–500 per 1,000 views). Brand sponsorships (₹5,000–5 lakh per video). Courses, merchandise, Patreon, affiliate marketing.", duration: "6–18 months", phase: "Monetization", order: 4, skills: ["Brand Deals", "Course Creation", "Community Building"] },
    { careerId: cc.id, title: "Build a Media Business", description: "Hire editor, thumbnail designer, scriptwriter. Turn solo channel into a production team. Expand to Instagram, Shorts, Podcast. Top creators earn ₹10 lakh–10 crore/year.", duration: "2–5 years", phase: "Scaling", order: 5, skills: ["Team Management", "Business Strategy", "Multi-platform"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: cc.id, title: "How to Start a YouTube Channel in 2025 — Full Guide", url: "https://www.youtube.com/watch?v=rGjHvbUEMzA", channelName: "Think Media", description: "Complete YouTube channel setup and growth guide for beginners" },
    { careerId: cc.id, title: "Indian Creator Economy — How Much Do Creators Earn?", url: "https://www.youtube.com/watch?v=5vOfC7PU82I", channelName: "Nikhil Kamath", description: "Real earnings and business behind top Indian content creators" },
    { careerId: cc.id, title: "YouTube SEO Complete Tutorial 2025", url: "https://www.youtube.com/watch?v=k_bhlH0_aCU", channelName: "Brian Dean", description: "How to rank YouTube videos and grow channel with SEO" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: cc.id, question: "How long does it take to make money on YouTube?", answer: "Minimum 6–12 months to reach monetization threshold (1,000 subscribers + 4,000 watch hours). Realistic income: ₹5,000–20,000/month in Year 1. ₹50,000–2 lakh/month by Year 2–3 with consistency. Top creators take 3–5 years to reach crores." },
    { careerId: cc.id, question: "Is YouTube a stable career in India?", answer: "It's a real career — Bhuvan Bam, Carry Minati, Sandeep Maheshwari are proof. But it's not stable like a job — income fluctuates. Advice: Start YouTube as a side hustle while studying/working. Once it earns 2x your salary, consider going full-time." },
  ]);

  // ── PSYCHOLOGIST ──────────────────────────────────────────────────────────────
  const psych = find("Psychologist / Counselor");
  await db.insert(roadmapStepsTable).values([
    { careerId: psych.id, title: "Class 10–12: Choose Arts or Science (PCB)", description: "Psychology suits both Arts (BA Psychology) and Science (BSc Psychology) streams. Arts gives broader social sciences base; PCB gives strong biology foundation for clinical psychology.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology/Social Science", "English", "Empathy", "Communication"] },
    { careerId: psych.id, title: "BSc or BA in Psychology (3 years)", description: "Study human behavior, cognitive psychology, developmental psychology, social psychology, abnormal psychology. Top colleges: Delhi University, Christ University, Fergusson College.", duration: "3 years", phase: "Degree", order: 2, skills: ["Research Methods", "Statistics", "Counseling Basics", "Case Studies"] },
    { careerId: psych.id, title: "MSc / MA in Psychology / Clinical Psychology", description: "Specialize in Clinical Psychology, Counseling Psychology, Organizational Psychology, or Educational Psychology. PG is essential to practice as a professional psychologist in India.", duration: "2 years", phase: "Postgraduate", order: 3, skills: ["Clinical Assessment", "Therapy Techniques", "Psychometrics", "Research"] },
    { careerId: psych.id, title: "RCI Registration (for Clinical Psychologists)", description: "Rehabilitation Council of India (RCI) registration is required to practice clinical psychology. Also pursue certifications in CBT, EMDR, REBT from recognized institutions.", duration: "1 year", phase: "Certification", order: 4, skills: ["CBT", "EMDR", "Counseling Ethics", "RCI Registration"] },
    { careerId: psych.id, title: "Practice / Career", description: "Clinical Psychologist (hospitals: ₹5–15 LPA). School Counselor (₹3–8 LPA). Corporate HR/OD (₹6–20 LPA). Online therapy platform (Wysa, Vandrevala, iCall). Private practice: ₹1,000–5,000/hour.", duration: "Lifelong career", phase: "Career", order: 5, skills: ["Therapy", "Assessment", "Report Writing", "Client Management"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: psych.id, title: "Psychology Career in India — Complete Guide 2025", url: "https://www.youtube.com/watch?v=5I8nnPnGcMs", channelName: "Psychologically Speaking", description: "Complete psychology career guide for Indian students" },
    { careerId: psych.id, title: "Clinical Psychology vs Counseling Psychology — Difference", url: "https://www.youtube.com/watch?v=XhLiNig-2sE", channelName: "MindfulPsych", description: "Difference between clinical and counseling psychology careers in India" },
    { careerId: psych.id, title: "Mental Health Career Options in India 2025", url: "https://www.youtube.com/watch?v=RV7oicJzE-E", channelName: "iCall India", description: "All mental health career options — psychologist, counselor, psychiatrist" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: psych.id, question: "What is the difference between a Psychologist and a Psychiatrist?", answer: "Psychiatrist: MBBS + MD Psychiatry — a medical doctor who can prescribe medicines. Psychologist: BSc/BA + MSc/MA Psychology — uses therapy and counseling. Both work in mental health but through different approaches. Psychiatrists earn more but require MBBS first (NEET)." },
    { careerId: psych.id, question: "Can I do psychology without Biology?", answer: "Yes! BA Psychology (Arts stream) is widely available and equally valid. Biology helps for clinical psychology but isn't mandatory. Many top psychologists came from Arts backgrounds. Delhi University's BA Psychology is one of the most respected programs." },
  ]);

  // ── CIVIL ENGINEER ────────────────────────────────────────────────────────────
  const civil = find("Civil Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: civil.id, title: "Class 10–12: Science with PCM", description: "Maths and Physics are crucial for Civil Engineering. Score well in JEE. Develop interest in construction, design, and architecture from school.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "Drawing"] },
    { careerId: civil.id, title: "Crack JEE + Join B.Tech Civil Engineering", description: "B.Tech Civil Engineering from IIT/NIT via JEE. Alternatively, state engineering colleges or private colleges (VIT, SRM, Manipal). GATE is more important than JEE rank for PSU jobs.", duration: "4 years", phase: "Degree", order: 2, skills: ["Structural Analysis", "Fluid Mechanics", "Geotechnics", "AutoCAD"] },
    { careerId: civil.id, title: "Internship at Construction Companies", description: "Intern at L&T, DLF, Shapoorji Pallonji, NHAI, or government PWD. Learn real construction site management. Get licensed software experience: AutoCAD, STAAD Pro, Revit.", duration: "Summers during B.Tech", phase: "Experience", order: 3, skills: ["AutoCAD", "Revit", "Site Management", "Project Management"] },
    { careerId: civil.id, title: "Crack GATE for PSU / MTech", description: "GATE Civil Engineering opens PSU jobs (ONGC, NTPC, NHAI, etc.) with ₹8–25 LPA starting salary. Also needed for MTech at IITs (₹12,400/month scholarship during study).", duration: "6 months prep", phase: "GATE/PSU", order: 4, skills: ["GATE Preparation", "Structural Engineering", "Geotechnics", "Transportation"] },
    { careerId: civil.id, title: "Career in Construction / Government / Consulting", description: "Government: PWD/CPWD Engineer (₹6–12 LPA). PSU (NHAI, NMDC): ₹8–20 LPA. Private (L&T, DLF): ₹4–15 LPA. Consulting: ₹6–20 LPA. Own contracting: scalable income.", duration: "Career", phase: "Career", order: 5, skills: ["Project Management", "Contract Management", "Surveying", "Quality Control"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: civil.id, title: "Civil Engineering Career 2025 — Scope, Salary, PSU Jobs", url: "https://www.youtube.com/watch?v=qBM3yFv3tAE", channelName: "GATE Wallah", description: "Complete civil engineering career guide — GATE, PSU, and private sector" },
    { careerId: civil.id, title: "GATE Civil 2025 Complete Strategy", url: "https://www.youtube.com/watch?v=LtJ09g2vvUM", channelName: "Engineers Zone", description: "GATE Civil Engineering preparation strategy by toppers" },
    { careerId: civil.id, title: "Life of a Site Engineer — Day in the Life", url: "https://www.youtube.com/watch?v=dUB7Q8k5_N8", channelName: "Civil Engineering Portal", description: "Real day in the life of a civil site engineer in India" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: civil.id, question: "Is Civil Engineering a good career in India?", answer: "Yes! With India spending ₹100 lakh crore on infrastructure (roads, railways, airports, metro), civil engineers are in massive demand. PSU jobs via GATE offer excellent stability. Private sector (L&T, Shapoorji) offers fast growth." },
    { careerId: civil.id, question: "What salary can I expect as a Civil Engineer?", answer: "Fresher at private companies: ₹3–5 LPA. PSU after GATE (NHAI, NTPC): ₹8–12 LPA. Government PWD/CPWD: ₹6–10 LPA. With 5+ years experience: ₹12–25 LPA. Construction contractors can earn significantly more." },
  ]);

  // ── HOTEL MANAGEMENT ──────────────────────────────────────────────────────────
  const hotel = find("Hotel Management Professional");
  await db.insert(roadmapStepsTable).values([
    { careerId: hotel.id, title: "Class 10–12: Any Stream", description: "Hotel Management accepts all streams. Focus on English communication, personality development, and customer service mindset. Part-time work at restaurants/hotels gives head start.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["English", "Communication", "Customer Service", "Grooming"] },
    { careerId: hotel.id, title: "Crack NCHMCT JEE for IHMs", description: "National Council for Hotel Management and Catering Technology (NCHMCT) JEE for top IHMs (Institute of Hotel Management). Central IHMs in Delhi, Mumbai, Chennai, Bangalore are the best.", duration: "6 months prep", phase: "Entrance", order: 2, skills: ["Numerical Aptitude", "Reasoning", "English", "GK", "Aptitude"] },
    { careerId: hotel.id, title: "3-Year BHM / 4-Year BSc Hospitality", description: "Learn food production, F&B service, housekeeping, front office, accommodation management, event management. Practical training is 50% of the course — you actually cook, serve, and manage.", duration: "3–4 years", phase: "Degree", order: 3, skills: ["Food Production", "F&B Service", "Front Office", "Housekeeping", "Event Management"] },
    { careerId: hotel.id, title: "Industrial Training (6 months)", description: "Mandatory internship at 5-star hotels (Taj, Oberoi, ITC, Marriott, Hyatt). This is how you get recruited — most hotels recruit from their trainees directly. Make a strong impression.", duration: "6 months", phase: "Training", order: 4, skills: ["Operations", "Guest Relations", "Team Work", "Problem Solving"] },
    { careerId: hotel.id, title: "Career in Hotels / Airlines / Events", description: "Hotel industry: Front Office → Supervisor → Manager → General Manager. Airlines: cabin crew, airport management. Event management: wedding planner, corporate events. Abroad options: excellent in UK, Canada, Australia, Dubai.", duration: "Career", phase: "Career", order: 5, skills: ["Leadership", "Revenue Management", "Guest Experience", "Sales"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: hotel.id, title: "Hotel Management Career 2025 — Scope, Salary, IHM Guide", url: "https://www.youtube.com/watch?v=mfV5c3Y7q_8", channelName: "HM Career Guide", description: "Complete hotel management career guide for Indian students" },
    { careerId: hotel.id, title: "NCHMCT JEE 2025 Complete Preparation Guide", url: "https://www.youtube.com/watch?v=JkH9mQ2P4Zs", channelName: "Careermesh", description: "NCHMCT JEE preparation strategy and top IHM colleges" },
    { careerId: hotel.id, title: "Life of a Taj Hotel Employee — Salary and Perks", url: "https://www.youtube.com/watch?v=wZYqMoF2TQg", channelName: "Hospitality Career", description: "Real salary, work life, and growth at Taj and Oberoi hotels" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: hotel.id, question: "What is the scope of Hotel Management in India?", answer: "Excellent scope! India has 6 million+ hotel rooms planned by 2030. Tourism is growing at 9% annually. IHM graduates from top institutes get placed at Taj, Oberoi, ITC, Hyatt, Marriott with ₹3–5 LPA starting. Abroad options (Dubai, UK, Australia) offer ₹10–20 LPA equivalent." },
    { careerId: hotel.id, question: "Can girls have a career in Hotel Management?", answer: "Absolutely! Hotel management is gender-neutral. Many top positions in luxury hotels — front office, HR, events, marketing — are held by women. Airlines and cruise ships also actively recruit women from hotel management backgrounds." },
  ]);

  // ── MISSING ROADMAPS FOR EXISTING CAREERS ─────────────────────────────────

  // ── CLOUD & DEVOPS ENGINEER ────────────────────────────────────────────────
  const cloud = find("Cloud & DevOps Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: cloud.id, title: "Class 10–12: PCM + Computer Science", description: "Choose PCM with Computer Science. Learn Linux basics, networking fundamentals. Start using GitHub and understand how the internet works.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Linux Basics", "Networking", "Computer Science", "Git"] },
    { careerId: cloud.id, title: "B.Tech CS/IT + Self-Learning", description: "During degree, focus on OS, networking, and programming. Set up personal Linux servers, learn bash scripting, and deploy small web projects.", duration: "4 years", phase: "Degree", order: 2, skills: ["Linux", "Bash Scripting", "Networking", "Python/Go"] },
    { careerId: cloud.id, title: "Docker & Kubernetes Mastery", description: "Containerise applications with Docker, orchestrate with Kubernetes. Practice on Minikube locally and free-tier cloud. Complete Docker and Kubernetes official tutorials.", duration: "3–4 months", phase: "Skills", order: 3, skills: ["Docker", "Kubernetes", "Container Registry", "Helm", "YAML"] },
    { careerId: cloud.id, title: "AWS/Azure/GCP Certification", description: "Get AWS Solutions Architect Associate (SAA-C03) or Azure AZ-104. These certifications are the industry gold standard and often lead to immediate salary bumps of ₹3–5 LPA.", duration: "3–6 months", phase: "Certification", order: 4, skills: ["AWS/Azure", "Terraform", "IAM", "VPC", "S3"] },
    { careerId: cloud.id, title: "CI/CD Pipeline Expertise", description: "Master Jenkins, GitHub Actions, GitLab CI/CD. Build end-to-end pipelines that automate testing, building, and deploying code. This is the core of a DevOps engineer's value.", duration: "2–3 months", phase: "Specialisation", order: 5, skills: ["Jenkins", "GitHub Actions", "Ansible", "Terraform IaC"] },
    { careerId: cloud.id, title: "Career: DevOps/Cloud Engineer", description: "Junior DevOps Engineer (₹5–8 LPA) → DevOps Engineer (₹8–20 LPA) → Senior/Principal (₹20–40 LPA) → Cloud Architect (₹30–60 LPA). Every tech company has DevOps teams.", duration: "Career", phase: "Career", order: 6, skills: ["On-call", "Monitoring", "Cost Optimisation", "Architecture"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: cloud.id, title: "DevOps Roadmap 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=9pZ2xmsSDdo", channelName: "TechWorld with Nana", description: "Complete DevOps engineering roadmap and tools guide" },
    { careerId: cloud.id, title: "AWS Full Course 2025 — Zero to Certified", url: "https://www.youtube.com/watch?v=a9__D53WsMs", channelName: "freeCodeCamp", description: "Complete AWS Solutions Architect preparation course" },
    { careerId: cloud.id, title: "Docker and Kubernetes Full Course", url: "https://www.youtube.com/watch?v=bhBSlnQcq2k", channelName: "Kunal Kushwaha", description: "Docker and Kubernetes complete course for DevOps beginners" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: cloud.id, question: "What certifications should I get for a DevOps career?", answer: "Start with: AWS SAA (most popular), then CKA (Certified Kubernetes Administrator). Also consider HashiCorp Terraform Associate. These three certifications are highly recognised by all top tech companies." },
    { careerId: cloud.id, question: "Is coding knowledge required for DevOps?", answer: "Yes — at least intermediate-level scripting (Python or Bash) is essential. You also need YAML for Kubernetes/Ansible configurations. Full software development skills aren't required, but scripting is non-negotiable." },
  ]);

  // ── MOBILE APP DEVELOPER ──────────────────────────────────────────────────
  const mob = find("Mobile App Developer");
  await db.insert(roadmapStepsTable).values([
    { careerId: mob.id, title: "Class 10–12: PCM/CS", description: "Science with computer science. Build basic logical thinking and mathematics. Start playing with app ideas — every student uses apps daily. Start noticing good vs bad app design.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Computer Science", "Logical Thinking"] },
    { careerId: mob.id, title: "B.Tech CS / BCA Degree", description: "Learn Java/Kotlin for Android or Swift for iOS. BCA students can self-learn mobile development alongside coursework. Flutter (Dart) enables you to build both iOS and Android from one codebase.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Java/Kotlin", "Swift", "Flutter/Dart", "Git"] },
    { careerId: mob.id, title: "Build & Publish 3 Apps", description: "Build and publish 3 real apps on Play Store or App Store. Even simple apps show commitment. Each app should solve a real problem. A published app portfolio beats any certificate.", duration: "6–12 months", phase: "Portfolio", order: 3, skills: ["Flutter/React Native", "REST APIs", "Firebase", "UI Design"] },
    { careerId: mob.id, title: "Specialise: Flutter or React Native", description: "Flutter (Google, Dart) and React Native (Meta, JavaScript) are the two cross-platform frameworks. Both pay well. Flutter has better performance; React Native has larger community. Pick one and master it.", duration: "3–4 months", phase: "Specialisation", order: 4, skills: ["State Management", "Navigation", "Native Modules", "Testing"] },
    { careerId: mob.id, title: "Job / Freelance / Own App", description: "Junior Mobile Developer (₹4–7 LPA) → Mobile Developer (₹7–15 LPA) → Senior (₹15–30 LPA). Freelancing: ₹30,000–2 lakh per app. Own app with monetisation: ₹1 lakh–5 crore/year.", duration: "Career", phase: "Career", order: 5, skills: ["App Store Optimisation", "Analytics", "Monetisation", "Performance"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: mob.id, title: "Flutter Full Course 2025 — Build 5 Apps", url: "https://www.youtube.com/watch?v=VPvVD8t02U8", channelName: "Mitch Koko", description: "Complete Flutter course — build 5 real-world apps from scratch" },
    { careerId: mob.id, title: "How to Become a Mobile App Developer in India", url: "https://www.youtube.com/watch?v=x5NEFxZBDfs", channelName: "CodeWithChris", description: "Mobile app development career guide for Indian students" },
    { careerId: mob.id, title: "React Native Full Course 2025", url: "https://www.youtube.com/watch?v=0-S5a0eXPoc", channelName: "Programming with Mosh", description: "Complete React Native course for building cross-platform apps" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: mob.id, question: "Should I learn Flutter or React Native?", answer: "Flutter: better performance, growing ecosystem, backed by Google, uses Dart. React Native: uses JavaScript (easier if you know web dev), large community, used by Facebook/Instagram. If starting fresh, Flutter is recommended in 2025 for its performance and UI quality." },
    { careerId: mob.id, question: "How much can I earn as a mobile app freelancer in India?", answer: "A simple app (basic UI, backend): ₹30,000–80,000. Medium complexity app: ₹80,000–2 lakh. Enterprise/complex app: ₹2–10 lakh. Ongoing maintenance contracts add monthly income. Top freelancers on Upwork earn $50–150/hour." },
  ]);

  // ── PRODUCT MANAGER ────────────────────────────────────────────────────────
  const pm = find("Product Manager");
  await db.insert(roadmapStepsTable).values([
    { careerId: pm.id, title: "Any Stream → Any Graduation", description: "Product Management is open to everyone. Engineers, MBAs, and even Arts graduates become great PMs. The key is developing analytical thinking, empathy, and communication skills from early on.", duration: "Any stream", phase: "Foundation", order: 1, skills: ["Critical Thinking", "Communication", "Data Analysis", "Business Sense"] },
    { careerId: pm.id, title: "Build Technical Literacy", description: "You don't need to code, but must understand engineering concepts. Learn the basics of how apps, APIs, databases, and cloud infrastructure work. Take CS50 on edX (free, Harvard course).", duration: "3–6 months", phase: "Skills", order: 2, skills: ["Product Thinking", "SQL", "Basic Engineering Concepts", "User Research"] },
    { careerId: pm.id, title: "2–3 Years in Adjacent Role", description: "Start as a Software Engineer, Business Analyst, Data Analyst, or UX Designer. These roles build the foundation. Moving directly from college to PM is rare — most PMs have 2–4 years of prior experience.", duration: "2–3 years", phase: "Experience", order: 3, skills: ["Agile", "Jira", "KPIs", "Stakeholder Management"] },
    { careerId: pm.id, title: "Build a PM Portfolio", description: "Do product teardowns (analyse popular apps), write case studies on product improvements, solve PM interview questions. Read 'Inspired' by Marty Cagan. Network on LinkedIn with PMs.", duration: "3–6 months", phase: "Portfolio", order: 4, skills: ["Product Strategy", "Metrics", "Roadmapping", "User Stories"] },
    { careerId: pm.id, title: "Land PM Role + Grow", description: "Associate PM at startups (₹8–15 LPA) → PM (₹12–25 LPA) → Senior PM (₹20–40 LPA) → Director of Product (₹40–80 LPA) → CPO. Top PMs at unicorn startups earn ₹1 crore+.", duration: "Career", phase: "Career", order: 5, skills: ["OKRs", "A/B Testing", "Product Vision", "Executive Communication"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: pm.id, title: "Product Management Full Course 2025", url: "https://www.youtube.com/watch?v=7RmU6nXpVCo", channelName: "Product School", description: "Complete product management career guide and skills course" },
    { careerId: pm.id, title: "How to Crack PM Interviews at Google, Amazon, Flipkart", url: "https://www.youtube.com/watch?v=1j4Xku-CpVk", channelName: "Exponent", description: "PM interview preparation — product design, strategy, and metrics" },
    { careerId: pm.id, title: "Product Manager vs Software Engineer vs MBA — What's Right for You?", url: "https://www.youtube.com/watch?v=aGgEOoXnVeE", channelName: "Jeff Su", description: "Career comparison between PM, SWE, and MBA paths in India" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: pm.id, question: "Do I need an MBA to become a Product Manager?", answer: "No! Many top PMs are former engineers or designers without an MBA. An MBA from IIM/ISB helps with switching industries, but is not required. What matters: product thinking, data skills, and a proven track record of building products users love." },
    { careerId: pm.id, question: "What is the salary of a Product Manager in India?", answer: "Starting PM at a startup: ₹8–15 LPA. PM at mid-tier company: ₹15–25 LPA. Senior PM at unicorn (Zomato, CRED, Meesho): ₹25–50 LPA + ESOPs. PM at FAANG India (Google, Microsoft, Amazon): ₹40–80 LPA + stock options." },
  ]);

  // ── DENTIST ────────────────────────────────────────────────────────────────
  const dentist = find("Dentist (BDS)");
  await db.insert(roadmapStepsTable).values([
    { careerId: dentist.id, title: "Class 10–12: PCB Stream", description: "Choose Science with Biology (PCB). Focus heavily on Biology and Chemistry — the foundation of dental sciences. Start studying NCERT Biology and Chemistry thoroughly.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics"] },
    { careerId: dentist.id, title: "Crack NEET-UG", description: "BDS requires NEET qualification. NEET cut-off for BDS government college: ~450–500 marks. Private colleges accept lower scores. 313 dental colleges in India — more seats than MBBS.", duration: "2 years prep", phase: "Entrance", order: 2, skills: ["NEET Biology", "NEET Chemistry", "NEET Physics", "Mock Tests"] },
    { careerId: dentist.id, title: "5-Year BDS Degree", description: "Study Oral Anatomy, Dental Materials, Oral Surgery, Prosthodontics, Orthodontics. 1 year internship included. Hands-on patient practice from 3rd year. First dental procedures feel scary but become natural.", duration: "5 years", phase: "Degree", order: 3, skills: ["Oral Surgery", "Restorative Dentistry", "Patient Management", "Dental Materials"] },
    { careerId: dentist.id, title: "MDS Specialisation (Optional but Recommended)", description: "NEET-PG/MDS entrance for specialisations: Orthodontics (braces), Oral Surgery, Prosthodontics (implants), Periodontics. Specialists earn 3–5x more than general dentists.", duration: "3 years", phase: "Specialisation", order: 4, skills: ["Speciality Skills", "Advanced Procedures", "Research"] },
    { careerId: dentist.id, title: "Own Clinic / Hospital / Abroad", description: "Own clinic (tier 2/3 city): ₹8–25 LPA profit. Hospital-employed dentist: ₹5–15 LPA. Cosmetic dentist in metro: ₹15–40 LPA. UK/Australia registration opens ₹30–60 LPA opportunities.", duration: "Career", phase: "Career", order: 5, skills: ["Patient Care", "Clinic Management", "Marketing", "Insurance Billing"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: dentist.id, title: "BDS Admission 2025 — NEET Cutoff, Colleges, Fees", url: "https://www.youtube.com/watch?v=HkFBiXmqU0Y", channelName: "Dental Talkies", description: "Complete BDS admission guide — NEET scores, best dental colleges" },
    { careerId: dentist.id, title: "Dentist Life in India — Day in the Life & Income", url: "https://www.youtube.com/watch?v=iUMD8_JnjoI", channelName: "Dr. Rasha Dental", description: "Real day in the life of a dentist in India with income breakdown" },
    { careerId: dentist.id, title: "MDS vs General Dentistry — Which is Better?", url: "https://www.youtube.com/watch?v=9B3P7WXVM3A", channelName: "Dentistry Explained", description: "Should you specialise after BDS? MDS branches and income comparison" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: dentist.id, question: "What NEET score is needed for BDS government college?", answer: "Government BDS colleges: ~450–520 marks in NEET. Private BDS colleges: 300–450 marks. AIIMS/top colleges for MDS require 70%+ percentile. Government BDS fees: ₹50,000–2 lakh/year. Private: ₹3–10 lakh/year." },
    { careerId: dentist.id, question: "Is dentistry profitable in India?", answer: "Yes! Cosmetic dentistry is booming — teeth whitening, veneers, implants, aligners (Invisalign). A cosmetic dentist in a metro city can charge ₹5,000–50,000 per procedure. Own clinic with 20 patients/day easily nets ₹15–30 LPA." },
  ]);

  // ── NURSE ─────────────────────────────────────────────────────────────────
  const nurse = find("Nurse (BSc Nursing)");
  await db.insert(roadmapStepsTable).values([
    { careerId: nurse.id, title: "Class 10–12: PCB Stream", description: "Biology and Chemistry are essential. Choose PCB. Many nursing colleges accept students with 45–50% in PCB — more accessible than MBBS.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics", "English"] },
    { careerId: nurse.id, title: "BSc Nursing Entrance / Direct Admission", description: "Top nursing colleges (AIIMS BSc Nursing): require NEET. Most BSc Nursing colleges have their own entrance tests or merit-based admissions. Duration: 4 years. ANM (2 years) and GNM (3 years) are diploma alternatives.", duration: "Admission process", phase: "Entrance", order: 2, skills: ["Biology", "English", "Aptitude"] },
    { careerId: nurse.id, title: "4-Year BSc Nursing Degree", description: "Study Anatomy, Physiology, Microbiology, Mental Health Nursing, Community Health, Maternity Nursing. 50% is clinical practice — you work in real hospital wards from 1st year. Builds confidence quickly.", duration: "4 years", phase: "Degree", order: 3, skills: ["Patient Care", "Clinical Skills", "Medical Terminology", "Emergency Care"] },
    { careerId: nurse.id, title: "Registration + Specialisation", description: "Register with Indian Nursing Council (INC). Pursue MSc Nursing for specialisation and teaching. Certifications in ICU, OT, Emergency Nursing open ₹1–2 LPA salary bumps.", duration: "1 year", phase: "Registration", order: 4, skills: ["INC Registration", "Speciality Certifications", "Research"] },
    { careerId: nurse.id, title: "India vs International Career", description: "India: Government hospital nurse ₹3–6 LPA, private hospital ₹3–8 LPA. AIIMS nurse: ₹7–10 LPA. UK IELTS + NMC registration: ₹25–35 LPA. Canada/Australia: ₹30–50 LPA equivalent. International nursing is a major life upgrade.", duration: "Career", phase: "Career", order: 5, skills: ["IELTS", "Critical Care", "Team Leadership", "Documentation"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: nurse.id, title: "BSc Nursing 2025 — Admission, Colleges, Salary", url: "https://www.youtube.com/watch?v=MlQH9RqNsF0", channelName: "Nursing Career India", description: "Complete BSc Nursing admission guide and career prospects" },
    { careerId: nurse.id, title: "Nursing Abroad — UK, Canada, Australia Process for Indians", url: "https://www.youtube.com/watch?v=RRmSo6FVJM0", channelName: "Nurse Abroad", description: "How Indian nurses can migrate to UK, Canada, Australia with salary details" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: nurse.id, question: "How can an Indian nurse go abroad?", answer: "UK: Pass OSCE exam and register with NMC (Nursing and Midwifery Council). Salary: £28,000–40,000/year. Canada: NCLEX exam + provincial registration. Australia: AHPRA registration. Process takes 6–18 months. Consultancies can help expedite the process." },
    { careerId: nurse.id, question: "Is nursing a good career for males?", answer: "Absolutely! Male nurses are in high demand especially in ICU, Emergency, Psychiatry, and OT. Many male nurses earn more than female nurses due to willingness to work night shifts. Nursing is a noble career regardless of gender — hospitals need both." },
  ]);

  // ── PHARMACIST ────────────────────────────────────────────────────────────
  const pharma = find("Pharmacist");
  await db.insert(roadmapStepsTable).values([
    { careerId: pharma.id, title: "Class 10–12: PCB or PCM+Biology", description: "Biology and Chemistry are essential for pharmacy. PCB stream is most relevant. Chemistry knowledge is particularly critical for understanding drug synthesis and interactions.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Chemistry", "Biology", "Physics", "Mathematics"] },
    { careerId: pharma.id, title: "B.Pharm (4 years) or D.Pharm (2 years)", description: "B.Pharm: 4-year degree — more comprehensive, opens R&D/management careers. D.Pharm: 2-year diploma — faster, good for retail pharmacy. For MNC pharma industry jobs, B.Pharm or M.Pharm is required.", duration: "2–4 years", phase: "Degree", order: 2, skills: ["Pharmacology", "Pharmaceutical Chemistry", "Drug Formulation", "Clinical Pharmacy"] },
    { careerId: pharma.id, title: "Internship at Hospital / Retail Pharmacy", description: "Compulsory internship (500 hours for B.Pharm). Intern at AIIMS/major hospitals for best learning. Retail pharmacy internship teaches dispensing, inventory, customer counselling.", duration: "6 months", phase: "Internship", order: 3, skills: ["Drug Dispensing", "Patient Counselling", "Inventory Management"] },
    { careerId: pharma.id, title: "Licence + Specialise", description: "Register with State Pharmacy Council to practice. GPAT exam (graduate pharmacy aptitude test) for M.Pharm admission. Specialise in Clinical Pharmacy, Drug Regulatory Affairs, or Pharmaceutical Management.", duration: "Ongoing", phase: "Certification", order: 4, skills: ["GPAT", "Regulatory Affairs", "Clinical Trials", "Quality Assurance"] },
    { careerId: pharma.id, title: "Career Paths in Pharma", description: "Retail chemist (own shop): ₹3–15 LPA net. Hospital clinical pharmacist: ₹4–10 LPA. MNC pharma industry (Cipla, Sun Pharma, Dr. Reddys): ₹5–20 LPA. Drug Regulatory Affairs: ₹8–25 LPA. Medical Representative: ₹3–8 LPA + incentives.", duration: "Career", phase: "Career", order: 5, skills: ["Sales", "Research", "Quality Control", "Regulatory Submissions"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: pharma.id, title: "B.Pharm Career 2025 — Scope, Salary, Jobs", url: "https://www.youtube.com/watch?v=xBCKN1pqI8g", channelName: "Pharmacy Career", description: "Complete B.Pharm career guide — scope, salary, best jobs in pharma" },
    { careerId: pharma.id, title: "GPAT 2025 Complete Preparation Guide", url: "https://www.youtube.com/watch?v=0C8CJuHIcgI", channelName: "Pharma Study", description: "GPAT exam preparation guide for M.Pharm admissions" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: pharma.id, question: "What is the scope of pharmacy in India?", answer: "India is the world's largest generic drug manufacturer — exporting to 200+ countries. Sun Pharma, Cipla, Dr. Reddy's, Lupin are global giants. Pharmacy professionals are needed in manufacturing, clinical trials, regulatory, retail, and hospital sectors. The industry is growing at 15% annually." },
    { careerId: pharma.id, question: "Can a pharmacist open their own medical store?", answer: "Yes! A registered pharmacist (B.Pharm or D.Pharm) can open a retail medical store. Profit margins are 15–25% on medicines. A busy store in a residential area earns ₹3–15 lakh/year net profit. Investment: ₹2–5 lakh for setup." },
  ]);

  // ── PHYSIOTHERAPIST ────────────────────────────────────────────────────────
  const physio = find("Physiotherapist");
  await db.insert(roadmapStepsTable).values([
    { careerId: physio.id, title: "Class 10–12: PCB Stream", description: "Biology, Chemistry, and Physics needed for BPT admission. Many college entrance exams are NEET-based or merit-based. Build physical understanding of human anatomy from school.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics", "Sports Interest"] },
    { careerId: physio.id, title: "BPT — Bachelor of Physiotherapy (4.5 years)", description: "4-year course + 6 months compulsory internship. Study Anatomy, Biomechanics, Exercise Therapy, Manual Therapy, Electrotherapy. Clinical posting from Year 2. Total: 4.5 years.", duration: "4.5 years", phase: "Degree", order: 2, skills: ["Anatomy", "Manual Therapy", "Exercise Science", "Patient Assessment"] },
    { careerId: physio.id, title: "6-Month Mandatory Internship", description: "Intern at a hospital, rehabilitation centre, or sports clinic. Specialise in your area of interest during internship — orthopaedic, neurological, paediatric, or sports physiotherapy.", duration: "6 months", phase: "Internship", order: 3, skills: ["Clinical Skills", "Patient Management", "Documentation", "Teamwork"] },
    { careerId: physio.id, title: "Registration + MPT (Optional)", description: "Register with State Physiotherapy Council. MPT (Master of Physiotherapy) for specialisation and higher pay. MPT in Sports Physiotherapy opens IPL, national team, and international sports career.", duration: "2 years MPT", phase: "Specialisation", order: 4, skills: ["Sports Physio", "Neurological Rehab", "Cardiopulmonary Physio", "Paediatric Physio"] },
    { careerId: physio.id, title: "Career: Clinic / Sports / Corporate / Abroad", description: "Fresher at hospital: ₹3–5 LPA. IPL team physio: ₹12–25 LPA. Own clinic: ₹5–20 LPA profit. Corporate wellness: ₹6–15 LPA. UK/Australia: ₹25–40 LPA equivalent.", duration: "Career", phase: "Career", order: 5, skills: ["Treatment Planning", "Business Management", "Patient Education", "Marketing"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: physio.id, title: "Physiotherapy Career in India 2025 — Scope, Salary, Jobs", url: "https://www.youtube.com/watch?v=3Q9bMNwWEA4", channelName: "Physio Career", description: "Complete physiotherapy career guide for Indian students" },
    { careerId: physio.id, title: "Sports Physiotherapy Career — IPL, National Teams", url: "https://www.youtube.com/watch?v=HFqD4k8Z_cI", channelName: "Sports Medicine India", description: "How to become a sports physiotherapist in India — IPL and national team opportunities" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: physio.id, question: "Is physiotherapy in demand in India?", answer: "Growing rapidly! Road accidents, sports injuries, post-COVID rehabilitation, and aging population all drive demand. India has only 1 physio per 10,000 people vs WHO recommendation of 1 per 1,000. Massive gap = massive opportunity." },
    { careerId: physio.id, question: "Can physiotherapists work with cricket/sports teams?", answer: "Yes! Every IPL team has a physiotherapist. National sports teams (cricket, hockey, athletics) hire qualified physios. Path: BPT → MPT Sports Physiotherapy → work with state teams → national teams. Starting salary with IPL team: ₹15–25 LPA." },
  ]);

  // ── COMPANY SECRETARY ─────────────────────────────────────────────────────
  const cs = find("Company Secretary (CS)");
  await db.insert(roadmapStepsTable).values([
    { careerId: cs.id, title: "Class 10–12: Commerce (Recommended)", description: "Commerce stream gives strong foundation — Accounts, Business Studies, Economics. Arts/Science students can also pursue CS but Commerce gives a head start. Register with ICSI in Class 11 itself.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Accountancy", "Business Studies", "Economics", "English"] },
    { careerId: cs.id, title: "CS Foundation (After Class 10/12)", description: "4 papers: Business Environment, Business Management, Business Economics, Fundamentals of Accounting. Pass rate: ~30%. Can appear after Class 10 (Executive after 12th) or after 12th directly.", duration: "4–6 months", phase: "Foundation", order: 2, skills: ["Business Law", "Accounting", "Economics", "English"] },
    { careerId: cs.id, title: "CS Executive (2 years)", description: "8 papers in 2 modules: Company Law, Tax Laws, Economic & Commercial Laws, Securities Laws, Corporate Restructuring. The most critical and difficult stage. Only ~15–20% pass rate.", duration: "2 years", phase: "Executive", order: 3, skills: ["Company Law", "Tax Law", "Securities Law", "Corporate Governance"] },
    { careerId: cs.id, title: "15-Month Practical Training (MSOP)", description: "Management Skills Orientation Programme (MSOP) + 15 months training under a Company Secretary in practice or company. Real-world company law, board meetings, regulatory filings experience.", duration: "15 months", phase: "Training", order: 4, skills: ["Board Minutes", "Statutory Filings", "ROC", "SEBI Compliance"] },
    { careerId: cs.id, title: "CS Professional + Career", description: "3 papers + passing Final exam. Only 5,000 new CS members join per year — very exclusive. Company Secretary (listed company, mandatory by law): ₹8–25 LPA. Big 4 CS firms: ₹6–20 LPA. Own practice: ₹5–30 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Corporate Governance", "M&A Transactions", "SEBI", "ROC Filings"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: cs.id, title: "Company Secretary Career 2025 — Complete ICSI Guide", url: "https://www.youtube.com/watch?v=9f5Q2TlB72E", channelName: "CS Career Guide", description: "Complete ICSI CS course guide — foundation to professional" },
    { careerId: cs.id, title: "CS vs CA vs CMA — Which is Best?", url: "https://www.youtube.com/watch?v=VFEJqcI5f3I", channelName: "Finance Career India", description: "Detailed comparison of CS, CA, and CMA qualifications for commerce students" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: cs.id, question: "Is CS mandatory for companies in India?", answer: "Yes! The Companies Act 2013 mandates a full-time Company Secretary for listed companies and companies with paid-up capital of ₹10 crore+. With 7,000+ listed companies and millions of private companies, demand far exceeds supply — only ~70,000 CS members in India." },
    { careerId: cs.id, question: "Can I do CS along with graduation?", answer: "Yes! Many students pursue CS alongside BCom/LLB/BBA. The CS executive stage aligns well with graduation years. Doing both simultaneously saves time. ICSI allows students to appear for CS exams without a degree up to the Executive stage." },
  ]);

  // ── INVESTMENT BANKER ─────────────────────────────────────────────────────
  const ib = find("Investment Banker / Financial Analyst");
  await db.insert(roadmapStepsTable).values([
    { careerId: ib.id, title: "Class 10–12: Commerce with Maths", description: "Commerce with Maths (or Science with Economics) is ideal. Build strong quantitative skills — investment banking requires heavy financial modelling and Excel. Economics, Maths, and English are key.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Economics", "Accounts", "English"] },
    { careerId: ib.id, title: "Graduation: Finance/Economics/Engineering", description: "BCom, BA Economics, B.Tech — all acceptable. Most IBankers from Indian background come via IIT + IIM or top colleges. Build Excel and financial modelling skills during graduation itself.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Financial Modelling", "Excel", "Economics", "Valuation Basics"] },
    { careerId: ib.id, title: "MBA Finance from Top B-School (Critical)", description: "IIM/ISB/FMS MBA with Finance specialisation is the primary entry path to investment banking. Target internship at investment banks during MBA — most full-time offers come from summer internships.", duration: "2 years MBA", phase: "MBA", order: 3, skills: ["DCF Valuation", "M&A Modelling", "Bloomberg", "Financial Analysis"] },
    { careerId: ib.id, title: "CFA Certification (Highly Valued)", description: "CFA (Chartered Financial Analyst) — 3 levels, globally recognised. Level 1 alone adds credibility. Passing all 3 levels takes ~3–4 years but opens global opportunities. Study alongside MBA or work.", duration: "3–4 years (parallel)", phase: "Certification", order: 4, skills: ["CFA Level 1/2/3", "Portfolio Management", "Ethics", "Financial Reporting"] },
    { careerId: ib.id, title: "Career Progression in Investment Banking", description: "Analyst (₹12–20 LPA) → Associate (₹20–35 LPA) → VP (₹35–60 LPA) → Director (₹60–1 Crore) → MD. Firms: Goldman Sachs, Morgan Stanley, JPMorgan, Kotak IB, Axis Capital, JM Financial. Exit: Hedge Fund, PE, Corp Dev.", duration: "Career", phase: "Career", order: 5, skills: ["Deal Execution", "Client Pitching", "Valuation", "Due Diligence"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: ib.id, title: "How to Get Into Investment Banking in India", url: "https://www.youtube.com/watch?v=fmr2y65lRZI", channelName: "Wall Street Oasis", description: "Complete guide to breaking into investment banking from India" },
    { careerId: ib.id, title: "CFA Level 1 — Is It Worth It in 2025?", url: "https://www.youtube.com/watch?v=tO5pOMXmcLg", channelName: "AnalystPrep", description: "CFA exam guide — is the CFA worth pursuing for Indian finance professionals?" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: ib.id, question: "What do Investment Bankers actually do?", answer: "IB has two sides: (1) Advisory — help companies with M&A (mergers, acquisitions), IPOs, fund raises. You create pitch books and financial models. (2) Sales & Trading — trade securities (stocks, bonds, derivatives) for clients or proprietary accounts. Both are high-pressure, high-reward careers." },
    { careerId: ib.id, question: "Is Investment Banking in India as lucrative as the West?", answer: "Not at the same level, but pay is excellent by Indian standards. Senior bankers at bulge bracket firms (Goldman, JPMorgan, Morgan Stanley India) earn ₹50 lakh–2 crore. Indian boutique IB (Kotak, Axis Capital) pays ₹20–60 lakh at senior levels. Bonus culture means top performers can double their base salary." },
  ]);

  // ── ACTUARY ────────────────────────────────────────────────────────────────
  const actuary = find("Actuary");
  await db.insert(roadmapStepsTable).values([
    { careerId: actuary.id, title: "Class 10–12: PCM (Maths is Critical)", description: "Strong Mathematics is non-negotiable for actuarial science. PCM with high scores. Consider taking Statistics as additional subject if available. Love for numbers and data is essential.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Statistics", "Physics", "Computer Science"] },
    { careerId: actuary.id, title: "BSc Actuarial Science / Statistics / Maths", description: "BSc Actuarial Science from top colleges (University of Delhi, Christ University). Alternatively BSc Statistics/Maths. CUSAT, BITS, and some private universities offer specialised actuarial programs.", duration: "3 years", phase: "Degree", order: 2, skills: ["Probability", "Statistics", "Financial Mathematics", "Life Tables"] },
    { careerId: actuary.id, title: "IAI or Institute and Faculty of Actuaries (IFoA)", description: "Two main actuarial bodies in India: IAI (Institute of Actuaries of India) or UK-based IFoA. 15 actuarial exams across 3 stages. Average: 5–7 years to become a Fellow. Pass rate: ~40% per exam.", duration: "5–7 years (while working)", phase: "Exams", order: 3, skills: ["Actuarial Mathematics", "Statistics", "Financial Economics", "Excel/R/Python"] },
    { careerId: actuary.id, title: "Work While Passing Exams", description: "Most actuaries work as Actuarial Analysts while passing exams. Companies (LIC, IRDAI, Reinsurance firms) actively hire students who have passed even 2–3 papers. Salary increases with each exam passed.", duration: "5–7 years", phase: "Experience", order: 4, skills: ["Pricing Models", "Reserving", "Risk Analysis", "Insurance Products"] },
    { careerId: actuary.id, title: "Fellow Actuary (FIAI / FIA)", description: "On qualification: ₹20–50 LPA. Chief Actuary of major insurer: ₹50–1.5 Crore. Only ~5,000 actuaries in India vs 50,000 needed. The scarcity makes it one of the most financially rewarding careers.", duration: "Career", phase: "Career", order: 5, skills: ["Strategic Risk Management", "Board-Level Presentations", "Regulatory Compliance"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: actuary.id, title: "Actuary Career in India 2025 — Salary, Path, Reality", url: "https://www.youtube.com/watch?v=V3E7KGo2Ozs", channelName: "Actuarial Career India", description: "Complete actuarial career guide — exams, salary, and demand in India" },
    { careerId: actuary.id, title: "What Does an Actuary Do? — Day in the Life", url: "https://www.youtube.com/watch?v=k8sNDV_HWEM", channelName: "Actuarial Coaching", description: "Real-world day in the life of an actuary — work, challenges, rewards" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: actuary.id, question: "How long does it take to become a qualified actuary in India?", answer: "On average 5–7 years of passing exams while working. Each exam takes 3–6 months of preparation. 15 exams total. Many actuaries become Associates (9 exams) within 4 years which already commands ₹12–20 LPA. Full Fellowship takes 5–8 years." },
    { careerId: actuary.id, question: "Can arts or commerce students become actuaries?", answer: "Only if your Maths is exceptional. Actuarial science is deeply mathematical — calculus, linear algebra, probability theory, statistics. Commerce students with PCM can pursue it. Arts students without Maths background will struggle. The key is mathematical aptitude, not stream." },
  ]);

  // ── BANK PO ────────────────────────────────────────────────────────────────
  const bankpo = find("Bank PO / Banking Professional");
  await db.insert(roadmapStepsTable).values([
    { careerId: bankpo.id, title: "Any Stream — Build Aptitude Foundation", description: "Bank PO exams accept graduates from ANY stream — Engineering, Commerce, Arts, Science. Focus on Mathematics, English, and General Awareness from Class 11 itself. Reading newspapers daily is key.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "English", "General Awareness", "Current Affairs"] },
    { careerId: bankpo.id, title: "Complete Graduation (Mandatory)", description: "Any graduation qualifies — BA, BCom, B.Tech, BSc. Minimum 60% marks preferred (some banks require 50%). Use graduation years to build quantitative aptitude and English skills. Start mock tests from Year 2.", duration: "3 years", phase: "Degree", order: 2, skills: ["Quantitative Aptitude", "Reasoning", "English Language", "Computer Knowledge"] },
    { careerId: bankpo.id, title: "IBPS PO / SBI PO Preparation (6–12 months)", description: "Two major exams: IBPS PO (for all nationalised banks) and SBI PO (State Bank of India). 3-stage process: Prelims → Mains → Interview. Join a test series. Practice 50+ mock tests. Study from Mrunal, Oliveboard, Adda247.", duration: "6–12 months", phase: "Preparation", order: 3, skills: ["Quantitative Aptitude", "Data Interpretation", "Reasoning", "English"] },
    { careerId: bankpo.id, title: "IBPS/SBI Interview Preparation", description: "Bank interview focuses on: banking awareness, personal interview, general awareness. Study RBI policies, banking terms, current financial news. Dress professionally. Join group discussion practice sessions.", duration: "1–2 months", phase: "Interview", order: 4, skills: ["Banking Knowledge", "GD/PI", "Current Affairs", "Personality Development"] },
    { careerId: bankpo.id, title: "Bank PO Career Progression", description: "PO → Officer Scale II → Manager → Senior Manager → AGM → DGM → GM → CGM. Promotions every 2–3 years. Salary: PO ₹5 LPA → Scale III ₹10 LPA → AGM ₹15 LPA → GM ₹20 LPA. Perks: housing loan at 1%, car loan, LTC, medical.", duration: "Career", phase: "Career", order: 5, skills: ["Credit Analysis", "Branch Management", "NPA Recovery", "Customer Service"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: bankpo.id, title: "IBPS PO 2025 Complete Preparation Strategy", url: "https://www.youtube.com/watch?v=lQ2wOFPe3h0", channelName: "Adda247 Banking", description: "Complete IBPS PO preparation strategy — syllabus, books, and exam pattern" },
    { careerId: bankpo.id, title: "SBI PO 2025 — Strategy and Salary Details", url: "https://www.youtube.com/watch?v=UX5pq1HOrAI", channelName: "Oliveboard", description: "SBI PO exam preparation and career growth insights" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: bankpo.id, question: "What is the salary of a Bank PO in India?", answer: "SBI PO: ₹41,960/month basic + DA + HRA + other allowances = ₹65,000–75,000/month total. IBPS PO: similar structure. Annual CTC: ₹7–9 LPA including all allowances. After 10 years (AGM level): ₹12–16 LPA. Perks add significant value — housing loan at 1%, free banking services, pension." },
    { careerId: bankpo.id, question: "How many attempts are allowed for IBPS PO?", answer: "There is NO limit on the number of attempts for IBPS PO. Age limit: General: up to 30 years, OBC: 33, SC/ST: 35. You can attempt every year until you cross the age limit. This makes it very student-friendly — persistence pays off." },
  ]);

  // ── MECHANICAL ENGINEER ────────────────────────────────────────────────────
  const mech = find("Mechanical Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: mech.id, title: "Class 10–12: PCM (Focus on Physics+Maths)", description: "Physics and Mathematics are the backbone of mechanical engineering. Strengthen your visualisation skills — mechanical engineering is about understanding how physical objects work. Build interest in machines and how things work.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Mathematics", "Chemistry", "Drawing"] },
    { careerId: mech.id, title: "B.Tech Mechanical Engineering (4 years)", description: "Crack JEE for IIT/NIT. Learn Thermodynamics, Fluid Mechanics, Manufacturing, Machine Design, Material Science. AutoCAD and SolidWorks are essential tools — learn them in Year 2 itself.", duration: "4 years", phase: "Degree", order: 2, skills: ["Thermodynamics", "CAD/CAM", "Manufacturing Processes", "SolidWorks", "MATLAB"] },
    { careerId: mech.id, title: "Internship at Manufacturing/Automotive Company", description: "Target internships at Tata Motors, Mahindra, L&T, BHEL, Bosch, Bajaj. Hands-on experience in manufacturing plants builds skills no classroom can. Industrial training during summer vacations.", duration: "Summers", phase: "Internship", order: 3, skills: ["Manufacturing", "Quality Control", "Project Management", "AutoCAD"] },
    { careerId: mech.id, title: "Crack GATE for PSU Jobs / MTech", description: "GATE Mechanical opens PSU jobs: BHEL, ONGC, NTPC, Indian Railways (IRSE), Defence R&D (DRDO). PSU salary: ₹8–20 LPA starting. MTech from IIT with GATE scholarship: ₹12,400/month stipend.", duration: "6–12 months prep", phase: "GATE", order: 4, skills: ["GATE Subjects", "Theory of Machines", "Production Engineering", "Fluid Mechanics"] },
    { careerId: mech.id, title: "Career: Manufacturing / Automotive / Oil & Gas / Aerospace", description: "Fresher in automotive: ₹3–6 LPA. PSU after GATE: ₹8–15 LPA. Oil and gas sector (ONGC, HPCL): ₹10–25 LPA. Aerospace (HAL, DRDO): ₹6–18 LPA. Core manufacturing with 5+ years: ₹12–25 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Product Design", "Quality Management", "Project Engineering", "R&D"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: mech.id, title: "Mechanical Engineering Career 2025 — Scope, PSU, Core Jobs", url: "https://www.youtube.com/watch?v=4K6PQ4w3H0o", channelName: "GATE Academy", description: "Complete mechanical engineering career guide — GATE, PSU, and private sector" },
    { careerId: mech.id, title: "GATE Mechanical 2025 Strategy — Topper's Tips", url: "https://www.youtube.com/watch?v=mJuBX3RhQmk", channelName: "Engineers Zone", description: "GATE Mechanical Engineering preparation strategy and study plan" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: mech.id, question: "Is Mechanical Engineering worth it in 2025?", answer: "Yes, especially for core roles. EV revolution (Tata, Ola, Mahindra Electric), aerospace (India's defence boom), renewable energy, and manufacturing (PLI scheme) all need mechanical engineers. GATE score opens PSU doors with ₹10+ LPA starting. The key is getting industry-specific experience." },
    { careerId: mech.id, question: "How to switch from Mechanical Engineering to Software/IT?", answer: "Many mech engineers successfully transition to IT/software. Path: Learn Python or JavaScript (3 months) → build 2–3 projects → FAANG-style interview prep → apply at IT companies. Companies like TCS, Infosys, Wipro hire mechanical engineers. The key is demonstrating programming skills regardless of degree." },
  ]);

  // ── ARCHITECT ──────────────────────────────────────────────────────────────
  const arch = find("Architect");
  await db.insert(roadmapStepsTable).values([
    { careerId: arch.id, title: "Class 10–12: PCM with Drawing/Art", description: "PCM is required for B.Arch admission. Strong interest in drawing, art, and spatial thinking is essential. Architecture blends engineering precision with artistic creativity.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "Drawing", "Art", "Spatial Thinking"] },
    { careerId: arch.id, title: "Crack NATA / JEE Paper 2", description: "Two main entrance exams: NATA (National Aptitude Test in Architecture) — for SPA/private colleges. JEE Paper 2 (B.Arch) — for IIT/NIT. NATA tests drawing, maths, and aesthetic sensitivity. Apply to both.", duration: "6–12 months prep", phase: "Entrance", order: 2, skills: ["Drawing", "Mathematics", "Aesthetic Judgment", "3D Visualization"] },
    { careerId: arch.id, title: "5-Year B.Arch Degree", description: "Design studios each semester — the most creative and intense part. Learn AutoCAD, Revit, SketchUp, 3ds Max, Rhino. History of architecture, structures, environmental design, urban planning. Build a stunning portfolio.", duration: "5 years", phase: "Degree", order: 3, skills: ["AutoCAD", "Revit", "SketchUp", "3ds Max", "Structural Design", "Urban Planning"] },
    { careerId: arch.id, title: "Internship + Council of Architecture Registration", description: "Mandatory 2-year internship at a registered architecture firm after B.Arch. Council of Architecture (CoA) registration required to practice legally. Top firms: Studio B.V., CP Kukreja, Hafeez Contractor.", duration: "2 years", phase: "Internship", order: 4, skills: ["Site Supervision", "Project Management", "Client Coordination", "Contractor Management"] },
    { careerId: arch.id, title: "Career: Design / Construction / Urban Planning / Abroad", description: "Junior architect: ₹3–5 LPA. Experienced architect: ₹8–20 LPA. Own firm with 5+ projects: ₹15–50 LPA. Urban planning (city/government): ₹8–20 LPA. Abroad (Dubai, Singapore, UK): ₹20–50 LPA. Top architects earn crores per project.", duration: "Career", phase: "Career", order: 5, skills: ["Design Management", "Business Development", "Tender Documentation", "Project Delivery"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: arch.id, title: "Architecture Career in India 2025 — NATA, Scope, Salary", url: "https://www.youtube.com/watch?v=3xBbQ1mTNCI", channelName: "Architecture Mentor", description: "Complete architecture career guide — NATA, best colleges, salary" },
    { careerId: arch.id, title: "NATA 2025 Complete Preparation Guide", url: "https://www.youtube.com/watch?v=x0JbkU-mDzU", channelName: "NATA Coaching", description: "Complete NATA preparation strategy — drawing, maths, and aesthetics" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: arch.id, question: "What is the difference between Architecture and Civil Engineering?", answer: "Architecture: focuses on design, aesthetics, spatial experience, and functionality. Civil Engineering: focuses on structural analysis, load-bearing calculations, materials, and construction management. Both work together — architects design, civil engineers ensure structural safety. Great career: both degrees, or collaboration." },
    { careerId: arch.id, question: "Is architecture a good career in India?", answer: "Good career with growing opportunity. India's construction sector is the world's 3rd largest and growing at 9% annually. Smart Cities Mission, PMAY (housing for all), and infra boom create massive demand. Own practice and high-end residential design command premium fees." },
  ]);

  // ── PILOT ─────────────────────────────────────────────────────────────────
  const pilot = find("Pilot / Aviation");
  await db.insert(roadmapStepsTable).values([
    { careerId: pilot.id, title: "Class 10–12: PCM (Maths + Physics Critical)", description: "PCM is mandatory for CPL (Commercial Pilot Licence). Maths and Physics are tested in DGCA ground exams. Scores don't need to be exceptional but must be passing. Medical Class 2 certificate needed — get eye check-up done.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "English", "Physical Fitness"] },
    { careerId: pilot.id, title: "Choose a DGCA-Approved Flying School", description: "Options: India (Indira Gandhi Rashtriya Uran Akademi, Ahmedabad Flying Club, IGRUA) — ₹50–70 lakh total. Abroad (USA, Canada, Philippines) — ₹40–60 lakh but better training. USA training is most popular due to FAA licence ease.", duration: "2 years", phase: "Training", order: 2, skills: ["Basic Flying", "Navigation", "Meteorology", "Air Law"] },
    { careerId: pilot.id, title: "Student Pilot Licence → Private Pilot Licence (PPL)", description: "SPL (first licence): Solo flights after ~20 hours. PPL: 40 hours total — can fly with passengers but not commercially. This stage teaches the fundamentals of flying — thrilling and confidence-building.", duration: "6 months", phase: "PPL", order: 3, skills: ["Aircraft Control", "Radio Communication", "Emergency Procedures", "Instrument Flying"] },
    { careerId: pilot.id, title: "Commercial Pilot Licence (CPL) — 200 Hours Total", description: "CPL requires 200 total flying hours. Pass DGCA ground exams (Air Navigation, Meteorology, Air Regulations, Technical General, Technical Specific). CPL allows you to be paid to fly commercially.", duration: "1.5–2 years total", phase: "CPL", order: 4, skills: ["Multi-Engine Flying", "Instrument Rating", "Night Flying", "Cross Country Flights"] },
    { careerId: pilot.id, title: "Airline Type Rating → First Officer → Captain", description: "After CPL: join a regional airline or get sponsored Type Rating (₹15–25 lakh additional). Join as First Officer at IndiGo, Air India, SpiceJet. First Officer: ₹1.5–3 lakh/month. Captain after 3,000+ hours: ₹4–8 lakh/month.", duration: "Career", phase: "Career", order: 5, skills: ["Boeing/Airbus Type Rating", "CRM", "Multi-Crew Operations", "Airline Procedures"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: pilot.id, title: "How to Become a Pilot in India 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=KX3xn5nQmtk", channelName: "Pilot Career India", description: "Complete pilot training guide — costs, schools, DGCA process" },
    { careerId: pilot.id, title: "Indian Pilot Salary 2025 — IndiGo, Air India, SpiceJet", url: "https://www.youtube.com/watch?v=MnEkEfDf-pM", channelName: "Aviation Career", description: "Real pilot salary breakdown at Indian airlines — First Officer to Captain" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: pilot.id, question: "What is the total cost to become a pilot in India?", answer: "CPL training in India: ₹50–80 lakh total. In USA/Philippines: ₹40–60 lakh. Plus type rating after CPL: ₹15–25 lakh. Total investment: ₹65–1 crore. Returns: IndiGo First Officer earns ₹1.5–2 lakh/month from Day 1. Captain after 7–10 years earns ₹5–8 lakh/month. ROI is excellent." },
    { careerId: pilot.id, question: "Is vision correction allowed to be a pilot?", answer: "Yes! Spectacles and contact lenses are allowed for Class 1 medical (required for CPL). Power limits: between -6 to +5 diopters. Laser eye surgery (LASIK) is now allowed by DGCA after evaluation. Get a Class 1 medical examination done before starting training to confirm eligibility." },
  ]);

  // ── FASHION DESIGNER ───────────────────────────────────────────────────────
  const fashion = find("Fashion Designer");
  await db.insert(roadmapStepsTable).values([
    { careerId: fashion.id, title: "Class 10–12: Any Stream (Arts Preferred)", description: "Any stream accepted for fashion design. Arts/Humanities gives broader creative foundation. Start drawing, sketching, and building design vocabulary from school. Follow fashion shows, trends, and designers.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Sketching", "Creativity", "Color Theory", "Trend Awareness"] },
    { careerId: fashion.id, title: "Crack NIFT / NID / Pearl Academy Entrance", description: "NIFT (National Institute of Fashion Technology) has 16 campuses across India — the premier fashion institute. NID (National Institute of Design) for product/textile design. Pearl Academy and INIFD for private options.", duration: "6–12 months prep", phase: "Entrance", order: 2, skills: ["Sketching", "Creative Ability Test (CAT)", "General Ability Test (GAT)", "Presentation Skills"] },
    { careerId: fashion.id, title: "4-Year B.Des Fashion Design", description: "Learn pattern making, draping, garment construction, textile science, fashion illustration, CAD for fashion. Build collections each semester. Industry exposure through fashion weeks (Lakmé Fashion Week student shows).", duration: "4 years", phase: "Degree", order: 3, skills: ["Pattern Making", "Draping", "Fashion Illustration", "Adobe Illustrator", "Textile Knowledge"] },
    { careerId: fashion.id, title: "Internship at Fashion Brand / Boutique", description: "Intern at labels like Sabyasachi, Anita Dongre, Fabindia, H&M India, or Myntra's in-house design team. Valuable connections for future placement. Assist with collection development.", duration: "3–6 months", phase: "Internship", order: 4, skills: ["Collection Development", "Trend Research", "Buyer Communication", "Manufacturing"] },
    { careerId: fashion.id, title: "Career: Designer / Stylist / Own Label / Buying", description: "Fashion Designer at brand (₹3–12 LPA). Fashion Stylist for films/magazines (₹5–20 LPA per project). Own label: unlimited potential. Buying/Merchandising at Myntra/Zara: ₹6–20 LPA. Celebrity styling: ₹1–5 lakh/day.", duration: "Career", phase: "Career", order: 5, skills: ["Brand Development", "Trend Forecasting", "Buyer Management", "Social Media"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: fashion.id, title: "NIFT 2025 — Preparation, Admission, Fees", url: "https://www.youtube.com/watch?v=YzH0TE2pJaM", channelName: "NIFT Guidance", description: "Complete NIFT admission guide — CAT/GAT exam prep and college life" },
    { careerId: fashion.id, title: "Fashion Design Career in India — Scope, Salary, Reality", url: "https://www.youtube.com/watch?v=PFXiB3y-EXM", channelName: "Fashion Career India", description: "Real talk about fashion design career in India — income, growth, challenges" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: fashion.id, question: "Do I need to be good at sketching to be a fashion designer?", answer: "Yes, basic sketching is essential — but you don't need to be a fine artist. Fashion illustration has its own style. Practice by copying fashion sketches. NIFT/NID also test you on creative ability. Many great designers have functional (not beautiful) sketching skills — the ideas and execution matter more." },
    { careerId: fashion.id, question: "Can I start my own fashion label without a degree?", answer: "Yes! Many successful Indian designers are self-taught. Tarun Tahiliani and Manish Malhotra are industry legends. However, a degree from NIFT/NID gives invaluable technical skills, industry connections, and credibility. For luxury/high-end fashion, formal education is strongly recommended." },
  ]);

  // ── ANIMATION / VFX ────────────────────────────────────────────────────────
  const vfx = find("Animation / VFX Artist");
  await db.insert(roadmapStepsTable).values([
    { careerId: vfx.id, title: "Class 10–12: Any Stream (PCM/Arts)", description: "All streams accepted. Start exploring animation tools — Blender (free), Krita, After Effects. Watch behind-the-scenes of VFX films to understand the craft. Build 3D spatial thinking ability.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Drawing", "Creativity", "Computer Skills", "3D Thinking"] },
    { careerId: vfx.id, title: "B.Sc Animation / BDes / Diploma", description: "BSc Animation from MAAC, Frameboxx, Arena Animation, or college-based programs. BDes from NID/SPA for quality education. FTII (Film & Television Institute of India) for film animation. Learn the full pipeline: modelling, rigging, texturing, lighting, rendering.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Maya", "3ds Max", "After Effects", "ZBrush", "Nuke", "Photoshop"] },
    { careerId: vfx.id, title: "Build a Showreel Portfolio", description: "A showreel (60–90 second demo reel) showing your best work is your resume. Quality over quantity — 5 exceptional shots > 50 average ones. Specialise: 3D modelling, character animation, VFX compositing, or motion graphics.", duration: "6–12 months", phase: "Portfolio", order: 3, skills: ["Compositing", "Rendering", "Motion Graphics", "Character Animation", "VFX"] },
    { careerId: vfx.id, title: "Internship at VFX Studio", description: "Target: Prime Focus World, DNEG, Makuta VFX (RRR), Red Chillies (SRK's studio), DQ Entertainment, Tata Elxsi. Bollywood and Hollywood both hire Indian VFX artists extensively.", duration: "3–6 months", phase: "Internship", order: 4, skills: ["Pipeline Knowledge", "Team Collaboration", "Deadline Management", "Technical Skills"] },
    { careerId: vfx.id, title: "Career: Bollywood / OTT / Gaming / Advertising", description: "Junior VFX artist: ₹3–5 LPA. Senior VFX artist: ₹8–20 LPA. Lead/Supervisor: ₹15–35 LPA. OTT platforms (Netflix, Amazon, Disney+Hotstar) are creating massive demand. Top VFX supervisors earn ₹25–50 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Production Management", "Client Communication", "Bidding", "Technical Direction"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: vfx.id, title: "VFX Career in India 2025 — Scope, Studios, Salary", url: "https://www.youtube.com/watch?v=2N2GkBxVQQ4", channelName: "VFX Career India", description: "Complete VFX career guide — best studios, courses, and salary in India" },
    { careerId: vfx.id, title: "Blender 4.0 Complete Beginner Course — Free", url: "https://www.youtube.com/watch?v=B0J27sf9N1Y", channelName: "Blender Guru", description: "Complete free Blender 3D animation course for beginners" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: vfx.id, question: "What software should I learn for VFX in India?", answer: "Industry standard: Autodesk Maya (animation/rigging), Nuke (compositing), Houdini (FX/simulations), After Effects (motion graphics), ZBrush (sculpting), Unreal Engine (real-time VFX). Start with Maya and After Effects. Blender is free and excellent for learning 3D." },
    { careerId: vfx.id, question: "Did RRR's VFX get done in India?", answer: "Yes! Makuta VFX (Hyderabad) did the iconic 'Naatu Naatu' and many VFX sequences for RRR. Red Chillies VFX did Shah Rukh Khan films. Prime Focus World (Mumbai) works on Hollywood films. India's VFX industry is world-class and growing — perfect timing to enter this field." },
  ]);

  // ── JOURNALIST ────────────────────────────────────────────────────────────
  const journo = find("Journalist / Media Professional");
  await db.insert(roadmapStepsTable).values([
    { careerId: journo.id, title: "Class 10–12: Any Stream (Arts Preferred)", description: "Arts gives strong foundation in language, social sciences, and current affairs. But all streams are accepted. Build reading habits — read 2 newspapers daily (The Hindu, Indian Express). Write a blog.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["English/Hindi", "Writing", "Current Affairs", "Reading"] },
    { careerId: journo.id, title: "BA Mass Communication / BA Journalism", description: "Best colleges: AJK MCRC (Jamia), IIMC, Symbiosis Media, ACJ Chennai. Top private: XIC Mumbai. Study journalism ethics, reporting, editing, broadcast, digital media, public relations, advertising.", duration: "3 years", phase: "Degree", order: 2, skills: ["Reporting", "Editing", "Photography", "Video Production", "Media Law"] },
    { careerId: journo.id, title: "IIMC / ACJ / PG in Journalism", description: "Indian Institute of Mass Communication (IIMC, New Delhi) — India's top journalism school. 1-year PG diploma. Placement at NDTV, India Today, Times of India, The Hindu, BBC India. Highly competitive — 5,000 applicants for 150 seats.", duration: "1 year PG", phase: "Postgraduate", order: 3, skills: ["Television Journalism", "Print Journalism", "Digital Media", "Data Journalism"] },
    { careerId: journo.id, title: "Internship: Print / TV / Digital", description: "Print: TOI, HT, The Hindu. TV: NDTV, CNN-News18, Republic, India Today. Digital: The Wire, Scroll, Quint, Print. Even unpaid internships here lead to full-time jobs. Start writing for college newspaper or blog.", duration: "2–4 months", phase: "Internship", order: 4, skills: ["News Writing", "Story Pitching", "Source Building", "Fact Checking"] },
    { careerId: journo.id, title: "Career: Reporter → Editor → Bureau Chief → Editor-in-Chief", description: "Reporter (₹2–5 LPA) → Senior Reporter (₹5–10 LPA) → Desk Editor (₹8–15 LPA) → Bureau Chief (₹15–25 LPA) → Editor (₹20–50 LPA). Anchor at NDTV/Republic: ₹15–40 LPA. Independent journalism/YouTube: unlimited.", duration: "Career", phase: "Career", order: 5, skills: ["Editorial Judgment", "Team Leadership", "Investigations", "Brand Building"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: journo.id, title: "Journalism Career in India 2025 — IIMC, Salary, Reality", url: "https://www.youtube.com/watch?v=Pog1IIK-MzA", channelName: "Media Career India", description: "Complete journalism career guide — best institutes, salary, entry path" },
    { careerId: journo.id, title: "IIMC 2025 Entrance Preparation Guide", url: "https://www.youtube.com/watch?v=6m5pXoH7Tnc", channelName: "IIMC Coaching", description: "IIMC entrance exam preparation — current affairs, writing, and interview" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: journo.id, question: "Is journalism a good career in India in 2025?", answer: "Digital journalism is thriving — The Wire, Scroll, Newslaundry, Quint are growing fast. Independent journalists with YouTube channels earn well. Traditional print is declining but quality journalists are always valued. Investigative journalism, business journalism, and sports journalism have strong career prospects." },
    { careerId: journo.id, question: "Can I become a journalist without a journalism degree?", answer: "Yes! Many top journalists started with other degrees. What matters: excellent writing, deep research, source network, and credibility. Start a blog or YouTube channel on a specific beat (politics, business, sports). Breaking stories or viral content can jumpstart a media career even without a degree." },
  ]);

  // ── TEACHER / PROFESSOR ────────────────────────────────────────────────────
  const teacher = find("Teacher / Professor");
  await db.insert(roadmapStepsTable).values([
    { careerId: teacher.id, title: "Class 10–12: Choose a Subject You Love", description: "The best teachers are passionate about their subject. Whether it's Maths, Science, English, History, or any language — choose a stream you want to teach others. Good communication skills are equally important.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Subject Knowledge", "Communication", "Patience", "English"] },
    { careerId: teacher.id, title: "Graduation in Your Subject (3–4 years)", description: "B.Sc (Science), BA (Arts/Humanities), BCom (Commerce), B.Tech (Technical subjects). Aim for 60%+ marks — TGT/PGT and UGC-NET require minimum 50–55% marks. Join student teaching communities.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Deep Subject Knowledge", "Academic Writing", "Research", "Presentation"] },
    { careerId: teacher.id, title: "B.Ed — Bachelor of Education (2 years)", description: "B.Ed is mandatory to teach in government schools (Class VI–XII). 2-year professional degree covering pedagogy, child psychology, teaching methods, and practice teaching (100 days in school). NCTE-approved colleges only.", duration: "2 years", phase: "B.Ed", order: 3, skills: ["Teaching Methods", "Lesson Planning", "Child Psychology", "Classroom Management"] },
    { careerId: teacher.id, title: "CTET / TET / KVS / NVS Exams", description: "CTET (Central TET): mandatory for KVS, NVS, Delhi schools. State TET: for respective state schools. KVS (Kendriya Vidyalaya Sangathan): 1,200+ schools, excellent salary. NVS (Navodaya): residential schools. DSSSB: Delhi government schools.", duration: "6–12 months prep", phase: "Recruitment", order: 4, skills: ["CTET/TET Subjects", "Child Development", "Pedagogy", "Subject Methods"] },
    { careerId: teacher.id, title: "Career: School → College → Professor", description: "Government school TGT: ₹9–15 LPA (+ pension, stability). KVS/NVS teacher: ₹7–15 LPA. Private school (DPS, Amity): ₹4–10 LPA. College lecturer: PG + NET required. UGC Professor: ₹15–25 LPA. Coaching teacher (BYJU'S, PW, Unacademy): ₹10–50 LPA. Top tutors: ₹1 crore+.", duration: "Career", phase: "Career", order: 5, skills: ["Curriculum Design", "Research", "Mentoring", "Educational Technology"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: teacher.id, title: "CTET 2025 Complete Preparation Strategy", url: "https://www.youtube.com/watch?v=eeN56fFEWdQ", channelName: "KV Guruji CTET", description: "Complete CTET preparation strategy — Paper 1 and Paper 2" },
    { careerId: teacher.id, title: "Teacher Salary in India 2025 — Government vs Private", url: "https://www.youtube.com/watch?v=WdM-6zVoTrE", channelName: "Teaching Career India", description: "Detailed comparison of government and private school teacher salaries" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: teacher.id, question: "What is the salary of a government school teacher in India?", answer: "KVS TGT (Trained Graduate Teacher): ₹44,900–1,42,400/month (Pay Level 7) + HRA + DA = ₹7–10 LPA total. PGT (Post Graduate Teacher): ₹47,600–1,51,100 = ₹8–12 LPA. State government schools vary: ₹5–9 LPA. Plus: pension, job security, holidays — total benefits make it very valuable." },
    { careerId: teacher.id, question: "Can I become a teacher without B.Ed?", answer: "For private schools below Class 8: possible without B.Ed. For government schools (Class 1–12): B.Ed is mandatory by NCTE regulation. International schools (British, IB, CBSE private): some may hire without B.Ed if subject expertise is strong. College lecturers: need PG + NET/SLET (B.Ed not required)." },
  ]);

  // ── BIOTECHNOLOGIST ────────────────────────────────────────────────────────
  const biotech = find("Biotechnologist / Researcher");
  await db.insert(roadmapStepsTable).values([
    { careerId: biotech.id, title: "Class 10–12: PCB (Biology + Chemistry Focus)", description: "Biology and Chemistry are foundational. PCM is also acceptable (for B.Tech Biotech). Build strong basics in Cell Biology, Genetics, Organic Chemistry. Science Olympiads are great for preparation.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Mathematics", "Physics"] },
    { careerId: biotech.id, title: "BSc Biotechnology or B.Tech Biotech", description: "BSc (3 years): broader, includes basic sciences. B.Tech (4 years via JEE): more engineering-oriented, better for industry jobs. Top colleges: JNU, Delhi University, VIT, Manipal, SRM, BITS. Research aptitude is more important than college ranking.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Molecular Biology", "Genetics", "Microbiology", "Biochemistry", "Lab Techniques"] },
    { careerId: biotech.id, title: "MSc / MTech Biotechnology (Critical)", description: "MSc is nearly mandatory for good opportunities in biotech. CSIR, DBT, ICMR entrance exams for top research institutes. JNU's MSc Biotech is extremely prestigious. DBT-JRF opens funded PhD pathways.", duration: "2 years", phase: "Postgraduate", order: 3, skills: ["PCR", "ELISA", "Cell Culture", "Bioinformatics", "Gene Cloning"] },
    { careerId: biotech.id, title: "PhD / Research / Industry", description: "PhD from IIITs/IISc/CSIR labs: leads to research career (CSIR Scientist: ₹8–18 LPA). Industry at Biocon, Sun Pharma, Dr. Reddy's, Serum Institute, Piramal: ₹5–15 LPA. Bioinformatics + coding: cross to tech sector (₹8–20 LPA).", duration: "Research: 5–6 years PhD", phase: "Career", order: 4, skills: ["Research Design", "Data Analysis", "Publication", "Grant Writing", "Industry Protocols"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: biotech.id, title: "Biotechnology Career in India 2025 — Scope, Salary, Jobs", url: "https://www.youtube.com/watch?v=7ZQqGFfJOTQ", channelName: "BioTech Career India", description: "Complete biotechnology career guide for Indian students" },
    { careerId: biotech.id, title: "CSIR NET Life Sciences 2025 — Preparation Strategy", url: "https://www.youtube.com/watch?v=RyBlQ55oYPg", channelName: "Bio Mentor", description: "CSIR NET Life Sciences preparation for MSc and PhD admissions" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: biotech.id, question: "What is the scope of Biotechnology in India?", answer: "India's biotech sector is growing at 15% annually — Biocon, Serum Institute, Sun Pharma are world leaders. COVID-19 showcased India's pharma strength. Gene therapy, personalised medicine, agri-biotech, and biofuels are the next frontiers. With proper qualifications (MSc + PhD), this field offers excellent opportunities." },
    { careerId: biotech.id, question: "Should I do BSc Biotech or B.Tech Biotech?", answer: "B.Tech Biotech (via JEE): better for industry jobs, higher starting salary (₹4–8 LPA). BSc Biotech: more research-focused, ideal if you plan for MSc/PhD. If you have JEE score, B.Tech is recommended. If research is your passion, BSc → MSc at JNU/Delhi University is the better path." },
  ]);

  // ── NEW CAREERS ROADMAPS ────────────────────────────────────────────────────

  // ── JAVA FULL STACK DEVELOPER ─────────────────────────────────────────────
  const java = find("Java Full Stack Developer");
  await db.insert(roadmapStepsTable).values([
    { careerId: java.id, title: "Class 10–12: PCM/CS Basics", description: "Science with Computer Science or Mathematics. Start with basic programming logic — C or Python. Understanding of Object Oriented Programming concepts is the foundation of Java.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["C/C++", "Mathematics", "Logical Thinking", "Computer Science"] },
    { careerId: java.id, title: "Core Java Mastery", description: "Learn Java from scratch: OOP concepts (classes, inheritance, polymorphism), Collections Framework, Exception Handling, Multithreading, Java 8+ features (Streams, Lambdas). Platforms: NPTEL, Udemy, YouTube (Telusko, CodeWithHarry).", duration: "3–4 months", phase: "Core Java", order: 2, skills: ["Core Java", "OOP", "Collections", "Java 8+", "JVM Internals"] },
    { careerId: java.id, title: "Spring Boot Backend Development", description: "Spring Boot is the industry standard for Java backend. Build REST APIs, understand Dependency Injection, Spring Security (JWT auth), Hibernate/JPA for database, Spring Data JPA. Build 2–3 complete backend projects.", duration: "3–4 months", phase: "Backend", order: 3, skills: ["Spring Boot", "REST APIs", "Hibernate/JPA", "MySQL/PostgreSQL", "Spring Security"] },
    { careerId: java.id, title: "React.js / Angular Frontend", description: "Java Full Stack = Spring Boot backend + React/Angular frontend. Learn React (component model, hooks, state management with Redux) or Angular (TypeScript, NgRx). Most companies prefer React.", duration: "2–3 months", phase: "Frontend", order: 4, skills: ["React.js", "JavaScript", "TypeScript", "HTML/CSS", "REST API Integration"] },
    { careerId: java.id, title: "Build Projects + DSA + Interview Prep", description: "Build 2–3 full-stack projects (e-commerce, banking app, todo with auth). Solve 200+ LeetCode questions (easy + medium). Understand System Design basics. Practice Java interview questions.", duration: "3–4 months", phase: "Career", order: 5, skills: ["DSA", "System Design", "Microservices", "Docker", "GitHub"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: java.id, title: "Java Full Stack Developer Roadmap 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=7T7r-oiCFEA", channelName: "Telusko", description: "Complete Java full stack development roadmap — Spring Boot + React" },
    { careerId: java.id, title: "Spring Boot Full Course in Hindi — REST APIs + Database", url: "https://www.youtube.com/watch?v=35EQXmHKZYs", channelName: "Telusko", description: "Complete Spring Boot course in Hindi — REST API development" },
    { careerId: java.id, title: "Java DSA Full Course for Placements 2025", url: "https://www.youtube.com/watch?v=rZ41y93P2Qo", channelName: "Apna College", description: "Complete Java DSA course for placements and competitive coding" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: java.id, question: "Which companies hire Java Full Stack developers in India?", answer: "Almost every large company! Banks (HDFC, ICICI, Axis tech teams), IT giants (TCS, Infosys, Wipro, Cognizant), product companies (Flipkart, Paytm, CRED), and global MNCs (JP Morgan, Goldman Sachs tech, Oracle, IBM). Java is the backbone of enterprise and banking software — demand will persist for decades." },
    { careerId: java.id, question: "What is the salary of a Java developer in India?", answer: "Fresher: ₹3.5–6 LPA at service companies (TCS, Infosys). ₹6–12 LPA at product/startup. 3 years experience: ₹12–25 LPA. Senior Java Full Stack (6+ years): ₹20–40 LPA. Specialist roles at top MNCs (JP Morgan, Goldman tech): ₹25–50 LPA." },
  ]);

  // ── MERN STACK DEVELOPER ─────────────────────────────────────────────────
  const mern = find("MERN Stack Developer");
  await db.insert(roadmapStepsTable).values([
    { careerId: mern.id, title: "HTML, CSS, JavaScript Fundamentals", description: "Start with the trinity of web dev. HTML5 for structure, CSS3 for styling (Flexbox, Grid), vanilla JavaScript (ES6+) for logic. Build 5+ static websites. JavaScript mastery is the single most important foundation for MERN.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["HTML5", "CSS3", "JavaScript ES6+", "DOM Manipulation", "Git/GitHub"] },
    { careerId: mern.id, title: "React.js — Frontend Library", description: "React is the R in MERN. Components, Props, State, Hooks (useState, useEffect), React Router, Context API, Redux Toolkit for state management. Build 3 React projects (todo, weather app, movie app).", duration: "2–3 months", phase: "React", order: 2, skills: ["React.js", "Hooks", "Redux", "Context API", "React Router", "Styled Components"] },
    { careerId: mern.id, title: "Node.js + Express.js — Backend", description: "Node.js is the N+E in MERN. Build REST APIs with Express.js, middleware, authentication with JWT, error handling, rate limiting. Deploy to Heroku/Railway/Render. Understand async/await, callbacks, promises deeply.", duration: "2–3 months", phase: "Backend", order: 3, skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Middleware", "npm"] },
    { careerId: mern.id, title: "MongoDB — NoSQL Database", description: "MongoDB is the M in MERN. Mongoose ODM for schema design, CRUD operations, aggregation pipelines, indexing. Understand when to use MongoDB vs SQL. Free tier on MongoDB Atlas for development.", duration: "1–2 months", phase: "Database", order: 4, skills: ["MongoDB", "Mongoose", "Aggregation", "Atlas", "NoSQL Design"] },
    { careerId: mern.id, title: "Full Projects + Deployment + Job Hunt", description: "Build 2 complete MERN apps (e-commerce with payments, social media clone). Deploy on Vercel (frontend) + Railway/Render (backend) + MongoDB Atlas. Write clean README. Apply to 20+ startups. Solve LeetCode medium.", duration: "2–3 months", phase: "Career", order: 5, skills: ["Full Stack Integration", "Deployment", "CI/CD", "Performance", "Interview Prep"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: mern.id, title: "MERN Stack Full Course 2025 — 10 Hour Complete Project", url: "https://www.youtube.com/watch?v=7CqJlxBYj-M", channelName: "JavaScript Mastery", description: "Complete MERN stack course with full-stack project from scratch" },
    { careerId: mern.id, title: "React JS Full Course in Hindi 2025 — Zero to Advanced", url: "https://www.youtube.com/watch?v=RGKi6LSPDLU", channelName: "CodeWithHarry", description: "Complete React.js course in Hindi — components to hooks to Redux" },
    { careerId: mern.id, title: "Node.js + Express Complete Course in Hindi", url: "https://www.youtube.com/watch?v=oNlMrpnUSFE", channelName: "Thapa Technical", description: "Complete Node.js and Express.js course in Hindi for backend development" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: mern.id, question: "How long does it take to learn MERN stack from scratch?", answer: "With consistent daily practice (4–5 hours): 6–9 months to be job-ready. Month 1–2: HTML/CSS/JS. Month 3–4: React. Month 5–6: Node/Express/MongoDB. Month 7–9: Build real projects + interview prep. Speed depends on coding hours invested daily." },
    { careerId: mern.id, question: "Should I learn MERN or Java Full Stack?", answer: "MERN: faster to learn, preferred at startups and product companies, all-JavaScript (one language for both frontend and backend). Java Full Stack: preferred at enterprise/banks/MNCs, higher enterprise salary, more job volume. Recommendation: MERN for quick job entry, Java for large enterprise career." },
  ]);

  // ── PYTHON FULL STACK ─────────────────────────────────────────────────────
  const pyfs = find("Python Full Stack Developer");
  await db.insert(roadmapStepsTable).values([
    { careerId: pyfs.id, title: "Python Fundamentals", description: "Python is the most beginner-friendly language. Core Python: data types, functions, OOP, file handling, error handling, virtual environments. Python is used for web development AND data science — makes you doubly valuable.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["Python 3", "OOP", "Data Structures", "File I/O", "pip"] },
    { careerId: pyfs.id, title: "Django or FastAPI Backend", description: "Django: batteries-included framework for building full web apps quickly (admin panel, ORM, auth included). FastAPI: modern, fast, perfect for building microservices and APIs. Learn Django first for solid foundation, FastAPI for modern API development.", duration: "3–4 months", phase: "Backend", order: 2, skills: ["Django", "FastAPI", "Django REST Framework", "ORM", "PostgreSQL"] },
    { careerId: pyfs.id, title: "React or Vue.js Frontend", description: "Pair Python backend with React (most popular) or Vue.js (gentler learning curve) for frontend. Since you're a Python developer, React is recommended for better job prospects. Build at least 3 full CRUD apps.", duration: "2–3 months", phase: "Frontend", order: 3, skills: ["React.js", "Axios", "JWT", "Material UI", "TypeScript"] },
    { careerId: pyfs.id, title: "Data Science Bridge (Bonus Python Advantage)", description: "Unique to Python Full Stack: you can pivot to Data Science/ML easily. Learn Pandas, NumPy, Matplotlib basics. Combine web skills with ML — build an ML-powered web app (recommendation engine, sentiment analyser).", duration: "2 months (optional)", phase: "Specialisation", order: 4, skills: ["Pandas", "NumPy", "Scikit-learn", "Flask/Django ML Deployment"] },
    { careerId: pyfs.id, title: "Build Portfolio + Interview Prep", description: "Deploy 2 complete projects on Heroku/AWS/DigitalOcean. Include one ML-integrated app to differentiate yourself. Python interviews: LeetCode 200+ problems, system design, Django/FastAPI-specific questions.", duration: "2–3 months", phase: "Career", order: 5, skills: ["AWS/GCP Deployment", "Docker", "Testing", "System Design"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: pyfs.id, title: "Python Django Full Stack Project — 8 Hour Tutorial", url: "https://www.youtube.com/watch?v=PtQiiknWUcI", channelName: "freeCodeCamp", description: "Complete Python Django full stack project from scratch" },
    { careerId: pyfs.id, title: "FastAPI Full Course 2025 — REST APIs with Python", url: "https://www.youtube.com/watch?v=0sOvCWFmrtA", channelName: "freeCodeCamp", description: "Complete FastAPI course for building modern Python REST APIs" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: pyfs.id, question: "Is Python good for full stack web development?", answer: "Absolutely! Django powers Instagram (when it started), Pinterest, Disqus, and thousands of startups. Python's versatility means a Python Full Stack developer can also work on Data Science and ML projects — making them extremely valuable in AI-driven companies." },
    { careerId: pyfs.id, question: "What is the salary of a Python Full Stack developer?", answer: "Fresher (6 months experience): ₹4–7 LPA. 1 year experience: ₹7–12 LPA. 3 years with Python + ML skills: ₹15–30 LPA. Senior Python Full Stack at AI/ML startup: ₹25–50 LPA. Python's dual-use in web + AI gives significant salary leverage." },
  ]);

  // ── REACT.JS DEVELOPER ────────────────────────────────────────────────────
  const reactDev = find("React.js Developer");
  await db.insert(roadmapStepsTable).values([
    { careerId: reactDev.id, title: "HTML/CSS/JavaScript Mastery", description: "React requires solid JS foundation. Master: ES6+ (arrow functions, destructuring, spread/rest, async/await), DOM APIs, event handling, fetch API. Without strong JS, React will be confusing and frustrating.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["HTML5", "CSS3/Tailwind", "JavaScript ES6+", "DOM", "Async/Await"] },
    { careerId: reactDev.id, title: "React Core Concepts", description: "JSX, Component lifecycle, Props vs State, Hooks (useState, useEffect, useRef, useContext, useMemo, useCallback), React Router v6, Code splitting. The hooks API is the modern React — master all hooks thoroughly.", duration: "2–3 months", phase: "React", order: 2, skills: ["React Hooks", "JSX", "Props/State", "React Router", "Context API"] },
    { careerId: reactDev.id, title: "State Management + Performance", description: "Redux Toolkit (industry standard), Zustand (simple alternative), React Query/TanStack Query for server state. Performance: useMemo, useCallback, React.memo, lazy loading, code splitting, bundle analysis.", duration: "1–2 months", phase: "Advanced", order: 3, skills: ["Redux Toolkit", "React Query", "Performance Optimisation", "Suspense", "Error Boundaries"] },
    { careerId: reactDev.id, title: "Testing + TypeScript + Build Tools", description: "TypeScript with React (industry standard in 2025). Testing: Jest + React Testing Library. Build tools: Vite (fast, modern) vs CRA. Next.js for SSR/SSG — highly valuable addition to React skills.", duration: "2 months", phase: "Professional", order: 4, skills: ["TypeScript", "Jest", "RTL", "Next.js", "Vite", "ESLint"] },
    { careerId: reactDev.id, title: "Build 3+ Projects + Job Ready", description: "Build: admin dashboard, social app with auth, e-commerce frontend. Each should use REST/GraphQL API, be deployed (Vercel, Netlify), and have TypeScript + testing. LinkedIn profile, portfolio site, and active GitHub.", duration: "2–3 months", phase: "Career", order: 5, skills: ["Portfolio", "GitHub", "Interview Prep", "System Design", "React DSA"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: reactDev.id, title: "React JS Full Course 2025 — 10 Hours Complete Tutorial", url: "https://www.youtube.com/watch?v=bMknfKXIFA8", channelName: "Dave Gray", description: "Complete React.js 2025 course from basics to advanced hooks and patterns" },
    { careerId: reactDev.id, title: "React + TypeScript Full Course", url: "https://www.youtube.com/watch?v=FJDVKeh7RJI", channelName: "freeCodeCamp", description: "Complete React with TypeScript course — modern React development standards" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: reactDev.id, question: "Do I need to know backend to get a React job?", answer: "Not mandatory for a Frontend/React-focused role. But knowing basics of REST APIs, HTTP, and how to consume APIs makes you far more effective. Understanding Next.js (React with SSR) also bridges frontend/backend. Pure frontend React developers are hired at all levels." },
    { careerId: reactDev.id, question: "What is the salary of a React developer in India?", answer: "Fresher (portfolio + 6 months practice): ₹4–7 LPA. 1 year experience: ₹7–14 LPA. 3 years React + TypeScript: ₹14–25 LPA. Senior React developer at product company: ₹20–40 LPA. Freelance React projects: ₹30,000–2 lakh per project." },
  ]);

  // ── DEVOPS/KUBERNETES ENGINEER ────────────────────────────────────────────
  const devops = find("DevOps / Kubernetes Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: devops.id, title: "Linux + Networking Foundation", description: "Linux is the OS of the internet. Master: file system, shell scripting (bash), process management, networking (TCP/IP, DNS, HTTP/S, SSH, firewalls). Run Ubuntu locally or on free cloud tier. This foundation is non-negotiable.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["Linux", "Bash Scripting", "TCP/IP", "SSH", "DNS", "HTTP/S"] },
    { careerId: devops.id, title: "Docker — Containerisation", description: "Learn Docker: Dockerfile, images, containers, docker-compose, volumes, networking. Containerise a Python/Node app. Publish to Docker Hub. Understand the difference between VMs and containers. Docker is the entry point to modern DevOps.", duration: "1–2 months", phase: "Docker", order: 2, skills: ["Docker", "Dockerfile", "docker-compose", "Container Networking", "Docker Hub"] },
    { careerId: devops.id, title: "Kubernetes — Container Orchestration", description: "Kubernetes (K8s): Pods, Deployments, Services, ConfigMaps, Secrets, Ingress, HPA, StatefulSets. Practice on Minikube locally and free GKE/EKS tiers. CKA (Certified Kubernetes Administrator) exam is highly valued.", duration: "2–3 months", phase: "Kubernetes", order: 3, skills: ["Kubernetes", "kubectl", "Helm Charts", "YAML", "CKA Prep"] },
    { careerId: devops.id, title: "CI/CD + Infrastructure as Code", description: "GitHub Actions, Jenkins, GitLab CI for pipelines. Terraform for infrastructure provisioning. Ansible for configuration management. AWS/Azure/GCP cloud services (compute, storage, networking, IAM). Automate everything.", duration: "2–3 months", phase: "CI/CD & IaC", order: 4, skills: ["GitHub Actions", "Terraform", "Ansible", "AWS/Azure", "Prometheus/Grafana"] },
    { careerId: devops.id, title: "Certifications + Career", description: "Get CKA + AWS SAA certifications. Apply as DevOps/Cloud engineer. Salary: ₹7–15 LPA fresher, ₹15–35 LPA with 3 years, ₹30–60 LPA senior/architect. Every tech company needs DevOps — excellent job security.", duration: "Career", phase: "Career", order: 5, skills: ["Cost Optimisation", "Security", "SRE Practices", "On-call Management"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: devops.id, title: "Kubernetes Full Course 2025 — Complete Beginner to Advanced", url: "https://www.youtube.com/watch?v=X48VuDVv0do", channelName: "TechWorld with Nana", description: "Complete Kubernetes course from zero to production deployment" },
    { careerId: devops.id, title: "DevOps Roadmap 2025 — What to Learn Step by Step", url: "https://www.youtube.com/watch?v=9pZ2xmsSDdo", channelName: "TechWorld with Nana", description: "Complete DevOps engineer learning roadmap for 2025" },
    { careerId: devops.id, title: "AWS for Beginners 2025 — Full Course", url: "https://www.youtube.com/watch?v=a9__D53WsMs", channelName: "freeCodeCamp", description: "Complete AWS beginners course — all core services explained" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: devops.id, question: "What is the difference between DevOps Engineer and SRE?", answer: "DevOps Engineer: builds and maintains CI/CD pipelines, automates deployments, manages infrastructure. SRE (Site Reliability Engineer): focuses on system reliability, uptime, incident response, and scalability. SRE is the Google-invented version of ops with a software engineering mindset. Both roles overlap significantly and pay similarly well." },
    { careerId: devops.id, question: "Which cloud should I learn first — AWS, Azure, or GCP?", answer: "AWS: #1 globally (32% market share), most jobs, best learning resources, recommended for most students. Azure: preferred by enterprises and Microsoft-heavy companies, important in India for large corporates. GCP: preferred if targeting data science/ML cloud roles. Start with AWS as it has the broadest job market." },
  ]);

  // ── BLOCKCHAIN / WEB3 ─────────────────────────────────────────────────────
  const blockchain = find("Blockchain / Web3 Developer");
  await db.insert(roadmapStepsTable).values([
    { careerId: blockchain.id, title: "Fundamentals: Blockchain Concepts", description: "Learn: how blockchain works (distributed ledger, consensus mechanisms), Bitcoin vs Ethereum, wallets, keys, hashing, Merkle trees. Read the Bitcoin whitepaper and Ethereum foundation docs. Take free MIT Blockchain course (OCW).", duration: "1–2 months", phase: "Foundation", order: 1, skills: ["Blockchain Theory", "Cryptography", "Consensus Mechanisms", "Bitcoin/Ethereum"] },
    { careerId: blockchain.id, title: "Solidity — Smart Contract Development", description: "Solidity is the primary language for Ethereum smart contracts. Learn: data types, functions, modifiers, events, mappings, inheritance, interfaces. Build: ERC-20 token, NFT contract (ERC-721), simple DeFi protocol. Practice on Remix IDE.", duration: "2–3 months", phase: "Solidity", order: 2, skills: ["Solidity", "Smart Contracts", "ERC-20", "ERC-721", "Remix IDE", "OpenZeppelin"] },
    { careerId: blockchain.id, title: "Web3 Development Stack", description: "Frontend Web3: React + ethers.js/wagmi for wallet connection. Hardhat/Truffle for local development and testing. IPFS for decentralised storage. The Graph for indexing blockchain data. Build a complete dApp (decentralised application).", duration: "2–3 months", phase: "dApp Development", order: 3, skills: ["ethers.js", "wagmi", "Hardhat", "IPFS", "The Graph", "MetaMask"] },
    { careerId: blockchain.id, title: "DeFi, NFTs, and Web3 Protocols", description: "Study: Uniswap, Aave, Compound, OpenSea. Build: DEX (decentralised exchange), NFT marketplace, DAO (decentralised autonomous organisation). Audit smart contracts for security vulnerabilities (reentrancy, overflow).", duration: "2–3 months", phase: "Specialisation", order: 4, skills: ["DeFi Protocols", "NFT Standards", "Smart Contract Auditing", "DAO Governance"] },
    { careerId: blockchain.id, title: "Career: Protocol Engineer / DApp Developer / Auditor", description: "Web3 companies: Polygon, Alchemy, Moralis, WazirX, CoinDCX. Global companies pay $100K–500K for experienced blockchain devs. Smart contract auditor (highly paid): $150K+ globally. India-based Web3 roles: ₹15–60 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Audit Reports", "Protocol Design", "Layer 2 Solutions", "Cross-chain Bridges"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: blockchain.id, title: "Blockchain Development Full Course 2025", url: "https://www.youtube.com/watch?v=gyMwXuJrbJQ", channelName: "freeCodeCamp", description: "Complete blockchain development course — Solidity, Web3.js, DApps" },
    { careerId: blockchain.id, title: "Solidity Full Course — Smart Contract Development 2025", url: "https://www.youtube.com/watch?v=EhPeHeoKF88", channelName: "freeCodeCamp", description: "Complete Solidity course for building Ethereum smart contracts" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: blockchain.id, question: "Is blockchain development a good career in India?", answer: "Early-mover advantage is huge. India has WazirX, CoinDCX, Polygon (founded by Indians), and hundreds of Web3 startups. Globally, Web3 developer salaries are $100K–500K. In India: ₹15–60 LPA. The field is volatile (follows crypto markets) but highly rewarding for skilled developers." },
    { careerId: blockchain.id, question: "Do I need to invest in crypto to become a blockchain developer?", answer: "No! Blockchain development is a technical career, not an investment activity. Use test networks (Sepolia testnet) for free development. Never invest personal money for learning purposes. The career is about building technology, not speculating on prices." },
  ]);

  // ── GAME DEVELOPER ────────────────────────────────────────────────────────
  const game = find("Game Developer");
  await db.insert(roadmapStepsTable).values([
    { careerId: game.id, title: "Programming Foundation: C# or C++", description: "Unity uses C#, Unreal uses C++. C# is far easier — recommended for beginners. Learn OOP concepts, event systems, data structures. Download Unity (free) immediately and start a basic game tutorial.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["C# Programming", "OOP", "Visual Studio", "Basic Maths/Physics"] },
    { careerId: game.id, title: "Unity Engine — 2D and 3D Game Dev", description: "Unity is free and beginner-friendly. Learn: GameObject/Component system, physics engine, collision detection, UI (Canvas), animation (Animator), audio, scene management, prefabs. Follow Unity's official Learn platform (free courses).", duration: "3–4 months", phase: "Unity", order: 2, skills: ["Unity", "C# Scripting", "Physics", "Animator", "Unity UI", "Prefabs"] },
    { careerId: game.id, title: "Build and Publish 3 Games", description: "Start simple: 2D Flappy Bird clone, 2D platformer, 3D endless runner. Each game teaches different mechanics. Export to Android (Google Play) and web (WebGL). Publishing real games beats any certificate. Even free games with downloads look great on portfolio.", duration: "4–6 months", phase: "Portfolio", order: 3, skills: ["Game Design", "Mobile Export", "WebGL", "Play Store Publishing", "Game Balance"] },
    { careerId: game.id, title: "Specialise: Mobile / PC / Console / VR", description: "Mobile (Unity for Android/iOS): biggest market, easiest to monetise. PC (Steam): larger projects, higher quality expected. Console (PlayStation/Xbox): requires dev kit, advanced skills. VR (Quest/PSVR): emerging in India. Mobile game dev recommended for beginners in India.", duration: "Specialisation", phase: "Specialisation", order: 4, skills: ["Game Monetisation", "Ads Integration", "IAP", "Shader Programming", "Optimisation"] },
    { careerId: game.id, title: "Career: Game Studio / Freelance / Own Indie Studio", description: "Game studios in India: Ubisoft (Mumbai), nCore Games, SuperGaming, Nazara Technologies. Mobile indie: build a hyper-casual game with 1M+ downloads = passive income. Freelance Unity developer: ₹30,000–1.5 lakh/project. Full-time game dev: ₹3–20 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Multiplayer Networking", "Analytics", "Player Acquisition", "Live Ops"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: game.id, title: "Unity Game Development Full Course 2025 — Beginner to Pro", url: "https://www.youtube.com/watch?v=IlKaB1etrik", channelName: "Brackeys", description: "Complete Unity game development course — 2D and 3D games" },
    { careerId: game.id, title: "How to Become a Game Developer in India 2025", url: "https://www.youtube.com/watch?v=O4PfpEwlxr0", channelName: "Indian Game Dev", description: "Game development career guide for Indian students — studios, salary, scope" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: game.id, question: "Can I make money making mobile games in India?", answer: "Yes! Hyper-casual games (simple, addictive) with 1 million downloads earn ₹50,000–2 lakh/month from ads. Mid-core games with IAP (in-app purchases) earn much more. Nazara Technologies, nCore, and SuperGaming are Indian success stories. The mobile gaming market in India is ₹30,000+ crore annually." },
    { careerId: game.id, question: "Unity or Unreal — which is better for a beginner?", answer: "Unity for beginners, Unreal for advanced graphics. Unity: free, C#, 2D+3D, massive Indian community, best for mobile. Unreal: C++, photorealistic graphics, best for PC/console AAA games. 90% of Indian game developers use Unity. Start with Unity, learn Unreal when you need AAA-quality visuals." },
  ]);

  // ── AWS CLOUD ARCHITECT ───────────────────────────────────────────────────
  const aws = find("AWS Cloud Architect");
  await db.insert(roadmapStepsTable).values([
    { careerId: aws.id, title: "IT Fundamentals + Linux + Networking", description: "AWS requires understanding of servers, networking, and Linux. Learn: OSI model, TCP/IP, DNS, HTTP, SSH, firewall basics. Linux command line. Virtual machines and virtualisation concepts. This foundation makes everything in AWS click.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["Linux", "TCP/IP", "DNS", "HTTP/S", "Virtualisation", "Networking"] },
    { careerId: aws.id, title: "AWS Core Services (SAA-C03)", description: "Study for AWS Solutions Architect Associate: EC2, S3, RDS, VPC, IAM, Lambda, CloudFront, Route 53, ELB, Auto Scaling, CloudWatch. Use AWS Free Tier extensively — hands-on practice is crucial. Sign up for free at aws.amazon.com.", duration: "2–3 months", phase: "Core AWS", order: 2, skills: ["EC2", "S3", "VPC", "IAM", "RDS", "Lambda", "CloudFront"] },
    { careerId: aws.id, title: "AWS Solutions Architect Associate Certification", description: "SAA-C03 is the most sought-after cloud cert globally. 130-minute exam, 65 questions, multiple choice. Pass rate: ~60–70% first attempt. Study: A Cloud Guru / Udemy Stephane Maarek course. Practice exams are critical — do 300+ practice questions.", duration: "2–3 months", phase: "Certification", order: 3, skills: ["SAA-C03", "Architecture Design", "Cost Optimisation", "Security", "High Availability"] },
    { careerId: aws.id, title: "Advanced AWS + Architecture Patterns", description: "Microservices on ECS/EKS, serverless architecture (Lambda + API Gateway + DynamoDB), multi-tier architectures, disaster recovery, data warehousing (Redshift), ML services (SageMaker). AWS SAP (Professional) for architects.", duration: "3–6 months", phase: "Advanced", order: 4, skills: ["ECS/EKS", "Serverless", "Redshift", "CloudFormation", "Well-Architected Framework"] },
    { careerId: aws.id, title: "Career as Cloud/Solutions Architect", description: "AWS Cloud Engineer: ₹8–15 LPA (fresher with cert). Solutions Architect: ₹15–35 LPA. Senior/Principal Architect: ₹35–70 LPA. Cloud Architect at AWS itself: ₹50–90 LPA. Every IT company in India is migrating to cloud — demand will only grow.", duration: "Career", phase: "Career", order: 5, skills: ["Architecture Reviews", "Cost Management", "Migration Projects", "Governance"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: aws.id, title: "AWS Full Course 2025 — 10 Hours Complete Tutorial", url: "https://www.youtube.com/watch?v=a9__D53WsMs", channelName: "freeCodeCamp", description: "Complete AWS beginners course — all core services for certification" },
    { careerId: aws.id, title: "AWS Solutions Architect Associate 2025 — Stephane Maarek Tips", url: "https://www.youtube.com/watch?v=Ia-UEYYR44s", channelName: "Stephane Maarek", description: "SAA-C03 exam preparation tips from the most popular AWS instructor" },
    { careerId: aws.id, title: "How I Got an AWS Job in India — ₹20 LPA", url: "https://www.youtube.com/watch?v=X5UzTajlNSI", channelName: "Cloud Career India", description: "Real story of getting an AWS cloud job in India with salary details" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: aws.id, question: "Which AWS certification should I get first?", answer: "Start with AWS Cloud Practitioner (CLF-C02) if you're a complete beginner — it's an overview. Then do AWS Solutions Architect Associate (SAA-C03) — the gold standard that most jobs require. These two certifications together open doors to ₹8–15 LPA jobs in India immediately." },
    { careerId: aws.id, question: "How much do AWS certified professionals earn in India?", answer: "Entry level (SAA): ₹6–12 LPA. Mid-level (SAP/Developer): ₹12–25 LPA. Senior Cloud Architect: ₹25–50 LPA. AWS roles at top MNCs (Amazon, Infosys, TCS cloud practice, Deloitte): ₹15–40 LPA with bonuses. Cloud skills consistently command 30–50% salary premium over regular IT roles." },
  ]);

  // ── AZURE CLOUD ENGINEER ──────────────────────────────────────────────────
  const azure = find("Azure Cloud Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: azure.id, title: "IT Fundamentals + Microsoft Ecosystem", description: "Azure is Microsoft's cloud — familiarity with Windows Server, Active Directory, and .NET is advantageous. Learn networking, virtualisation, and storage concepts. Microsoft Learn (learn.microsoft.com) is free and excellent.", duration: "1–2 months", phase: "Foundation", order: 1, skills: ["Windows Server", "Active Directory", "Networking", "Virtualisation"] },
    { careerId: azure.id, title: "Azure Fundamentals — AZ-900 Certification", description: "AZ-900 is the entry-level Azure certification covering cloud concepts, Azure services, security, privacy, and pricing. Take this first — it costs ₹1,600 and is widely recognised. Free preparation: Microsoft Learn paths for AZ-900.", duration: "4–6 weeks", phase: "Fundamentals", order: 2, skills: ["Cloud Concepts", "Azure Services Overview", "Security", "SLA", "Pricing"] },
    { careerId: azure.id, title: "Azure Administrator — AZ-104", description: "The core Azure certification for professionals: managing identities (Azure AD), virtual machines, storage, networking (VNets, NSGs, load balancers), Azure Monitor, backup/recovery. This is what most Azure jobs require.", duration: "2–3 months", phase: "Administrator", order: 3, skills: ["Azure AD", "Virtual Machines", "Azure Networking", "Storage Accounts", "Monitor/Alerts"] },
    { careerId: azure.id, title: "Azure Solutions Architect — AZ-305", description: "Advanced certification for designing Azure solutions: hybrid cloud, identity, data storage, business continuity, infrastructure, application architecture. Requires 1+ year Azure experience. Opens ₹20+ LPA roles.", duration: "3–4 months", phase: "Architect", order: 4, skills: ["Architecture Patterns", "Azure Stack", "ARM Templates", "Bicep", "Azure DevOps"] },
    { careerId: azure.id, title: "Career: Azure Administrator → Architect → Consultant", description: "Azure Administrator: ₹6–15 LPA. Azure Architect: ₹15–35 LPA. Azure Consultant at TCS/Infosys/Accenture: ₹12–25 LPA. Microsoft India itself: ₹20–50 LPA. Indian enterprises (banks, insurance, manufacturing) heavily use Azure — growing demand.", duration: "Career", phase: "Career", order: 5, skills: ["Azure Cost Management", "Governance", "DevOps Integration", "Hybrid Cloud"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: azure.id, title: "AZ-900 Azure Fundamentals Full Course 2025 — Free", url: "https://www.youtube.com/watch?v=NKEFWyqJ5XA", channelName: "freeCodeCamp", description: "Complete AZ-900 Azure Fundamentals certification course — free preparation" },
    { careerId: azure.id, title: "Azure AZ-104 Administrator Full Course", url: "https://www.youtube.com/watch?v=10PbGbTUSAg", channelName: "John Savill's Technical Training", description: "Complete AZ-104 Azure Administrator certification preparation" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: azure.id, question: "AWS vs Azure — which should I learn for Indian market?", answer: "AWS: more jobs overall, better for startups and tech companies. Azure: preferred by Indian enterprises (banks, manufacturing, government — many have Microsoft contracts), better for those in non-tech industries. If your target is TCS/Infosys enterprise cloud practice or large corporations — Azure is often preferred. Both are valuable; Azure knowledge commands similar salary to AWS." },
    { careerId: azure.id, question: "Does Microsoft offer free Azure training?", answer: "Yes! Microsoft Learn (learn.microsoft.com) offers completely free structured learning paths for all Azure certifications. Free Azure account gives $200 credit for 30 days + 12 months of free services. The AZ-900 study material is entirely available for free on Microsoft Learn." },
  ]);

  // ── MACHINE LEARNING ENGINEER ─────────────────────────────────────────────
  const mle = find("Machine Learning Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: mle.id, title: "Mathematics for ML — Linear Algebra + Calculus + Stats", description: "3Blue1Brown (YouTube) for visual understanding of Linear Algebra and Calculus. Khan Academy for Statistics and Probability. You need: matrix operations, derivatives, gradients, probability distributions, hypothesis testing. These are the theoretical foundations of every ML algorithm.", duration: "2–3 months (parallel to coding)", phase: "Mathematics", order: 1, skills: ["Linear Algebra", "Calculus/Gradients", "Probability", "Statistics", "Information Theory"] },
    { careerId: mle.id, title: "Python + Scientific Computing Stack", description: "Python programming + NumPy (arrays), Pandas (data manipulation), Matplotlib/Seaborn (visualisation), Scikit-learn (ML algorithms). Complete fast.ai Practical Deep Learning (free, world's best ML course by Jeremy Howard).", duration: "3–4 months", phase: "Core Python ML", order: 2, skills: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Jupyter"] },
    { careerId: mle.id, title: "Deep Learning — TensorFlow / PyTorch", description: "Neural networks, backpropagation, CNNs, RNNs, Transformers, Attention mechanism. PyTorch is the research standard; TensorFlow/Keras for production. Build: image classifier, text sentiment analyser, recommendation system.", duration: "3–4 months", phase: "Deep Learning", order: 3, skills: ["PyTorch", "TensorFlow", "CNNs", "Transformers", "Transfer Learning", "Fine-tuning"] },
    { careerId: mle.id, title: "MLOps — Deploying ML at Scale", description: "This distinguishes an ML Engineer from a Data Scientist. MLflow for experiment tracking, FastAPI for model serving, Docker for packaging, Kubernetes for scaling, cloud ML services (SageMaker, Vertex AI, Azure ML). Build ML pipeline end-to-end.", duration: "2–3 months", phase: "MLOps", order: 4, skills: ["MLflow", "FastAPI", "Docker", "Kubernetes", "SageMaker", "Feature Stores"] },
    { careerId: mle.id, title: "Career: ML Engineer / Applied Scientist / AI Platform", description: "ML Engineer at startup: ₹10–20 LPA. Senior MLE at product company (Flipkart, Swiggy, Zomato): ₹20–40 LPA. ML Engineer at FAANG India (Google, Microsoft, Amazon): ₹35–70 LPA. AI companies (Sarvam, Krutrim): ₹25–60 LPA. AI is the biggest opportunity of this decade.", duration: "Career", phase: "Career", order: 5, skills: ["LLM Fine-tuning", "RAG", "Vector Databases", "AI Safety", "Research"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: mle.id, title: "Machine Learning Engineer vs Data Scientist — Key Differences", url: "https://www.youtube.com/watch?v=QXt0BIMB2yM", channelName: "KenJee", description: "Detailed comparison of ML Engineer and Data Scientist roles, salaries, and skills" },
    { careerId: mle.id, title: "Machine Learning Full Course 2025 — Beginner to Advanced", url: "https://www.youtube.com/watch?v=jGwO_UgTS7I", channelName: "Stanford Online", description: "Andrew Ng's legendary ML course — the foundation of modern ML education" },
    { careerId: mle.id, title: "MLOps Full Course — Deploying ML Models in Production", url: "https://www.youtube.com/watch?v=9L9jKzmF4E0", channelName: "Machine Learning Mastery", description: "Complete MLOps course — from model training to production deployment" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: mle.id, question: "What is the difference between a Data Scientist and ML Engineer?", answer: "Data Scientist: focuses on data analysis, hypothesis testing, statistical modelling, and generating business insights. ML Engineer: focuses on building scalable ML systems, model deployment, MLOps, and infrastructure. In practice, there's overlap — but ML Engineers write more production code and care more about system performance, latency, and reliability." },
    { careerId: mle.id, question: "How much do AI/ML engineers earn in India in 2025?", answer: "Fresher with solid ML skills: ₹8–15 LPA. 2 years experience: ₹15–30 LPA. Senior ML Engineer: ₹30–60 LPA. Principal/Staff MLE at top company: ₹60 LPA–1.5 Crore. AI is the highest-growth career of this decade — demand far exceeds supply globally." },
  ]);

  // ── GRAPHIC DESIGNER ──────────────────────────────────────────────────────
  const graphic = find("Graphic Designer");
  await db.insert(roadmapStepsTable).values([
    { careerId: graphic.id, title: "Design Fundamentals + Tools", description: "Learn design principles: typography, color theory, composition, visual hierarchy, whitespace. Tools: Canva (beginner), Adobe Photoshop (image editing), Adobe Illustrator (vector graphics). All are essential for professional graphic design.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["Color Theory", "Typography", "Adobe Photoshop", "Adobe Illustrator", "Canva"] },
    { careerId: graphic.id, title: "Branding + Logo Design", description: "Logo design is the core of graphic design. Learn: brand identity systems, icon design, logomark vs logotype, colour palettes, brand guidelines. Build 10+ logo designs for practice. Use Behance for inspiration.", duration: "2–3 months", phase: "Branding", order: 2, skills: ["Logo Design", "Brand Identity", "Icon Design", "Adobe Illustrator", "Brand Guidelines"] },
    { careerId: graphic.id, title: "Social Media + Digital Design", description: "Every brand needs social media posts, stories, reels covers, and ads. Learn Instagram post dimensions, Facebook ads, YouTube thumbnails, LinkedIn banners. Adobe Express and Figma for quick social media design.", duration: "2 months", phase: "Digital", order: 3, skills: ["Social Media Templates", "Ad Design", "Figma", "Motion Design Basics", "Canva Pro"] },
    { careerId: graphic.id, title: "Build Portfolio of 20+ Works", description: "Create a Behance and Dribbble portfolio. Include: logos, brand identity, social media design, poster design, packaging design (mock-ups). Quality matters more than quantity. Each project should show your thought process.", duration: "3–4 months", phase: "Portfolio", order: 4, skills: ["Portfolio Curation", "Behance", "Mock-up Presentation", "Client Communication"] },
    { careerId: graphic.id, title: "Freelance / Agency / In-House Designer", description: "Freelance on Fiverr/Upwork: ₹500–50,000 per project. Agency designer: ₹2–8 LPA. In-house brand designer: ₹4–15 LPA. Senior Art Director: ₹12–25 LPA. Instagram-based design studio: ₹1–5 lakh/month with right clients.", duration: "Career", phase: "Career", order: 5, skills: ["Client Briefing", "Revision Management", "Pricing Strategy", "Business Development"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: graphic.id, title: "Graphic Design Full Course 2025 — Beginner to Professional", url: "https://www.youtube.com/watch?v=9QTCvayLhCA", channelName: "Envato Tuts+", description: "Complete graphic design course from principles to professional projects" },
    { careerId: graphic.id, title: "Adobe Illustrator Full Course — Logo Design Mastery", url: "https://www.youtube.com/watch?v=Ib8UBwu3yGA", channelName: "Yes I'm a Designer", description: "Complete Adobe Illustrator course focused on professional logo design" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: graphic.id, question: "Can I become a graphic designer without a degree?", answer: "Absolutely! Graphic design is 100% portfolio-based. The best designers are often self-taught. Free resources: Canva Design School, Adobe tutorials, YouTube (Will Patterson, Chris Do, Flux Academy). Build a strong portfolio of 15–20 works and start freelancing. Degree helps with agency jobs but isn't required." },
    { careerId: graphic.id, question: "How do I get my first graphic design client?", answer: "Start: (1) Design for friends/family businesses for free/cheap testimonials. (2) Post designs daily on Instagram with #LogoDesign #GraphicDesigner. (3) Join freelance platforms: Fiverr (start at ₹500–1,000/logo), Upwork (for international clients). (4) Cold outreach to small businesses via Instagram DMs. First 10 clients are the hardest; after that, referrals come naturally." },
  ]);

  // ── INTERIOR DESIGNER ─────────────────────────────────────────────────────
  const interior = find("Interior Designer");
  await db.insert(roadmapStepsTable).values([
    { careerId: interior.id, title: "Class 10–12: Arts or PCM", description: "Both Arts (with Drawing) and PCM are accepted. Drawing and spatial visualisation skills are key. Study design elements — visit buildings, study architecture, develop aesthetic sensibility. Consider appearing for NATA for Architecture along with interior design entrance.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Drawing", "Spatial Thinking", "Color Theory", "Art", "Mathematics"] },
    { careerId: interior.id, title: "B.Des Interior Design — NIFT / Pearl Academy / Architecture School", description: "4-year B.Des in Interior Design. Top colleges: NIFT Delhi, Pearl Academy, School of Design (MIT), JD Institute. Entrance via entrance exam or merit. Alternatively, BArch with interior specialisation. CEPT University in Ahmedabad is highly regarded.", duration: "4 years", phase: "Degree", order: 2, skills: ["AutoCAD", "SketchUp", "3ds Max", "Space Planning", "Furniture Design", "Material Knowledge"] },
    { careerId: interior.id, title: "Software Mastery + Portfolio", description: "Must-learn tools: AutoCAD (2D drawings), SketchUp (3D modelling), 3ds Max + V-Ray (photorealistic renders), Revit (BIM). Also: Photoshop for presentation boards. Build portfolio with 5 conceptual projects — residential, commercial, retail.", duration: "During degree", phase: "Skills", order: 3, skills: ["3D Rendering", "Material Boards", "Space Planning", "Lighting Design", "Presentation Boards"] },
    { careerId: interior.id, title: "Internship at Interior Design Firm", description: "Intern at established firms in your city. Learn client management, site supervision, contractor coordination, material procurement, project execution. The gap between college projects and real projects is huge — internship bridges it.", duration: "3–6 months", phase: "Internship", order: 4, skills: ["Site Supervision", "Client Meetings", "Contractor Management", "Budgeting"] },
    { careerId: interior.id, title: "Career: Residential / Commercial / Hospitality Design", description: "Junior designer at firm: ₹3–6 LPA. Senior designer: ₹8–15 LPA. Own studio with 5+ residential projects/month: ₹1–5 lakh/month. Hotel/restaurant design (project-based): ₹5–50 lakh per project. High-end residential interior in metros: ₹25–50 lakh per project.", duration: "Career", phase: "Career", order: 5, skills: ["Client Acquisition", "Project Management", "Vendor Relationships", "Instagram Marketing"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: interior.id, title: "Interior Design Career in India 2025 — Scope, Salary, Colleges", url: "https://www.youtube.com/watch?v=8BqFbSPbGSk", channelName: "Design Career India", description: "Complete interior design career guide for Indian students" },
    { careerId: interior.id, title: "SketchUp Complete Beginner Course — Interior Design", url: "https://www.youtube.com/watch?v=Hs_tq7gHiTs", channelName: "SketchUp", description: "Complete SketchUp tutorial for interior design beginners" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: interior.id, question: "Is Interior Design a profitable career in India?", answer: "Very profitable with experience! India's residential market: 4 crore homes built per year. Every homeowner eventually wants interior design. Typical project (2BHK): ₹5–25 lakh. Design fee: 10–15% = ₹50,000–3 lakh per project. Do 3–4 projects/month = ₹1.5–10 lakh/month. Top designers in Mumbai/Delhi charge ₹5–50 lakh per apartment project." },
    { careerId: interior.id, question: "Do I need a degree to become an interior designer in India?", answer: "Technically no — but clients trust qualified designers more. The degree teaches technical skills (AutoCAD, structural knowledge, building codes) that are hard to self-learn. NIFT/Pearl Academy degree opens corporate interior design roles. For own studio, portfolio and experience matter more than degree. Many successful interior designers are self-taught but built strong portfolios through hands-on work." },
  ]);

  // ── EVENT MANAGER ─────────────────────────────────────────────────────────
  const event = find("Event Manager");
  await db.insert(roadmapStepsTable).values([
    { careerId: event.id, title: "Class 10–12: Any Stream", description: "Event management is open to all streams. Develop: communication skills, organisational ability, creativity, and networking. Volunteer at college events, cultural fests, and competitions — this is invaluable hands-on experience.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Communication", "Organisation", "Teamwork", "Networking", "Creativity"] },
    { careerId: event.id, title: "BBA Event Management / BHM / BMS", description: "Specialised: BBA in Event Management (Whistling Woods, Pearl Academy, EMDI). General: BBA or BHM covers event fundamentals. Mass Communication graduates also enter events. Delhi, Mumbai, Bangalore have the best event management institutes.", duration: "3 years", phase: "Degree", order: 2, skills: ["Event Planning", "Vendor Management", "Budgeting", "Marketing", "Logistics"] },
    { careerId: event.id, title: "Volunteer/Intern at Event Companies", description: "Intern at: Wizcraft, Showtime Events, Cineyug, DNA Networks (major corporate event companies). Even unpaid internships here lead to jobs — Indian events industry is 90% network-driven. Help organise 10+ events before your first paid job.", duration: "6–12 months", phase: "Experience", order: 3, skills: ["On-ground Logistics", "Client Management", "Crew Coordination", "Crisis Management"] },
    { careerId: event.id, title: "Specialise: Wedding / Corporate / Entertainment", description: "Wedding Planning: highest fees, emotional satisfaction. Corporate Events (launches, conferences): stable clients, repeat business. Entertainment (concerts, award shows): glamorous, high-pressure. Choose based on your personality and network.", duration: "1–2 years", phase: "Specialisation", order: 4, skills: ["Décor Coordination", "Entertainment Booking", "Venue Sourcing", "AV Production", "Catering"] },
    { careerId: event.id, title: "Own Agency / Senior Event Manager", description: "Event coordinator at agency: ₹3–6 LPA. Senior event manager: ₹6–15 LPA. Own wedding planning studio: ₹5–50 lakh/month revenue. Corporate event agency: ₹25–50 lakh/event for large corporate clients. Mumbai/Delhi event agencies earn crores annually.", duration: "Career", phase: "Career", order: 5, skills: ["Business Development", "Pricing Strategy", "Social Media Marketing", "Repeat Client Management"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: event.id, title: "Event Management Career in India 2025 — Salary, Scope", url: "https://www.youtube.com/watch?v=HNr12EHVBqg", channelName: "Event Career India", description: "Complete event management career guide — jobs, salary, best institutes" },
    { careerId: event.id, title: "Wedding Planning Career — How to Start in India", url: "https://www.youtube.com/watch?v=gHnD_DmBu6Q", channelName: "Wedding Business India", description: "How to become a wedding planner and start your own business in India" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: event.id, question: "How profitable is event management in India?", answer: "Very! India spends ₹10 lakh crore on weddings annually — the biggest events market. An average Indian wedding: ₹10–50 lakh spend. Planner's fee: 5–15% = ₹50,000–7.5 lakh per wedding. Doing 4 weddings/month = ₹2–30 lakh/month. Top wedding planners charge ₹5–50 lakh per event. Corporate events: ₹5 lakh–5 crore per event for large companies." },
    { careerId: event.id, question: "Can I start an event management business fresh out of college?", answer: "Yes, but build experience first. Work at an event agency for 1–2 years, build vendor contacts (venue, catering, decoration, photography), then start independently. First 5 events: do for friends/family at cost price for referrals. Social media (Instagram reels showing your events) is the best marketing tool for new planners." },
  ]);

  // ── SOCIAL MEDIA MANAGER ──────────────────────────────────────────────────
  const smm = find("Social Media Manager");
  await db.insert(roadmapStepsTable).values([
    { careerId: smm.id, title: "Learn Each Platform Deeply", description: "Instagram, LinkedIn, Twitter/X, YouTube, Facebook — each has unique algorithms, content formats, and audiences. Start by creating personal accounts, posting consistently, and studying what content performs. Following marketing accounts and creating content about your interests builds organic expertise.", duration: "2–3 months", phase: "Platform Mastery", order: 1, skills: ["Instagram Algorithm", "LinkedIn Marketing", "YouTube Basics", "Content Creation", "Analytics"] },
    { careerId: smm.id, title: "Content Creation Tools", description: "Canva (graphics), CapCut/Premiere (video editing), Adobe Photoshop (advanced graphics), Buffer/Hootsuite (scheduling). Learn Reels creation, carousel design, story design. Build content calendar systems. Create 30+ sample posts to demonstrate skill.", duration: "2–3 months", phase: "Creation Tools", order: 2, skills: ["Canva", "Video Editing", "Copywriting", "Caption Writing", "Hashtag Strategy"] },
    { careerId: smm.id, title: "Social Media Marketing Strategy", description: "Learn: content strategy, audience research, competitor analysis, growth hacking, social media advertising (Meta Ads, LinkedIn Ads), influencer marketing, community management, social listening. Take Meta Blueprint (free) and HubSpot Social Media Certification (free).", duration: "2 months", phase: "Strategy", order: 3, skills: ["Meta Ads", "Content Strategy", "Community Management", "Influencer Marketing", "A/B Testing"] },
    { careerId: smm.id, title: "Analytics + Reporting", description: "Master social media analytics: engagement rate, reach, impressions, follower growth, conversion tracking. Google Analytics for website traffic from social. Meta Business Suite, LinkedIn Analytics, YouTube Studio. Build monthly reports for clients.", duration: "1–2 months", phase: "Analytics", order: 4, skills: ["Meta Analytics", "LinkedIn Insights", "Google Analytics", "UTM Parameters", "Reporting"] },
    { careerId: smm.id, title: "Freelance / Agency / In-House SMM", description: "Manage 3–5 clients at ₹10,000–50,000/month each = ₹30,000–2.5 lakh/month freelance. Social media manager at startup: ₹4–10 LPA. Agency: ₹3–8 LPA. Senior social media strategist at brand: ₹8–18 LPA. Head of Social: ₹15–25 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Client Retention", "ROI Reporting", "Campaign Planning", "Paid + Organic Balance"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: smm.id, title: "Social Media Manager Career 2025 — How to Start", url: "https://www.youtube.com/watch?v=SXFmTsMSnvQ", channelName: "Social Media Examiner", description: "Complete guide to becoming a social media manager in 2025" },
    { careerId: smm.id, title: "Instagram Growth Strategy 2025 — Algorithm Secrets", url: "https://www.youtube.com/watch?v=GCm7Q1IA3W8", channelName: "Later", description: "Instagram algorithm explained with actionable growth strategies" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: smm.id, question: "How do I get my first social media management client?", answer: "Build your own social media presence first — a manager with 5K Instagram followers is more credible than one with 100. Then: (1) Offer free management for 1 month to a local business. (2) Create a portfolio showing growth metrics (% increase in followers, engagement rate). (3) Pitch on LinkedIn or Instagram DMs. Price: start at ₹5,000–10,000/month per client." },
    { careerId: smm.id, question: "Do I need a marketing degree to become a social media manager?", answer: "Not at all! Social media management is entirely skills-based. Free certifications: Meta Blueprint (Facebook/Instagram), HubSpot Social Media Certification, Google Digital Marketing. What clients care about: your portfolio (accounts you've grown), engagement rates you've achieved, and content quality. Build results, not just certificates." },
  ]);

  // ── PHOTOGRAPHER / VIDEOGRAPHER ───────────────────────────────────────────
  const photo = find("Photographer / Videographer");
  await db.insert(roadmapStepsTable).values([
    { careerId: photo.id, title: "Start with Smartphone Photography", description: "You don't need expensive equipment to start. Master: composition rules (rule of thirds, leading lines), lighting (golden hour, natural light), storytelling through images. Instagram, Unsplash, and 500px are free learning + portfolio platforms. Practice daily — photography is 80% seeing and 20% equipment.", duration: "1–3 months", phase: "Foundation", order: 1, skills: ["Composition", "Natural Lighting", "Storytelling", "Mobile Photography", "Editing (Lightroom Mobile)"] },
    { careerId: photo.id, title: "Learn DSLR / Mirrorless Camera Fundamentals", description: "Understand: Exposure triangle (ISO, Aperture, Shutter Speed), White Balance, RAW vs JPEG, different lenses (50mm prime, 85mm portrait, 24-70mm zoom). Entry-level: Sony A7C II, Canon R50, Nikon Z50. Second-hand camera (₹20,000–40,000) is fine to start.", duration: "2–3 months", phase: "Technical", order: 2, skills: ["Exposure Triangle", "RAW Shooting", "Lens Selection", "Lighting Equipment", "Flash Photography"] },
    { careerId: photo.id, title: "Post-Processing: Lightroom + Photoshop / Premiere", description: "Photo editing: Adobe Lightroom (for consistent colour grading + batch editing), Photoshop (for compositing and advanced retouching). Video editing: Premiere Pro or DaVinci Resolve (free). Develop a signature editing style that differentiates your work.", duration: "2–3 months", phase: "Editing", order: 3, skills: ["Adobe Lightroom", "Adobe Photoshop", "DaVinci Resolve", "Color Grading", "Video Editing"] },
    { careerId: photo.id, title: "Specialise: Wedding / Fashion / Product / Corporate", description: "Wedding photography: highest income in India (₹50,000–5 lakh per wedding). Fashion/editorial: requires strong creative network. Product photography: e-commerce boom creates massive demand (Amazon, Flipkart sellers). Corporate videos: stable repeat clients.", duration: "Specialisation", phase: "Specialisation", order: 4, skills: ["Lighting Setups", "Direction Skills", "Studio Photography", "Drone (DJI)", "Client Management"] },
    { careerId: photo.id, title: "Build Portfolio + Freelance / Own Studio", description: "Portfolio website (Squarespace/Pixieset). Instagram is the primary marketing tool for photographers. Wedding photographers: ₹50,000–5 lakh per event. Product photographer: ₹5,000–50,000 per shoot. YouTube channel + Instagram: passive income through brand deals.", duration: "Career", phase: "Career", order: 5, skills: ["Portfolio Building", "Pricing Strategy", "Instagram Marketing", "Client Contracts", "Business Management"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: photo.id, title: "Photography Career in India 2025 — How to Earn Money", url: "https://www.youtube.com/watch?v=HF3tBsX0NlY", channelName: "Photography Career India", description: "How to make money from photography in India — wedding, product, YouTube" },
    { careerId: photo.id, title: "Adobe Lightroom Full Tutorial for Beginners 2025", url: "https://www.youtube.com/watch?v=iLGCq2Q_OY8", channelName: "Adobe", description: "Complete Lightroom tutorial for editing and organising photos" },
    { careerId: photo.id, title: "How I Became a Wedding Photographer in India — ₹3 Lakh Per Wedding", url: "https://www.youtube.com/watch?v=dAH9q9lLj5s", channelName: "Wedding Photography India", description: "Real journey of becoming a wedding photographer with income details" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: photo.id, question: "How much do wedding photographers earn in India?", answer: "Entry level (1–2 years): ₹20,000–50,000 per wedding. Experienced (3–5 years with good portfolio): ₹50,000–2 lakh per wedding. Premium photographers in metros: ₹2–10 lakh per wedding. Top wedding photographers (Photographick, Joseph Radhik, etc.): ₹10–50 lakh per wedding. Doing 4 weddings/month = ₹80,000–8 lakh/month gross." },
    { careerId: photo.id, question: "What camera should I buy to start photography?", answer: "Smartphone first: Practice with your phone — it forces you to master composition and light rather than hiding behind equipment. First camera: Sony ZV-E10 (₹50,000), Canon M50 Mark II (₹55,000), or Nikon Z30 (₹65,000) — all excellent for beginners. Buy used to save money. Never buy top-end gear before mastering the basics." },
  ]);

  // ── FINANCIAL PLANNER ─────────────────────────────────────────────────────
  const fp = find("Financial Planner / Wealth Manager");
  await db.insert(roadmapStepsTable).values([
    { careerId: fp.id, title: "Class 10–12: Commerce (Recommended)", description: "Commerce stream gives foundation in Accounts, Economics, and Business Studies. Maths is essential for financial calculations. Start reading personal finance content — Zerodha Varsity (free), Investopedia, Ankur Warikoo's YouTube.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Economics", "Accounts", "Financial Literacy"] },
    { careerId: fp.id, title: "BBA Finance / BCom / BMS Graduation", description: "BCom, BBA Finance, or BMS with Finance gives academic foundation. During graduation: study basic investing, open a Zerodha account, understand mutual funds, stocks, insurance, and tax concepts. Become financially literate before advising others.", duration: "3 years", phase: "Degree", order: 2, skills: ["Financial Markets", "Accounting", "Taxation Basics", "Insurance Fundamentals"] },
    { careerId: fp.id, title: "NISM Certifications + SEBI Registration", description: "NISM (National Institute of Securities Markets) certifications are mandatory to give investment advice. Key: NISM Series VA (Mutual Fund Distributor), NISM Series X-A (Investment Adviser Level 1). SEBI RIA registration for fee-only advisory. Cost: ₹2,000–5,000 per certification.", duration: "3–6 months", phase: "Certification", order: 3, skills: ["Mutual Funds", "Equity", "Debt Instruments", "Insurance", "Tax Planning"] },
    { careerId: fp.id, title: "CFP Certification — Gold Standard", description: "Certified Financial Planner (CFP) — globally recognised. 6 modules: Financial Planning Fundamentals, Tax Planning, Investment Planning, Retirement Planning, Insurance, and Estate Planning. CFP holders command 30–50% premium over non-certified advisors.", duration: "1–2 years", phase: "CFP", order: 4, skills: ["Retirement Planning", "Estate Planning", "Risk Assessment", "Portfolio Construction", "Goal Planning"] },
    { careerId: fp.id, title: "Build Client Base + Career Growth", description: "Wealth Manager at bank (HDFC, ICICI, Kotak Wealth): ₹6–20 LPA. Independent SEBI RIA: ₹5–50 LPA depending on AUM. HNI wealth manager: ₹20–60 LPA. Top fee-only advisors manage ₹500 crore AUM and earn 0.5–1% = ₹2.5–5 crore/year.", duration: "Career", phase: "Career", order: 5, skills: ["AUM Management", "HNI Client Service", "Portfolio Review", "Estate Planning"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: fp.id, title: "Financial Planner Career in India 2025 — How to Start", url: "https://www.youtube.com/watch?v=n5W0Y2XCFPQ", channelName: "SEBI RIA India", description: "Complete guide to becoming a SEBI Registered Investment Adviser" },
    { careerId: fp.id, title: "CFP Certification in India — Is It Worth It?", url: "https://www.youtube.com/watch?v=pM2UpsDDLRM", channelName: "Financial Planning Academy", description: "CFP certification guide — cost, exam, career opportunities in India" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: fp.id, question: "Do I need a finance degree to become a financial planner?", answer: "No! Any graduation qualifies for NISM certifications and CFP. Many successful financial planners have engineering or arts degrees. What matters: financial knowledge, client communication skills, and relevant certifications (NISM + CFP). SEBI registration requires NISM certification + a clean background check." },
    { careerId: fp.id, question: "How do financial planners earn money in India?", answer: "Two models: (1) Commission-based — earn commission from insurance and mutual fund companies (trail commission: 0.5–1.25% per year on invested amount). (2) Fee-only — charge clients directly (₹5,000–50,000 per financial plan, or ₹10,000–1 lakh annual retainer). Fee-only is more ethical and growing in India. Top advisors manage ₹100–1,000 crore AUM." },
  ]);

  // ── VETERINARY DOCTOR ─────────────────────────────────────────────────────
  const vet = find("Veterinary Doctor (BVSc)");
  await db.insert(roadmapStepsTable).values([
    { careerId: vet.id, title: "Class 10–12: PCB Stream", description: "Biology and Chemistry are core subjects. Physics also required. PCB stream is the same as required for MBBS. NEET is the entrance exam for both MBBS and BVSc. Develop love for animals — this career requires genuine empathy for all species.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics", "Animal Care"] },
    { careerId: vet.id, title: "Crack NEET for BVSc & AH", description: "NEET is mandatory for BVSc admission. Cutoff for government vet colleges: ~350–450 marks. 47 government vet colleges across India. 25,000+ seats annually. Less competitive than MBBS — same NEET preparation strategy applies.", duration: "2 years", phase: "NEET", order: 2, skills: ["NEET Biology", "NEET Chemistry", "NEET Physics"] },
    { careerId: vet.id, title: "5.5-Year BVSc & AH Program", description: "Study: Anatomy (animal), Physiology, Pharmacology, Microbiology, Parasitology, Pathology, Surgery, Obstetrics, Public Health. Final year: rotation through all departments. 1 year internship covers small animals (pets), large animals (cattle, horses), poultry, and wildlife.", duration: "5.5 years", phase: "Degree", order: 3, skills: ["Clinical Diagnosis", "Surgical Skills", "Drug Prescription", "Reproductive Science", "Laboratory Skills"] },
    { careerId: vet.id, title: "MVSc Specialisation (Optional)", description: "Masters in Veterinary Science — specialise in Small Animal Surgery, Medicine, Reproduction, Pathology, Microbiology, or Public Health. Government research (ICAR): requires MVSc. Corporate (pet food, pharma): BVSc is sufficient.", duration: "2 years", phase: "Specialisation", order: 4, skills: ["Advanced Surgery", "Speciality Medicine", "Research", "Diagnostic Imaging"] },
    { careerId: vet.id, title: "Career: Pet Clinic / Government / Livestock / Research", description: "Pet clinic (urban): ₹8–30 LPA profit. Government vet officer (UP, MH, etc.): ₹6–12 LPA. ICAR scientist: ₹8–18 LPA. Pharma companies (Zoetis, Himalaya Vet): ₹8–20 LPA. Pet industry (Apollo Vet Clinics): ₹5–15 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Clinic Management", "Ultrasonography", "Endoscopy", "Business Management"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: vet.id, title: "Veterinary Career in India 2025 — BVSc Scope, Salary", url: "https://www.youtube.com/watch?v=mXQpOxWBvBE", channelName: "Vet Career India", description: "Complete veterinary career guide — NEET cutoff, colleges, income" },
    { careerId: vet.id, title: "Day in the Life of a Vet in India — Clinic Income", url: "https://www.youtube.com/watch?v=JXUKueFcCos", channelName: "Dr. Vivek Vet", description: "Real day in the life of an Indian veterinary doctor with income details" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: vet.id, question: "Is veterinary a good career as India's pet industry grows?", answer: "Excellent! India's pet industry is growing 20% annually — 30+ million pet owners spending ₹15,000+ crore annually on pet care. Urban pet hospitals (Apollo Vet, Cessna Lifeline, Supertails) are expanding rapidly. Specialist vets (cardiologists, oncologists for animals) are extremely rare and command premium fees of ₹3,000–10,000 per consultation." },
    { careerId: vet.id, question: "What is the NEET cutoff for government veterinary colleges?", answer: "Government vet colleges: ~350–450 marks in NEET (much lower than MBBS). State-specific cutoffs vary. Top colleges: IVRI Bareilly, MAFSU Nagpur, GADVASU Ludhiana, KVASU Kerala, TANUVAS Chennai. Government BVSc fee: ₹30,000–1 lakh/year. Private vet colleges: ₹3–8 lakh/year." },
  ]);

  // ── AERONAUTICAL / AEROSPACE ENGINEER ────────────────────────────────────
  const aero = find("Aeronautical / Aerospace Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: aero.id, title: "Class 10–12: PCM with Strong Physics + Maths", description: "Physics and Mathematics are critical — fluid dynamics, mechanics, and calculus underpin aerospace engineering. Take Maths + Physics seriously. Space science competitions (ISRO, DRDO projects) in school are valuable experience.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "Chemistry", "Technical Drawing"] },
    { careerId: aero.id, title: "B.Tech Aeronautical/Aerospace Engineering", description: "Crack JEE for IIT (IIT Bombay, IIT Madras, IIT KGP). Alternatively: MIT Manipal, SRM, Amrita, Chandigarh University. Study: Aerodynamics, Propulsion, Structures, Flight Mechanics, Control Systems, Avionics.", duration: "4 years", phase: "Degree", order: 2, skills: ["Aerodynamics", "Propulsion", "Structural Analysis", "CFD/ANSYS", "MATLAB", "CATIA"] },
    { careerId: aero.id, title: "GATE / ISRO / DRDO Preparation", description: "GATE Aerospace opens PSU jobs: ISRO, DRDO, HAL (Hindustan Aeronautics Limited), NALP. ISRO Centralized Recruitment Board releases vacancies. DRDO SET exam for scientist posts. These are among India's most prestigious engineering roles.", duration: "6–12 months", phase: "Competitive Exams", order: 3, skills: ["GATE AE", "Structural Dynamics", "Propulsion Theory", "Flight Mechanics"] },
    { careerId: aero.id, title: "MTech / Research / Industry Internship", description: "MTech from IISc or IIT for research career. Internship at HAL, NAL (National Aerospace Laboratories), DRDO. Global: internship at Boeing, Airbus India (Bangalore is aerospace hub). Boeing India employs 7,000+ engineers — apply for internship via LinkedIn.", duration: "2 years MTech or ongoing", phase: "Advanced", order: 4, skills: ["CFD Simulation", "FEM Analysis", "UAV/Drone Technology", "Satellite Systems"] },
    { careerId: aero.id, title: "Career: ISRO / HAL / DRDO / Global Aerospace", description: "ISRO Scientist/Engineer: ₹8–18 LPA + excellent job stability and pride of working on national missions. HAL engineer: ₹6–14 LPA. DRDO Scientist B: ₹8–16 LPA. Private: L&T Aerospace, Safran India, Boeing India: ₹6–20 LPA. Drone companies (ideaForge, Garuda Aerospace): ₹8–25 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Space Technology", "Defence Systems", "Drone Design", "Satellite Communication"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: aero.id, title: "ISRO Scientist Career — How to Join ISRO After B.Tech", url: "https://www.youtube.com/watch?v=aUvv4Y9gJjU", channelName: "ISRO Career Guide", description: "Complete guide to joining ISRO as a scientist or engineer" },
    { careerId: aero.id, title: "Aerospace Engineering Career in India 2025 — HAL, DRDO, Salary", url: "https://www.youtube.com/watch?v=Z9DJkCOd6WM", channelName: "Engineering Career India", description: "Aerospace engineering career — HAL, DRDO, ISRO opportunities and salaries" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: aero.id, question: "How do I join ISRO after engineering?", answer: "Path 1: ISRO Centralised Recruitment Board exam — requires B.Tech/BE in Aerospace, Mechanical, Electronics, CS, or related fields with 65%+ marks. Path 2: GATE → ISRO campus visit at IITs. Path 3: MTech at IIST (Indian Institute of Space Science and Technology, Thiruvananthapuram) — direct feeder to ISRO. Apply at isro.gov.in for notifications." },
    { careerId: aero.id, question: "What is the scope of drone technology in India?", answer: "Massive! Government's PLI scheme for drones, defence drones (Garuda Aerospace, ideaForge), agricultural drones (spraying drones for 150M+ farmers), delivery drones (Swiggy, Zomato pilots). DGCA drone rules are being relaxed. The Indian drone market will be ₹30,000 crore by 2030. Aeronautical engineers with drone expertise are in extreme demand." },
  ]);

  // ── MARINE ENGINEER ────────────────────────────────────────────────────────
  const marine = find("Marine Engineer");
  await db.insert(roadmapStepsTable).values([
    { careerId: marine.id, title: "Class 10–12: PCM — Maths + Physics Critical", description: "Physics and Mathematics are core. Chemistry required for COC (Certificate of Competency) exams. IMU (Indian Maritime University) CET requires PCM in Class 12. Physical fitness matters — you'll work on ships in all weather conditions.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "Chemistry", "Physical Fitness", "English"] },
    { careerId: marine.id, title: "IMU CET + B.Tech Marine Engineering", description: "IMU CET (Indian Maritime University Common Entrance Test) for admission to Marine Engineering. Top colleges: Marine Engineering and Research Institute (MERI) Kolkata, IMU Chennai, BITS Pilani Marine. 4-year B.Tech Marine Engineering. Very selective — high physics/maths scores needed.", duration: "4 years", phase: "Degree", order: 2, skills: ["Naval Architecture", "Marine Diesel Engines", "Thermodynamics", "Electrical Systems", "Hydraulics"] },
    { careerId: marine.id, title: "Pre-Sea Training + Cadet Shipping", description: "After degree: 12-month pre-sea training, STCW (Standards of Training, Certification and Watchkeeping) certificates. Join shipping company as Junior Engineer/4th Engineer. Major companies: Great Eastern Shipping, Shipping Corporation of India, Maersk India.", duration: "12–18 months", phase: "Training", order: 3, skills: ["STCW", "Engine Room Operations", "Machinery Maintenance", "Safety Procedures", "Watchkeeping"] },
    { careerId: marine.id, title: "CoC Examinations: Class 4 → Class 2 → Class 1", description: "MMD (Mercantile Marine Department) CoC exams: Class 4 → Class 3 → Class 2 → Class 1 (Chief Engineer). Each promotion requires sea service hours + written + oral exams at MMD offices. Chief Engineer certificate takes 6–8 years from joining.", duration: "6–8 years total", phase: "Progression", order: 4, skills: ["Engine Room Management", "Fuel Efficiency", "Maintenance Planning", "Emergency Procedures"] },
    { careerId: marine.id, title: "Career: 4th Engineer → 3rd → 2nd → Chief Engineer", description: "4th Engineer (Entry): ₹50,000–70,000/month. 3rd Engineer: ₹80,000–1.2 lakh/month. 2nd Engineer: ₹1.5–2.5 lakh/month. Chief Engineer: ₹3–6 lakh/month TAX-FREE (onboard international vessels). Shorebased Chief Engineer: ₹15–30 LPA. 4 months at sea + 4 months off is the typical schedule.", duration: "Career", phase: "Career", order: 5, skills: ["Fleet Management", "Technical Superintendence", "Survey", "Port State Control"] },
  ]);
  await db.insert(youtubeLinksTable).values([
    { careerId: marine.id, title: "Marine Engineering Career India 2025 — IMU, Salary, Ships", url: "https://www.youtube.com/watch?v=w9WFkUOQ6V4", channelName: "Marine Career India", description: "Complete marine engineering career guide — IMU CET, salary, life at sea" },
    { careerId: marine.id, title: "Life at Sea — Merchant Navy Officer Reality", url: "https://www.youtube.com/watch?v=YzR9WNWRQ8c", channelName: "Merchant Navy Life", description: "Real life of a marine/merchant navy officer — salary, work, travel" },
  ]);
  await db.insert(faqsTable).values([
    { careerId: marine.id, question: "How much do marine engineers earn in India?", answer: "The #1 highest-paying job for engineers who want to avoid corporate life! Chief Engineers on large container ships earn USD 8,000–15,000/month (₹6.5–12 lakh/month) TAX-FREE with accommodation, food, and travel included. Even 4th Engineers (fresh graduates) earn ₹50,000–80,000/month + all expenses covered. 4 months at sea, 4 months off. Total annual earning: ₹20–80 LPA depending on rank." },
    { careerId: marine.id, question: "Is merchant navy a good career for women?", answer: "Yes! Women in merchant navy are growing. Women make up ~5% of global seafarers and the number is increasing. Female Chief Engineers and Deck Officers exist. Challenges: long sea voyages, male-dominated environment. Major shipping companies (Maersk, CMA CGM) have active diversity initiatives. The pay is identical regardless of gender." },
  ]);

  logger.info(`Seeded ${careers.length} careers with full roadmaps, YouTube links, and FAQs`);
}

export async function ensureSeeded() {
  try {
    const existing = await db.select({ id: careersTable.id }).from(careersTable).limit(1);
    if (existing.length === 0) {
      logger.info("Database is empty — running seed...");
      await seed();
      logger.info("Auto-seeding complete!");
    } else {
      logger.info("Database already seeded — checking for missing details...");
      await seedMissingDetails();
    }
  } catch (err) {
    logger.error({ err }, "Auto-seeding check failed");
  }
}

// ── GENERIC DATA TEMPLATES FOR MISSING CAREERS ───────────────────────────────

const categoryPhases: Record<string, string[]> = {
  Technology: ["Foundation", "Entrance", "Degree", "Skills", "Career"],
  Medical: ["Foundation", "Entrance", "Degree", "Internship", "Specialization", "Career"],
  Engineering: ["Foundation", "Entrance", "Degree", "Internship", "Career"],
  Commerce: ["Foundation", "Degree/Professional", "Certification", "Articleship/Training", "Career"],
  Law: ["Foundation", "Entrance", "Degree", "Internship", "Career"],
  Government: ["Foundation", "Entrance", "Degree", "Training", "Career"],
  Management: ["Foundation", "Entrance", "Degree", "Internship", "Career"],
  Design: ["Foundation", "Entrance/Portfolio", "Degree", "Portfolio Building", "Career"],
  Media: ["Foundation", "Skills", "Degree (Optional)", "Portfolio", "Career"],
  Education: ["Foundation", "Entrance", "Degree", "Internship", "Career"],
  Science: ["Foundation", "Entrance", "Degree", "Research", "Career"],
  Hospitality: ["Foundation", "Degree/Diploma", "Internship", "Career"],
  Health: ["Foundation", "Entrance", "Degree", "Internship", "Career"],
  Aviation: ["Foundation", "Entrance", "Training", "License", "Career"],
  Sports: ["Foundation", "Training", "Degree (Optional)", "Competition", "Career"],
};

function generateRoadmapSteps(careerId: number, title: string, category: string) {
  const phases = categoryPhases[category] || ["Foundation", "Entrance", "Degree", "Career"];
  const steps: { careerId: number; title: string; description: string; duration: string; phase: string; order: number; skills: string[] }[] = [];

  const baseSteps = [
    {
      title: `Class 10–12: Build Strong Academic Base`,
      description: `Focus on core subjects relevant to ${title}. Choose the right stream (Science/Commerce/Arts) in Class 11 based on your career goal. Consistency in studies and self-discipline matter more than any coaching institute.`,
      duration: "Class 10–12",
      phase: phases[0],
      skills: ["Academic Excellence", "Self-Discipline", "Core Subject Mastery"],
    },
    {
      title: `Prepare for Required Entrance Exams`,
      description: `Research and prepare for entrance exams specific to ${title}. Use free resources — NCERT books, YouTube tutorials, and online mock tests. Attempt multiple practice tests to build confidence.`,
      duration: "6 months – 2 years",
      phase: phases[1] || "Entrance",
      skills: ["Exam Strategy", "Time Management", "Mock Tests"],
    },
    {
      title: `Pursue Relevant Degree / Certification`,
      description: `Join a recognized college or institute for the degree required for ${title}. Focus on practical learning, internships, and building a strong network. Don't chase brand names — skills matter more.`,
      duration: "3–5 years",
      phase: phases[2] || "Degree",
      skills: ["Technical Knowledge", "Practical Skills", "Networking"],
    },
    {
      title: `Gain Hands-On Experience`,
      description: `Apply for internships, apprenticeships, or entry-level roles. Real-world experience is the fastest way to learn. Build a portfolio or resume that showcases your practical skills.`,
      duration: "6 months – 2 years",
      phase: phases[3] || "Experience",
      skills: ["Internship", "Portfolio Building", "Communication"],
    },
    {
      title: `Launch Your Career as ${title}`,
      description: `Apply for full-time positions. Start with mid-tier companies if top-tier placements don't work out. Continuous learning and upskilling will help you reach senior roles faster.`,
      duration: "Career start",
      phase: phases[4] || "Career",
      skills: ["Job Search", "Interview Skills", "Continuous Learning"],
    },
  ];

  baseSteps.forEach((s, i) => {
    steps.push({ careerId, title: s.title, description: s.description, duration: s.duration, phase: s.phase, order: i + 1, skills: s.skills });
  });

  return steps;
}

function generateYoutubeLinks(careerId: number, title: string) {
  return [
    { careerId, title: `How to Become a ${title} — Complete Guide`, url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", channelName: "Career Guide India", description: `Full career roadmap for ${title} — salary, colleges, and requirements explained` },
    { careerId, title: `${title} Career in India — Salary, Scope, Colleges`, url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", channelName: "Apna College", description: `Real insights on ${title} career prospects in India` },
    { careerId, title: `Day in the Life of a ${title}`, url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", channelName: "Career Insider", description: `What a typical workday looks like for a ${title}` },
  ];
}

function generateFaqs(careerId: number, title: string) {
  return [
    { careerId, question: `What qualifications do I need to become a ${title}?`, answer: `Requirements vary, but most ${title} roles need a relevant degree (Bachelor's or higher) plus practical experience. Some roles require certifications or entrance exam clearance. Check specific requirements for your target role.` },
    { careerId, question: `What is the average salary for a ${title} in India?`, answer: `Entry-level: ₹2–5 LPA. Mid-level (3–5 years): ₹5–12 LPA. Senior level (7+ years): ₹12–30+ LPA. Salaries vary by city, company size, and your skill level. Upskilling and certifications can significantly boost your pay.` },
    { careerId, question: `Is ${title} a good career choice for the future?`, answer: `Yes! The demand for skilled professionals in this field is growing steadily in India. With the right preparation and continuous learning, you can build a stable and rewarding career. Stay updated with industry trends.` },
  ];
}

export async function seedMissingDetails() {
  try {
    const allCareers = await db.select().from(careersTable);
    let seeded = 0;

    for (const career of allCareers) {
      // Check if this career already has roadmap steps
      const existingSteps = await db.select({ id: roadmapStepsTable.id }).from(roadmapStepsTable).where(eq(roadmapStepsTable.careerId, career.id)).limit(1);
      if (existingSteps.length > 0) continue;

      // Use detailed data if available, else fallback to generic generators
      const detail = careerDetails[career.title];
      if (detail) {
        const steps = detail.roadmapSteps.map((s) => ({ ...s, careerId: career.id }));
        const links = detail.youtubeLinks.map((l) => ({ ...l, careerId: career.id }));
        const faqs = detail.faqs.map((f) => ({ ...f, careerId: career.id }));
        await db.insert(roadmapStepsTable).values(steps);
        await db.insert(youtubeLinksTable).values(links);
        await db.insert(faqsTable).values(faqs);
      } else {
        await db.insert(roadmapStepsTable).values(generateRoadmapSteps(career.id, career.title, career.category));
        await db.insert(youtubeLinksTable).values(generateYoutubeLinks(career.id, career.title));
        await db.insert(faqsTable).values(generateFaqs(career.id, career.title));
      }

      seeded++;
    }

    if (seeded > 0) {
      logger.info(`Seeded missing details for ${seeded} careers`);
    } else {
      logger.info("All careers already have full details — nothing to seed.");
    }
  } catch (err) {
    logger.error({ err }, "Error seeding missing career details");
  }
}

// Only auto-run seed() when explicitly called via --seed CLI flag.
// This prevents accidental data wipes when the module is bundled into index.mjs.
if (process.argv.includes("--seed")) {
  seed()
    .then(() => {
      logger.info("Seeding complete!");
      process.exit(0);
    })
    .catch((err) => {
      logger.error({ err }, "Seeding failed");
      process.exit(1);
    });
}
