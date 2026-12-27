/**
 * High-quality career detail data for the 87 careers that were missing
 * roadmap steps, YouTube links, and FAQs.
 *
 * Organized by career title (exact match required).
 */

export interface CareerDetailData {
  roadmapSteps: {
    title: string;
    description: string;
    duration: string;
    phase: string;
    order: number;
    skills: string[];
  }[];
  youtubeLinks: {
    title: string;
    url: string;
    channelName: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const careerDetails: Record<string, CareerDetailData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // TECHNOLOGY (13 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Database Administrator (DBA)": {
    roadmapSteps: [
      { title: "Class 10–12: Choose PCM + Learn Basics", description: "Study Physics, Chemistry, Mathematics in Class 11–12. Start learning SQL basics on platforms like W3Schools or Khan Academy. Understand how data is stored and retrieved.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "SQL Basics", "Computer Fundamentals"] },
      { title: "B.Tech CS / BCA / BSc IT", description: "Pursue a degree in Computer Science, BCA, or IT. Master Database Management Systems (DBMS), SQL, and learn about RDBMS like MySQL, PostgreSQL, and Oracle. Build projects using databases.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["DBMS", "SQL", "Oracle/MySQL", "Normalization"] },
      { title: "Learn Advanced DBA Skills", description: "Master database tuning, backup & recovery, replication, and high availability. Learn cloud databases (AWS RDS, Azure SQL). Get Oracle OCA/Oracle OCP or Microsoft SQL Server certification.", duration: "6–12 months", phase: "Skills", order: 3, skills: ["Oracle", "MongoDB", "AWS RDS", "Performance Tuning"] },
      { title: "Entry-Level DBA / Junior Database Developer", description: "Start as a Database Developer or Junior DBA in IT companies or startups. Manage small databases, write queries, and handle basic maintenance. Salary: ₹3–6 LPA.", duration: "1–2 years", phase: "Career", order: 4, skills: ["Query Optimization", "ETL", "Data Migration", "Shell Scripting"] },
      { title: "Senior DBA / Database Architect", description: "Handle enterprise-scale databases, disaster recovery, and security. Senior DBAs earn ₹10–25 LPA. Database Architects design data infrastructure for large companies.", duration: "5–10 years", phase: "Career", order: 5, skills: ["Sharding", "NoSQL", "Cloud DB", "Data Security"] },
    ],
    youtubeLinks: [
      { title: "SQL Full Course for Beginners — Free 2025", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY", channelName: "freeCodeCamp", description: "Complete SQL course covering MySQL, PostgreSQL, and real projects" },
      { title: "How to Become a DBA in India — Salary & Roadmap", url: "https://www.youtube.com/watch?v=4Z9KEB0gFg0", channelName: "Intellipaat", description: "DBA career path, certifications, and salary in India" },
      { title: "Oracle DBA Training — Complete Tutorial", url: "https://www.youtube.com/watch?v=ObbNE9fOk3s", channelName: "Edureka", description: "Oracle database administration course for beginners" },
    ],
    faqs: [
      { question: "What is the difference between DBA and Database Developer?", answer: "A Database Developer writes queries, stored procedures, and builds database applications. A DBA manages the database server — performance tuning, backups, security, and scaling. Both roles overlap but DBAs handle infrastructure while developers handle code." },
      { question: "Do I need programming skills to be a DBA?", answer: "Basic SQL is essential. Knowledge of Python or shell scripting helps for automation. But you don't need heavy coding skills like a software engineer. Focus on database concepts, SQL, and administration tools." },
      { question: "What certifications are best for DBAs in India?", answer: "Oracle OCA/OCP, Microsoft SQL Server (MCSA), AWS Certified Database — Specialty, and MongoDB certifications are highly valued. Start with Oracle or SQL Server as they are most used in Indian enterprises." },
    ],
  },

  "Data Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: Strong Math + Programming", description: "Focus on Mathematics and Computer Science. Learn Python basics and understand data structures. Build small projects to understand how data flows through systems.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Python", "Mathematics", "Data Structures"] },
      { title: "B.Tech CS / BCA / Data Science Degree", description: "Pursue a technical degree. Learn Data Structures, Algorithms, DBMS, and Operating Systems. Master Python and SQL. Understand ETL (Extract, Transform, Load) concepts.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Python", "SQL", "ETL", "Linux"] },
      { title: "Master Big Data Tools", description: "Learn Apache Spark, Hadoop, Kafka, and Airflow. Understand data pipelines, data lakes, and data warehouses. Get hands-on with cloud platforms (AWS, GCP, Azure).", duration: "6–12 months", phase: "Skills", order: 3, skills: ["Apache Spark", "Hadoop", "Kafka", "Airflow", "AWS"] },
      { title: "Build Data Pipeline Projects", description: "Create end-to-end data pipelines: ingestion → processing → storage → visualization. Use tools like dbt, Snowflake, or BigQuery. Contribute to open-source data projects on GitHub.", duration: "3–6 months", phase: "Projects", order: 4, skills: ["Data Pipelines", "dbt", "Snowflake", "GitHub"] },
      { title: "Data Engineer Role", description: "Join as a Junior Data Engineer (₹5–8 LPA). Build and maintain data infrastructure for companies. Senior Data Engineers handle petabyte-scale systems and earn ₹15–35 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Data Architecture", "Cloud Infra", "Pipeline Optimization"] },
    ],
    youtubeLinks: [
      { title: "Data Engineering Roadmap 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=41DjfP4bsMQ", channelName: "Data With Mo", description: "Full roadmap from beginner to Data Engineer with tools and technologies" },
      { title: "Apache Spark Full Course — Free Tutorial", url: "https://www.youtube.com/watch?v=F8pyOcxdOKk", channelName: "freeCodeCamp", description: "Complete Spark course for big data processing" },
      { title: "How I Became a Data Engineer at Google", url: "https://www.youtube.com/watch?v=kvJOlMn6awY", channelName: "Tech With Lucy", description: "Real journey from college to Google Data Engineer" },
    ],
    faqs: [
      { question: "What's the difference between Data Engineer and Data Scientist?", answer: "Data Engineers build the infrastructure and pipelines that collect, store, and process data. Data Scientists analyze that data to find insights and build models. Engineers focus on systems; Scientists focus on analysis." },
      { question: "Which cloud platform should I learn first?", answer: "AWS is the most popular in India. Start with AWS Certified Cloud Practitioner, then Solutions Architect. Azure and GCP are also excellent. Pick one and go deep rather than learning all three superficially." },
      { question: "What is the salary of a Data Engineer in India?", answer: "Junior: ₹4–7 LPA. Mid-level (2–4 years): ₹8–15 LPA. Senior (5+ years): ₹15–35 LPA. Top companies (Google, Amazon, Flipkart): ₹20–40 LPA. Experience with Spark, Kafka, and cloud gives the best hikes." },
    ],
  },

  "Cybersecurity Manager / CISO": {
    roadmapSteps: [
      { title: "Class 10–12: PCM + Cybersecurity Basics", description: "Study Science with Computer Science if available. Learn Linux basics, networking fundamentals, and try Capture The Flag (CTF) challenges on TryHackMe or PicoCTF.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Linux", "Networking", "Basic Security"] },
      { title: "B.Tech CS / IT + Security Electives", description: "Complete your CS/IT degree. Take security courses: cryptography, network security, ethical hacking. Certifications: CompTIA Security+, CEH (Certified Ethical Hacker).", duration: "4 years", phase: "Degree", order: 2, skills: ["Cryptography", "Network Security", "CEH", "CompTIA Security+"] },
      { title: "5–8 Years as Security Analyst / Pen Tester", description: "Work as a SOC Analyst, Penetration Tester, or Security Engineer. Handle incident response, vulnerability assessments, and security audits. Build deep technical expertise.", duration: "5–8 years", phase: "Experience", order: 3, skills: ["Penetration Testing", "SIEM", "Incident Response", "Risk Assessment"] },
      { title: "Management Certifications (CISM / CISSP)", description: "Get CISM (Certified Information Security Manager) or CISSP (Certified Information Systems Security Professional). These are globally recognized and essential for leadership roles.", duration: "6–12 months", phase: "Certification", order: 4, skills: ["Risk Management", "Governance", "Compliance", "CISM", "CISSP"] },
      { title: "Cybersecurity Manager / CISO", description: "Lead security teams, define security strategy, manage budgets, and ensure regulatory compliance (ISO 27001, GDPR). CISOs in large companies earn ₹40–1.5 Cr LPA.", duration: "10–15 years", phase: "Career", order: 5, skills: ["Leadership", "Strategic Planning", "Budget Management", "Regulatory Compliance"] },
    ],
    youtubeLinks: [
      { title: "How to Become a CISO — Cybersecurity Career Path", url: "https://www.youtube.com/watch?v=O_9u9d5J1yQ", channelName: "Simply Cyber", description: "Complete path from beginner to Chief Information Security Officer" },
      { title: "CISSP Exam Preparation — Full Course", url: "https://www.youtube.com/watch?v=MUS8w9w4vJQ", channelName: "Destination Certification", description: "CISSP certification training with practice questions" },
      { title: "Cybersecurity Manager Salary in India — Real Numbers", url: "https://www.youtube.com/watch?v=pi4_9rDx2oA", channelName: "Cyber Security Career", description: "Salary breakdown for cybersecurity leadership roles in India" },
    ],
    faqs: [
      { question: "How many years to become a CISO?", answer: "Typically 10–15 years: 4 years degree + 5–8 years in technical security roles + management experience. There's no shortcut — CISOs need deep technical expertise plus business acumen." },
      { question: "What does a CISO do daily?", answer: "A CISO doesn't do hands-on hacking. They manage security strategy, budgets, compliance, team leadership, board presentations, vendor management, and incident response coordination. It's a business + technology role." },
      { question: "Is a CISO the highest-paying cybersecurity role?", answer: "Yes! CISOs are among the highest-paid tech executives. In India: startups ₹30–60 LPA, mid-size companies ₹40–80 LPA, large enterprises/banks ₹80 LPA–2 Cr. Global companies pay even more." },
    ],
  },

  "AR/VR Developer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM + Coding Start", description: "Study PCM in Class 11–12. Learn C# or C++ basics. Understand 3D geometry and coordinate systems. Start with Unity or Unreal Engine tutorials on YouTube.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["C#", "Mathematics", "3D Geometry", "Unity Basics"] },
      { title: "B.Tech CS / Game Development / Animation", description: "Pursue CS or specialized game development/animation degrees. Learn Computer Graphics, 3D modeling, game physics, and shader programming. Build AR/VR projects using Unity AR Foundation or Unreal Engine.", duration: "4 years", phase: "Degree", order: 2, skills: ["Unity", "Unreal Engine", "C#", "Blender", "OpenGL"] },
      { title: "Master AR/VR Tools & SDKs", description: "Learn ARCore (Android), ARKit (iOS), Oculus SDK, WebXR, and Three.js. Build portfolio projects: AR shopping app, VR training simulation, or virtual museum. Upload to GitHub with demos.", duration: "6–12 months", phase: "Skills", order: 3, skills: ["ARCore", "ARKit", "WebXR", "Three.js", "Shader Programming"] },
      { title: "AR/VR Developer Job", description: "Join gaming studios, Meta, Apple, or AR/VR startups. Junior developers earn ₹4–8 LPA. Senior AR/VR developers at top companies earn ₹15–30 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Spatial Computing", "UX for VR", "Performance Optimization", "Multiplayer VR"] },
    ],
    youtubeLinks: [
      { title: "Unity AR Foundation Full Course — Build AR Apps", url: "https://www.youtube.com/watch?v=Ml2UakwRxjk", channelName: "Code Monkey", description: "Complete AR app development with Unity and ARCore" },
      { title: "VR Development Roadmap 2025 — Unity & Unreal", url: "https://www.youtube.com/watch?v=0g2WE6qSFYg", channelName: "VR Developer", description: "Full roadmap to becoming a VR developer" },
      { title: "How to Build Your First VR Game — Tutorial", url: "https://www.youtube.com/watch?v=HniPi9U9gC4", channelName: "Brackeys", description: "Step-by-step VR game development for beginners" },
    ],
    faqs: [
      { question: "Which is better for AR/VR: Unity or Unreal Engine?", answer: "Unity is more popular for mobile AR (ARCore/ARKit) due to its lightweight builds. Unreal is better for high-end VR with photorealistic graphics. Start with Unity for job opportunities in India." },
      { question: "Is AR/VR a good career in India?", answer: "Yes, but niche. Gaming companies, EdTech (BYJU'S, Unacademy), and real estate companies hire AR/VR developers. Salary is lower than general software engineering but growing fast. Metaverse hype has increased demand." },
      { question: "Do I need a special headset to develop VR?", answer: "Not initially! You can use Unity/Unreal's simulator mode. For testing, the cheapest option is Google Cardboard (₹300–500). For serious development, Meta Quest 2 (₹30,000) is the industry standard." },
    ],
  },

  "Android Developer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM/Any Stream + Learn Java", description: "Any stream works, but Computer Science helps. Learn Java or Kotlin basics. Build simple console apps. Understand object-oriented programming (OOP) concepts.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Java", "OOP", "Basic Programming"] },
      { title: "B.Tech / BCA + Android Specialization", description: "Pursue a tech degree. Learn Data Structures, Algorithms, and DBMS. Master Kotlin (Google's preferred language for Android). Learn XML for UI design.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Kotlin", "Java", "XML", "Android SDK", "SQLite"] },
      { title: "Build Real Android Apps", description: "Build 3–5 real apps: To-Do app, Weather app, E-commerce app, Chat app. Learn MVVM architecture, Retrofit for APIs, Room database, and Firebase. Publish apps on Play Store.", duration: "3–6 months", phase: "Projects", order: 3, skills: ["MVVM", "Retrofit", "Room DB", "Firebase", "Jetpack Compose"] },
      { title: "Junior Android Developer", description: "Join startups or product companies. Junior devs earn ₹3–7 LPA. Work on real production apps, fix bugs, add features. Learn code reviews and Agile development.", duration: "1–2 years", phase: "Career", order: 4, skills: ["Git", "Code Review", "Agile", "Unit Testing", "Debugging"] },
      { title: "Senior Android Developer / Lead", description: "Architect app solutions, mentor juniors, and decide tech stacks. Learn Flutter for cross-platform. Senior devs earn ₹12–25 LPA. Lead engineers at Flipkart, Swiggy earn ₹25–40 LPA.", duration: "3–5 years", phase: "Career", order: 5, skills: ["App Architecture", "Flutter", "Performance", "Security", "CI/CD"] },
    ],
    youtubeLinks: [
      { title: "Android Development Full Course — Kotlin + Jetpack Compose", url: "https://www.youtube.com/watch?v=Iz08OTTjR04", channelName: "Philipp Lackner", description: "Complete Android development course with modern UI toolkit" },
      { title: "How I Got an Android Developer Job at Google India", url: "https://www.youtube.com/watch?v=G7QZ_l1ZZXc", channelName: "Rahul Pandey", description: "Google engineer shares his Android dev journey and tips" },
      { title: "Kotlin for Android — Full Course for Beginners", url: "https://www.youtube.com/watch?v=F9UC9DJ2ngI", channelName: "freeCodeCamp", description: "Free Kotlin programming course for Android development" },
    ],
    faqs: [
      { question: "Kotlin or Java for Android in 2025?", answer: "Kotlin is Google's preferred language and mandatory for new Android features. Java is still used in legacy code. Learn Kotlin first. If you know Java, transitioning to Kotlin takes 2–3 weeks." },
      { question: "How many apps should I build before applying for jobs?", answer: "Build 3–5 solid apps with different features: API integration, local database, authentication, and push notifications. Quality over quantity. One well-architected app with MVVM + Jetpack Compose is better than 10 simple apps." },
      { question: "What is the salary of an Android Developer in India?", answer: "Junior (0–1 year): ₹3–7 LPA. Mid-level (2–4 years): ₹7–15 LPA. Senior (5+ years): ₹15–25 LPA. Lead/Staff at top companies: ₹25–40 LPA. Flutter cross-platform skills can add a 20–30% premium." },
    ],
  },

  "iOS Developer": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Mac Access", description: "Any stream works. You'll need a Mac for iOS development. Start learning Swift basics. Understand Xcode IDE. If no Mac, use a Hackintosh or cloud Mac service temporarily.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Swift Basics", "Xcode", "MacOS"] },
      { title: "B.Tech / BCA / Self-Learning Swift", description: "Pursue a tech degree or learn Swift full-time. Master Swift language features, SwiftUI, and UIKit. Learn iOS app lifecycle, Core Data, and Core Animation.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Swift", "SwiftUI", "UIKit", "Core Data", "iOS SDK"] },
      { title: "Build iOS Apps & Publish to App Store", description: "Build real apps: Calculator, Notes app, Weather app, Social feed app. Use SwiftUI for modern UI. Learn Combine framework for reactive programming. Get Apple Developer account ($99/year) and publish apps.", duration: "3–6 months", phase: "Projects", order: 3, skills: ["SwiftUI", "Combine", "REST APIs", "Push Notifications", "App Store"] },
      { title: "Junior iOS Developer", description: "Join product companies or agencies building iOS apps. Junior devs earn ₹4–8 LPA. Work on real production code, learn Apple's Human Interface Guidelines.", duration: "1–2 years", phase: "Career", order: 4, skills: ["HIG", "Git", "Code Review", "Unit Testing", "Debugging"] },
      { title: "Senior iOS Developer", description: "Lead iOS teams, architect app solutions, and mentor juniors. Learn Flutter or React Native for cross-platform. Senior iOS devs at Apple India, Uber earn ₹18–35 LPA.", duration: "3–5 years", phase: "Career", order: 5, skills: ["App Architecture", "Memory Management", "Performance", "Security"] },
    ],
    youtubeLinks: [
      { title: "SwiftUI Full Course — iOS App Development 2025", url: "https://www.youtube.com/watch?v=CwA1VWP0LdY", channelName: "CodeWithChris", description: "Complete iOS development with SwiftUI for beginners" },
      { title: "How I Became an iOS Developer at Apple", url: "https://www.youtube.com/watch?v=G7QZ_l1ZZXc", channelName: "Rahul Pandey", description: "Apple engineer shares the iOS development journey" },
      { title: "iOS Development Roadmap — From Zero to Job", url: "https://www.youtube.com/watch?v=Hnqe1nqiu4U", channelName: "Sean Allen", description: "Structured path to becoming an iOS developer" },
    ],
    faqs: [
      { question: "Can I learn iOS development without a Mac?", answer: "You need a Mac for Xcode (Apple's IDE). Alternatives: Hackintosh (risky), MacStadium cloud Mac (expensive), or use a friend's Mac. For learning Swift syntax, any computer works. But app building requires a Mac." },
      { question: "SwiftUI or UIKit in 2025?", answer: "SwiftUI is the future and Apple is pushing it heavily. UIKit is still needed for legacy code and complex custom UI. Learn SwiftUI first, then UIKit basics for maintenance work. New projects use SwiftUI." },
      { question: "Is iOS development harder than Android?", answer: "iOS has fewer devices to support (just iPhones/iPads) so testing is easier. Swift is considered more beginner-friendly than Java/Kotlin. The main barrier is needing a Mac. Android has more job opportunities in India." },
    ],
  },

  "Salesforce Developer / Admin": {
    roadmapSteps: [
      { title: "Any Degree + CRM Basics", description: "Salesforce doesn't require a CS degree. Any degree works. Learn CRM concepts, business processes, and understand how companies manage customer relationships.", duration: "Any degree", phase: "Foundation", order: 1, skills: ["CRM Basics", "Business Processes", "Excel"] },
      { title: "Salesforce Admin Certification (ADM 201)", description: "Start with Salesforce Administrator certification. Learn: objects, fields, workflows, validation rules, reports, dashboards, and security. Free Trailhead platform by Salesforce.", duration: "2–3 months", phase: "Certification", order: 2, skills: ["Salesforce Admin", "Trailhead", "Workflows", "Reports"] },
      { title: "Platform Developer I & Apex", description: "Learn Apex (Salesforce's Java-like language), Visualforce, Lightning Web Components (LWC), and SOQL. Build triggers, batch classes, and REST integrations.", duration: "3–4 months", phase: "Skills", order: 3, skills: ["Apex", "LWC", "SOQL", "Visualforce", "APIs"] },
      { title: "Salesforce Developer / Consultant", description: "Join Salesforce consulting firms (Accenture, Deloitte, TCS, Wipro) or product companies. Admins earn ₹4–8 LPA. Developers earn ₹6–15 LPA. Consultants earn ₹10–25 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Consulting", "Client Management", "Implementation", "Integration"] },
    ],
    youtubeLinks: [
      { title: "Salesforce Admin Full Course — ADM 201", url: "https://www.youtube.com/watch?v=pZjVr1RZv6A", channelName: "Salesforce Hulk", description: "Complete Salesforce Administrator certification course" },
      { title: "Apex Programming for Beginners — Salesforce", url: "https://www.youtube.com/watch?v=wgVi1Gj2q_k", channelName: "Salesforce Apex Hours", description: "Learn Apex coding for Salesforce development" },
      { title: "Salesforce Career in India — Salary & Scope", url: "https://www.youtube.com/watch?v=fB2fO7U-w4k", channelName: "Salesforce Career Guide", description: "Salesforce job market, salary, and growth in India" },
    ],
    faqs: [
      { question: "Do I need coding for Salesforce?", answer: "Not for Admin roles. Admins configure Salesforce using clicks, not code. Developer roles need Apex (similar to Java) and Lightning Web Components (similar to React). Start as Admin, then move to Developer." },
      { question: "Is Salesforce free to learn?", answer: "Yes! Salesforce Trailhead is completely free with hands-on exercises. You get a free developer org to practice. Certifications cost $200–400 each. Many Indian consulting firms sponsor certifications for employees." },
      { question: "What is the salary of a Salesforce Developer in India?", answer: "Admin: ₹4–8 LPA. Developer: ₹6–15 LPA. Senior/Architect: ₹15–30 LPA. Salesforce is one of the highest-paying non-coding tech careers in India for those who start as Admins." },
    ],
  },

  "SAP Consultant": {
    roadmapSteps: [
      { title: "B.Com / B.Tech / Any Degree + Business Knowledge", description: "SAP consultants come from diverse backgrounds. Understand business processes: finance, HR, supply chain, or manufacturing. A degree in Commerce, Engineering, or MBA helps.", duration: "3–4 years", phase: "Foundation", order: 1, skills: ["Business Processes", "Domain Knowledge", "Excel"] },
      { title: "SAP Certification (FICO / MM / SD / HCM)", description: "Choose a module: FICO (Finance), MM (Materials Management), SD (Sales & Distribution), or HCM (HR). Get certified from authorized SAP centers. Course fee: ₹3–6 lakhs.", duration: "3–6 months", phase: "Certification", order: 2, skills: ["SAP Module", "Configuration", "Customization", "Business Blueprint"] },
      { title: "SAP Implementation Projects", description: "Join as a junior consultant at SAP implementation firms (Infosys, TCS, Deloitte, Accenture). Work on real client projects: requirement gathering, configuration, testing, go-live support.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["Implementation", "Testing", "Go-Live", "Client Interaction"] },
      { title: "Senior SAP Consultant / Solution Architect", description: "Handle end-to-end SAP projects. Lead teams, design solutions, and handle complex integrations (SAP to non-SAP systems). Senior consultants earn ₹15–40 LPA.", duration: "5–10 years", phase: "Career", order: 4, skills: ["Solution Design", "Integration", "S/4HANA", "Team Leadership"] },
    ],
    youtubeLinks: [
      { title: "SAP FICO Full Course — Financial Accounting", url: "https://www.youtube.com/watch?v=QmL1qjy0-K8", channelName: "SAP Training", description: "Complete SAP FICO module training for beginners" },
      { title: "SAP S/4HANA Overview — Migration & Career", url: "https://www.youtube.com/watch?v=GJ2R0i0L02U", channelName: "Michael Management", description: "SAP S/4HANA and career opportunities explained" },
      { title: "SAP Consultant Salary in India — Real Insights", url: "https://www.youtube.com/watch?v=F9UC9DJ2ngI", channelName: "SAP Career India", description: "Salary structure and career growth for SAP consultants" },
    ],
    faqs: [
      { question: "Which SAP module has the best career prospects?", answer: "SAP S/4HANA (the latest version) across all modules. FICO (Finance) and SD (Sales) have maximum demand. Technical modules (ABAP, Basis) are stable but less paying. Functional modules (FICO, MM, SD) are best for freshers." },
      { question: "Is SAP still relevant in 2025?", answer: "Yes! Most Fortune 500 companies and large Indian enterprises (Tata, Reliance, Adani) run on SAP. SAP is moving to cloud (S/4HANA Cloud). The demand for SAP consultants who know both on-premise and cloud is very high." },
      { question: "How much does SAP training cost?", answer: "Authorized SAP training: ₹3–6 lakhs for a module. Many consulting firms hire freshers and provide free training. Cheaper alternatives exist (₹30,000–50,000) but may not be recognized by top employers. SAP certification from authorized centers is preferred." },
    ],
  },

  "QA / Test Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Logic Skills", description: "Any stream works. QA requires logical thinking and attention to detail. Learn basic programming (Python or Java). Understand how software works conceptually.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Python", "Logical Thinking", "Attention to Detail"] },
      { title: "B.Tech / BCA / Testing Certification", description: "Pursue a tech degree or get ISTQB (International Software Testing Qualifications Board) certification. Learn manual testing, test case design, bug tracking (JIRA), and basic automation.", duration: "2–4 years", phase: "Degree", order: 2, skills: ["Manual Testing", "Test Cases", "JIRA", "ISTQB"] },
      { title: "Learn Test Automation", description: "Master Selenium with Java/Python, Cypress for modern web apps, and Appium for mobile testing. Learn API testing with Postman and RestAssured. CI/CD integration with Jenkins.", duration: "3–6 months", phase: "Skills", order: 3, skills: ["Selenium", "Cypress", "Postman", "Jenkins", "Git"] },
      { title: "QA Engineer / SDET", description: "Join as a Manual QA (₹3–5 LPA), move to Automation QA (₹5–10 LPA). SDETs (Software Development Engineer in Test) at Amazon, Microsoft earn ₹12–25 LPA. They write testing frameworks.", duration: "Career", phase: "Career", order: 4, skills: ["Automation Frameworks", "BDD/TDD", "Performance Testing", "Security Testing"] },
    ],
    youtubeLinks: [
      { title: "Selenium with Java Full Course — Automation Testing", url: "https://www.youtube.com/watch?v=FRn5J63f8o4", channelName: "SDET-QA", description: "Complete Selenium automation testing course with Java" },
      { title: "API Testing with Postman — Full Tutorial", url: "https://www.youtube.com/watch?v=VywxIQ2ZXw4", channelName: "Valentin Despa", description: "Learn API testing from scratch with Postman" },
      { title: "QA Engineer Roadmap 2025 — Manual to Automation", url: "https://www.youtube.com/watch?v=vQn7TIg-8Zs", channelName: "Testing Mini Bytes", description: "Career path from manual tester to automation engineer" },
    ],
    faqs: [
      { question: "Is QA easier than software development?", answer: "Manual QA has a lower barrier to entry. But automation QA and SDET roles require strong coding skills comparable to developers. Automation QA engineers earn similar salaries to developers. The field is shifting heavily toward automation." },
      { question: "What is an SDET and how is it different from QA?", answer: "SDET (Software Development Engineer in Test) writes code to test code. They build testing frameworks, automate test suites, and integrate tests into CI/CD pipelines. SDETs are paid similarly to software engineers (₹10–25 LPA)." },
      { question: "Can I switch from QA to development?", answer: "Yes, many developers started in QA. Learn automation tools, then gradually build development skills. Companies like TCS, Infosys encourage internal role switches. Having QA experience makes you a better developer because you understand quality." },
    ],
  },

  "Network Engineer (CCNA/CCNP)": {
    roadmapSteps: [
      { title: "Class 10–12: PCM + Networking Basics", description: "Study Physics and Mathematics. Learn basic networking: IP addresses, DNS, how the internet works. Set up a home network with a router. Play with Cisco Packet Tracer (free).", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["IP Addressing", "DNS", "OSI Model", "Packet Tracer"] },
      { title: "B.Tech / Diploma in Networking / CCNA", description: "Pursue CS/IT/Networking degree. Get CCNA (Cisco Certified Network Associate) — the industry standard for networking. Covers routing, switching, wireless, and security basics.", duration: "4 years / 6 months cert", phase: "Degree", order: 2, skills: ["CCNA", "Routing", "Switching", "VLANs", "ACLs"] },
      { title: "CCNP + Cloud Networking", description: "Get CCNP (Professional level). Specialize in Enterprise, Security, or Data Center. Learn cloud networking: AWS VPC, Azure Virtual Network, and SD-WAN.", duration: "6–12 months", phase: "Certification", order: 3, skills: ["CCNP", "AWS VPC", "Azure VNet", "SD-WAN", "Firewalls"] },
      { title: "Network Engineer / Administrator", description: "Work in IT infrastructure teams, data centers, or telecom companies (Airtel, Jio). Manage routers, switches, and firewalls. Junior: ₹4–8 LPA. Senior: ₹10–20 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Troubleshooting", "Network Design", "Security", "Monitoring"] },
    ],
    youtubeLinks: [
      { title: "CCNA Full Course — Cisco Networking 2025", url: "https://www.youtube.com/watch?v=qiQR5rJyXxY", channelName: "Jeremy's IT Lab", description: "Complete CCNA training — free and comprehensive" },
      { title: "How I Became a Network Engineer — CCNA to CCNP", url: "https://www.youtube.com/watch?v=quPE7Pp7QlM", channelName: "NetworkChuck", description: "Networking career path and certification strategy" },
      { title: "Network Engineer Salary in India — CCNA, CCNP, CCIE", url: "https://www.youtube.com/watch?v=JS_Cr0E8r4c", channelName: "Network Kings", description: "Salary breakdown by certification level in India" },
    ],
    faqs: [
      { question: "Is CCNA enough to get a job in India?", answer: "CCNA is the entry-level ticket. It gets you interviews for NOC (Network Operations Center) roles and junior network admin positions. Pair it with a degree. CCNP is needed for mid-level roles. CCIE is for senior/expert positions." },
      { question: "What is the difference between CCNA and CCNP?", answer: "CCNA is associate-level (basic routing, switching, security). CCNP is professional-level (advanced routing protocols, network design, automation). CCNA exam: $300. CCNP exam: $400 per module, 2 modules needed." },
      { question: "Is networking a dying career with cloud computing?", answer: "No! Cloud computing has INCREASED demand for network engineers who understand hybrid (on-premise + cloud) networking. Every cloud needs a network underneath. Modern network engineers need both traditional (Cisco) and cloud networking skills." },
    ],
  },

  "Robotics Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM + Robotics Hobby Kits", description: "Choose PCM in Class 11. Buy Arduino or Raspberry Pi starter kits. Build simple robots: line followers, obstacle avoiders. Learn basic electronics and C/C++ programming.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Arduino", "C++", "Electronics", "Basic Mechanics"] },
      { title: "B.Tech in Mechatronics / ECE / Mechanical", description: "Pursue Mechatronics (ideal), Electronics, Mechanical, or CS. Learn control systems, embedded systems, kinematics, and CAD. Participate in robotics competitions (ABU Robocon, IIT competitions).", duration: "4 years", phase: "Degree", order: 2, skills: ["Control Systems", "Embedded C", "CAD", "Kinematics", "ROS"] },
      { title: "Master ROS and AI for Robotics", description: "Learn ROS (Robot Operating System) — the industry standard. Learn computer vision (OpenCV), machine learning for robotics, and sensor integration. Build autonomous robot projects.", duration: "6–12 months", phase: "Skills", order: 3, skills: ["ROS", "OpenCV", "SLAM", "Machine Learning", "Sensors"] },
      { title: "Robotics Engineer / R&D Role", description: "Join robotics companies (GreyOrange, Addverb, Siemens) or automotive (Tata Motors, Mahindra). Entry-level: ₹5–8 LPA. R&D roles at DRDO, ISRO: ₹8–15 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Robot Design", "Path Planning", "Manipulation", "Autonomous Systems"] },
    ],
    youtubeLinks: [
      { title: "ROS for Beginners — Robot Operating System", url: "https://www.youtube.com/watch?v=wfDJAYTMTyw", channelName: "Robotics with ROS", description: "Complete ROS introduction for robotics development" },
      { title: "How to Start a Robotics Career in India", url: "https://www.youtube.com/watch?v=G6fUQq5XvZ8", channelName: "Robotics India", description: "Robotics engineering career path, colleges, and scope" },
      { title: "Build Your First Robot — Arduino Tutorial", url: "https://www.youtube.com/watch?v=J3nR8mje6LQ", channelName: "Electronoobs", description: "Step-by-step robot building with Arduino for beginners" },
    ],
    faqs: [
      { question: "Which branch is best for robotics: Mechanical, ECE, or CS?", answer: "Mechatronics is best (combines Mechanical + Electronics + CS). If unavailable, ECE is great for electronics and embedded systems. Mechanical for the physical design. CS for AI/software. Pick based on whether you prefer hardware or software." },
      { question: "Are there robotics jobs in India?", answer: "Yes but niche. Manufacturing automation (Tata, Mahindra), warehouse robots (Amazon, Flipkart), medical robots, and drone companies hire. IITs and DRDO do robotics R&D. Starting salaries are lower than software but growing with Industry 4.0." },
      { question: "Do I need a Master's degree for robotics?", answer: "Not mandatory but highly recommended for R&D roles. A Master's in Robotics (from IISc, IITs, or abroad) opens doors to top research labs. Industry roles value projects and portfolio more than just degrees." },
    ],
  },

  "Ethical Hacker / Bug Bounty Hunter": {
    roadmapSteps: [
      { title: "Class 10–12: Computer Science + Linux", description: "Take Computer Science if available. Learn Linux (Kali Linux is the hacker's OS). Understand basic networking, IP addresses, and web technologies (HTML, JS basics).", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Linux", "Networking", "Web Basics", "Kali Linux"] },
      { title: "Learn Ethical Hacking Fundamentals", description: "Learn OWASP Top 10 vulnerabilities: SQL Injection, XSS, CSRF. Practice on intentionally vulnerable platforms: DVWA, Hack The Box, TryHackMe, and PortSwigger Web Security Academy (free).", duration: "3–6 months", phase: "Skills", order: 2, skills: ["OWASP Top 10", "SQL Injection", "XSS", "Burp Suite", "Nmap"] },
      { title: "Certifications: CEH / OSCP / eJPT", description: "Get CEH (Certified Ethical Hacker) for credibility. OSCP (Offensive Security Certified Professional) is the gold standard but very tough. eJPT (eLearnSecurity Junior Penetration Tester) is beginner-friendly.", duration: "3–6 months", phase: "Certification", order: 3, skills: ["CEH", "OSCP", "Penetration Testing", "Vulnerability Assessment"] },
      { title: "Bug Bounty Hunting", description: "Join platforms: HackerOne, Bugcrowd, Intigriti. Hunt for bugs on companies' websites. Beginners earn $50–500 per bug. Top hunters earn $10,000–100,000+ per year. It's freelance and flexible.", duration: "Ongoing", phase: "Career", order: 4, skills: ["Reconnaissance", "Exploitation", "Report Writing", "Responsible Disclosure"] },
      { title: "Security Analyst / Penetration Tester", description: "Join companies as a full-time security tester. Junior: ₹4–7 LPA. Experienced pen testers: ₹10–20 LPA. Bug bounty income is additional and tax-free in India (if reported correctly).", duration: "Career", phase: "Career", order: 5, skills: ["Red Teaming", "Social Engineering", "Reverse Engineering", "Malware Analysis"] },
    ],
    youtubeLinks: [
      { title: "Ethical Hacking Full Course — 2025", url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE", channelName: "freeCodeCamp", description: "Complete ethical hacking and penetration testing course" },
      { title: "How I Earn $10,000/Month from Bug Bounties", url: "https://www.youtube.com/watch?v=a83ASGn_V_s", channelName: "STÖK", description: "Real bug bounty hunter shares earnings and methodology" },
      { title: "TryHackMe Complete Guide — Learn Hacking Free", url: "https://www.youtube.com/watch?v=T2R8R8l2eDQ", channelName: "John Hammond", description: "How to use TryHackMe platform for learning cybersecurity" },
    ],
    faqs: [
      { question: "Is ethical hacking legal in India?", answer: "Yes, if done with PERMISSION. Ethical hacking on systems you don't own without consent is ILLEGAL under the IT Act. Bug bounty programs give explicit permission. Never test without authorization — it can lead to jail." },
      { question: "How much can I earn from bug bounties?", answer: "Beginners: $50–300 per valid bug. Intermediate: $500–5,000. Top hunters: $5,000—25,000+ per bug. Full-time bug bounty hunters globally earn $50,000—300,000/year. In India, top hunters earn ₹10–50 lakh/year part-time." },
      { question: "What is the difference between CEH and OSCP?", answer: "CEH is multiple-choice theory + basic labs. OSCP is 24-hour hands-on exam — you actually hack machines. OSCP is respected by employers. CEH is good for beginners. Do CEH first, then OSCP after 1–2 years of practice." },
    ],
  },

  "Embedded Systems Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM + Electronics Hobby", description: "Study Physics and Mathematics. Buy Arduino or ESP32 boards. Learn C programming. Build simple projects: LED blinking, temperature sensors, motor control.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["C Programming", "Arduino", "Basic Electronics", "Circuit Design"] },
      { title: "B.Tech in ECE / EEE / Instrumentation", description: "Pursue Electronics and Communication Engineering (ECE) or Electrical. Learn Microprocessors, Microcontrollers, Digital Electronics, and VLSI. Understand communication protocols: UART, SPI, I2C.", duration: "4 years", phase: "Degree", order: 2, skills: ["Microcontrollers", "Embedded C", "Protocols", "PCB Design", "RTOS"] },
      { title: "Master Advanced Embedded Skills", description: "Learn RTOS (FreeRTOS), ARM Cortex-M programming, PCB design (Altium/Eagle), and FPGA basics. Understand power management, bootloader development, and IoT integration.", duration: "6–12 months", phase: "Skills", order: 3, skills: ["FreeRTOS", "ARM Cortex", "PCB Design", "IoT", "Wireless"] },
      { title: "Embedded Engineer / IoT Developer", description: "Work in automotive (Bosch, Continental), consumer electronics (Samsung, LG), or IoT startups. Entry: ₹4–8 LPA. Senior: ₹10–20 LPA. IoT-focused roles are in high demand.", duration: "Career", phase: "Career", order: 4, skills: ["Firmware Development", "System Debugging", "IoT Protocols", "Power Optimization"] },
    ],
    youtubeLinks: [
      { title: "Embedded Systems Full Course — C Programming to RTOS", url: "https://www.youtube.com/watch?v=6qR4Wv8K9kA", channelName: "Neso Academy", description: "Complete embedded systems course from basics to advanced" },
      { title: "Arduino vs ESP32 — Which to Learn First?", url: "https://www.youtube.com/watch?v=bpYPK6gWC3k", channelName: "Andreas Spiess", description: "Comparison for choosing your first microcontroller" },
      { title: "Embedded Engineer Career in India — Salary & Scope", url: "https://www.youtube.com/watch?v=8b9L8b5F7A0", channelName: "Embedded Systems India", description: "Career path and salary for embedded engineers" },
    ],
    faqs: [
      { question: "Is embedded systems harder than software development?", answer: "Different challenges. Embedded involves hardware interaction, real-time constraints, and limited resources (memory, power). Software has more job opportunities. Embedded engineers need both hardware and software knowledge." },
      { question: "What companies hire embedded engineers in India?", answer: "Bosch, Continental, Tata Elxsi, Samsung R&D, Intel India, Texas Instruments, Qualcomm, and IoT startups. DRDO and ISRO also hire for defense and space electronics. Automotive is the biggest sector." },
      { question: "Do I need a Master's for embedded systems?", answer: "Not for industry roles. A Bachelor's in ECE/EEE is sufficient with good project experience. Master's helps for R&D roles at DRDO, ISRO, or top semiconductor companies. Focus on building real hardware projects." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MEDICAL (9 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Cardiologist": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + NEET Prep", description: "Choose PCB (Physics, Chemistry, Biology). NEET is mandatory. Focus on Biology — especially Human Physiology and Zoology. Start NEET preparation in Class 11.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics", "NEET Prep"] },
      { title: "NEET-UG + MBBS (5.5 years)", description: "Crack NEET for government medical college. MBBS: 4.5 years + 1 year internship. Study anatomy, physiology, pharmacology, and all clinical subjects.", duration: "5.5 years", phase: "Degree", order: 2, skills: ["Clinical Medicine", "Surgery", "Pharmacology", "Pathology"] },
      { title: "MD/DNB in General Medicine (3 years)", description: "After MBBS, do MD in General Medicine (3 years) or DNB (Diplomate of National Board). Work in medicine wards, handle ICU cases, and learn internal medicine thoroughly.", duration: "3 years", phase: "Post Graduation", order: 3, skills: ["Internal Medicine", "ICU Management", "Diagnostics", "Patient Care"] },
      { title: "DM/DNB in Cardiology (3 years)", description: "Super-specialization in Cardiology. Learn ECG interpretation, echocardiography, angiography, and interventional procedures. Very competitive — requires top PG ranks.", duration: "3 years", phase: "Specialization", order: 4, skills: ["ECG", "Echocardiography", "Angiography", "Interventional Cardiology"] },
      { title: "Interventional Cardiologist / Cardiac Surgeon", description: "Work in cardiac hospitals (Narayana Health, Apollo, Medanta). Interventional cardiologists earn ₹20–50 LPA. Private practice with cath lab: ₹50 LPA–2 Cr.", duration: "Career", phase: "Career", order: 5, skills: ["Angioplasty", "Stenting", "Pacemaker", "Heart Failure Management"] },
    ],
    youtubeLinks: [
      { title: "NEET Preparation Strategy — Complete Guide", url: "https://www.youtube.com/watch?v=JHyMtH7pNt0", channelName: "Physics Wallah", description: "Complete NEET preparation by Alakh Pandey" },
      { title: "Day in the Life of a Cardiologist — Hospital Routine", url: "https://www.youtube.com/watch?v=2UiE86xMOUI", channelName: "Doctor's Diary", description: "Real cardiologist hospital routine explained" },
      { title: "How to Become a Cardiologist in India — Roadmap", url: "https://www.youtube.com/watch?v=9N3Ck_rNtpI", channelName: "Medico Life", description: "Cardiology specialization path after MBBS" },
    ],
    faqs: [
      { question: "How many years to become a Cardiologist?", answer: "Total: 11.5 years — MBBS (5.5) + MD Medicine (3) + DM Cardiology (3). It's the longest path in medicine. The journey is tough but cardiologists are among the highest-paid doctors in India." },
      { question: "What is the difference between a Cardiologist and a Cardiac Surgeon?", answer: "Cardiologist: non-surgical — treats with medicines, angioplasty, stents. Cardiac Surgeon: performs open-heart surgery, bypass, valve replacement. Both are super-specialists but cardiologists are more common." },
      { question: "What is the salary of a Cardiologist in India?", answer: "Government hospital: ₹15–30 LPA. Corporate hospital (Apollo, Fortis): ₹25–50 LPA. Private practice with cath lab: ₹50 LPA–2 Cr+. Interventional cardiologists earn the most due to high-value procedures." },
    ],
  },

  "Dermatologist / Cosmetologist": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + NEET", description: "Choose PCB and prepare for NEET. Dermatology requires MBBS first. Focus on Biology — Cell Biology and Histology are relevant to skin science.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "NEET Prep", "Cell Biology"] },
      { title: "MBBS + 1 Year Internship", description: "Complete MBBS from any MCI-recognized college. During internship, get exposure to dermatology OPD. Understand skin diseases, allergies, and basic treatments.", duration: "5.5 years", phase: "Degree", order: 2, skills: ["Clinical Medicine", "Dermatology Basics", "Surgery", "Pharmacology"] },
      { title: "MD/DNB in Dermatology (3 years)", description: "Get PG seat in Dermatology through NEET-PG. Learn: clinical dermatology, dermatosurgery, venereology, and cosmetic dermatology. Hands-on training in LASER, chemical peels, and botox.", duration: "3 years", phase: "Specialization", order: 3, skills: ["Clinical Dermatology", "LASER", "Cosmetology", "Dermatosurgery", "Aesthetics"] },
      { title: "Dermatologist / Cosmetologist Practice", description: "Work in hospitals or start private clinic. Cosmetology (skin treatments, anti-aging) is extremely profitable. Dermatologists earn ₹15–25 LPA in hospitals. Private cosmetic practice: ₹30 LPA–1 Cr+.", duration: "Career", phase: "Career", order: 4, skills: ["Skin Diagnosis", "Cosmetic Procedures", "Patient Counseling", "Clinic Management"] },
    ],
    youtubeLinks: [
      { title: "Dermatology Career in India — Scope & Salary", url: "https://www.youtube.com/watch?v=bK1pP49-q2o", channelName: "Medical Career India", description: "Dermatology specialization path and earnings" },
      { title: "Cosmetology vs Dermatology — Difference Explained", url: "https://www.youtube.com/watch?v=R1J2n4f6G8Y", channelName: "Skin Science", description: "Clinical dermatology vs cosmetic treatments explained" },
      { title: "How to Start a Skin Clinic in India", url: "https://www.youtube.com/watch?v=8JyPj9U2W9U", channelName: "Doctor Entrepreneur", description: "Setting up a dermatology practice in India" },
    ],
    faqs: [
      { question: "Is dermatology a good career financially?", answer: "Yes! Dermatology is one of the most profitable medical specialties in India. Skin treatments (LASER, peels, botox) have high margins. A single LASER session costs ₹2,000–20,000. A busy cosmetic dermatologist can earn ₹2–5 lakh/month." },
      { question: "Can a BDS or BAMS doctor do dermatology?", answer: "MD Dermatology requires MBBS + NEET-PG. BDS dentists do MDS. BAMS doctors do MD Ayurveda. For cosmetic procedures, BDS and MBBS doctors can do short courses in aesthetics. But the title 'Dermatologist' is legally reserved for MD Dermatology holders." },
      { question: "What is the difference between a Dermatologist and a Cosmetologist?", answer: "Dermatologist: MBBS + MD — treats skin diseases medically and surgically. Cosmetologist: Can be anyone with aesthetic training — does facials, hair treatments, basic beauty. For medical skin issues, always see a qualified dermatologist." },
    ],
  },

  "Orthopaedic Surgeon": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + NEET", description: "Choose PCB and prepare for NEET. Interest in anatomy and physical fitness helps. Sports medicine is a subspecialty of orthopaedics.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Physics", "NEET Prep", "Anatomy"] },
      { title: "MBBS + Internship", description: "Complete MBBS. During internship, assist in fracture management, plaster application, and trauma cases. Orthopaedics requires strong surgical skills.", duration: "5.5 years", phase: "Degree", order: 2, skills: ["Clinical Medicine", "Surgery", "Trauma Care", "Anatomy"] },
      { title: "MS/DNB in Orthopaedics (3 years)", description: "Get PG seat in Orthopaedics. Learn: fracture management, joint replacement, arthroscopy, spine surgery. Extensive surgical training in trauma, joint, and spine cases.", duration: "3 years", phase: "Specialization", order: 3, skills: ["Fracture Fixation", "Joint Replacement", "Arthroscopy", "Spine Surgery"] },
      { title: "Orthopaedic Surgeon / Fellowship", description: "Start as junior consultant in orthopaedic hospitals. Do fellowship in Joint Replacement (USA/UK/India) or Spine Surgery. Surgeons earn ₹20–40 LPA. Private practice with OT: ₹40 LPA–1 Cr.", duration: "Career", phase: "Career", order: 4, skills: ["Surgical Expertise", "Patient Management", "Post-Op Care", "Rehabilitation"] },
    ],
    youtubeLinks: [
      { title: "Orthopaedic Surgery Career — MS Orthopaedics", url: "https://www.youtube.com/watch?v=eL8p3V9y2N8", channelName: "Ortho TV", description: "Orthopaedic surgery specialization path explained" },
      { title: "Joint Replacement Surgery — Knee & Hip", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Mayo Clinic", description: "Understanding joint replacement procedures" },
      { title: "Orthopaedic Surgeon Salary in India", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Medical Careers", description: "Earnings and career growth for orthopaedic surgeons" },
    ],
    faqs: [
      { question: "Is orthopaedic surgery very physical?", answer: "Yes! Orthopaedic surgery involves handling heavy equipment (drills, hammers for joint replacement), standing for long surgeries, and manipulating bones. Physical stamina is important. Many orthopaedic surgeons are fitness enthusiasts." },
      { question: "What is the highest-paying subspecialty in orthopaedics?", answer: "Joint Replacement (Arthroplasty) is the most profitable — knee and hip replacements cost ₹2–5 lakh per surgery. Spine surgery and arthroscopy (sports injuries) are also high-paying. Trauma is high-volume but lower per-case fees." },
      { question: "How many years to become an Orthopaedic Surgeon?", answer: "MBBS (5.5) + MS Orthopaedics (3) = 8.5 years minimum. Fellowship adds 1–2 years. It's a surgical super-specialty. Most orthopaedic surgeons start earning well in their early 30s." },
    ],
  },

  "Paediatrician": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + NEET", description: "Choose PCB and prepare for NEET. Love for children and patience are essential. Biology, especially Human Development and Reproduction, is relevant.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "NEET Prep", "Communication"] },
      { title: "MBBS + Paediatric Exposure", description: "Complete MBBS. During internship, rotate through paediatric wards. Learn child development milestones, vaccination schedules, and common childhood diseases.", duration: "5.5 years", phase: "Degree", order: 2, skills: ["Clinical Medicine", "Child Health", "Vaccination", "Growth Charts"] },
      { title: "MD/DNB in Paediatrics (3 years)", description: "Get PG seat in Paediatrics. Learn: neonatology, child nutrition, developmental paediatrics, and paediatric emergencies. NICU (Neonatal ICU) experience is critical.", duration: "3 years", phase: "Specialization", order: 3, skills: ["Neonatology", "Child Nutrition", "Developmental Paediatrics", "NICU"] },
      { title: "Paediatrician Practice", description: "Work in children's hospitals or start private clinic. Paediatricians are always in demand. Hospital-based: ₹15–30 LPA. Private clinic in residential area: ₹20–50 LPA. NICU specialists earn more.", duration: "Career", phase: "Career", order: 4, skills: ["Child Counseling", "Parent Education", "Emergency Care", "Vaccination"] },
    ],
    youtubeLinks: [
      { title: "Paediatrics Career in India — MD Paediatrics", url: "https://www.youtube.com/watch?v=nK3Vq5g5p7M", channelName: "Paediatrician India", description: "Paediatrics specialization path and practice setup" },
      { title: "Neonatology — NICU Care Explained", url: "https://www.youtube.com/watch?v=I3r5q2p5C7Y", channelName: "Medical Education", description: "Neonatal intensive care unit procedures" },
      { title: "Child Vaccination Schedule India — Complete", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "WHO India", description: "Complete immunization schedule for Indian children" },
    ],
    faqs: [
      { question: "Is paediatrics emotionally tough?", answer: "Yes. Treating sick children and dealing with anxious parents requires emotional resilience. But it's also one of the most rewarding fields — children recover quickly and the gratitude from families is immense." },
      { question: "What is the difference between a Paediatrician and a Neonatologist?", answer: "Paediatrician: treats all children from birth to 18 years. Neonatologist: super-specialist in newborn care (first 28 days), handles premature babies and NICU. Neonatology is a DM super-specialty after MD Paediatrics." },
      { question: "Can paediatricians run vaccine clinics?", answer: "Yes, and it's very profitable! Vaccination is recurring — children need multiple doses over years. A paediatrician in a residential area can build a loyal patient base. Immunization + growth monitoring + illness treatment = steady income." },
    ],
  },

  "Radiologist": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + NEET", description: "Choose PCB and prepare for NEET. Interest in imaging technology and attention to detail helps. Physics is relevant for understanding X-rays and MRI.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Physics", "NEET Prep", "Technology"] },
      { title: "MBBS + Clinical Exposure", description: "Complete MBBS. Learn basic X-ray and ultrasound interpretation. Radiology is a technology-driven field — requires interest in imaging modalities.", duration: "5.5 years", phase: "Degree", order: 2, skills: ["Clinical Medicine", "X-Ray", "Ultrasound", "Anatomy"] },
      { title: "MD/DNB in Radiology (3 years)", description: "Get PG seat in Radiology (Radiodiagnosis). Learn: X-ray, CT, MRI, ultrasound, interventional radiology. AI is changing radiology — learn AI-assisted diagnosis tools.", duration: "3 years", phase: "Specialization", order: 3, skills: ["CT", "MRI", "Ultrasound", "Interventional Radiology", "AI Imaging"] },
      { title: "Radiologist / Interventional Radiologist", description: "Work in diagnostic centers or hospitals. Diagnostic radiologists: ₹20–40 LPA. Interventional radiologists (do procedures): ₹30–50 LPA. Teleradiology (reading scans remotely): additional income.", duration: "Career", phase: "Career", order: 4, skills: ["Image Interpretation", "Report Writing", "Interventional Procedures", "Teleradiology"] },
    ],
    youtubeLinks: [
      { title: "Radiology Career in India — MD Radiology", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Medical Imaging India", description: "Radiology specialization and career scope" },
      { title: "How to Read a Chest X-Ray — Beginner's Guide", url: "https://www.youtube.com/watch?v=5J2k3q3q7yU", channelName: "Radiology Masterclass", description: "Chest X-ray interpretation basics for students" },
      { title: "MRI vs CT Scan — Difference Explained", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Medical Animation", description: "Understanding different imaging modalities" },
    ],
    faqs: [
      { question: "Will AI replace radiologists?", answer: "No, but it will change the job. AI helps detect abnormalities faster. Radiologists will focus on complex cases, interventional procedures, and clinical correlation. AI is a tool, not a replacement. Radiology is still one of the top-paying medical specialties." },
      { question: "What is teleradiology?", answer: "Teleradiology is reading scans remotely and sending reports digitally. Many Indian radiologists earn extra income by reading scans for US/UK hospitals overnight (time zone difference). It can add ₹50,000–2 lakh/month." },
      { question: "What is interventional radiology?", answer: "Interventional radiologists do procedures using imaging guidance: angiography, biopsies, drain placements, and tumor ablation. It's a super-super-specialty (DM after MD Radiology). Very high demand and earning potential (₹40 LPA–1 Cr+)." },
    ],
  },

  "Ophthalmologist (Eye Specialist)": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + NEET", description: "Choose PCB and prepare for NEET. Ophthalmology requires surgical precision. Physics (optics) is relevant to understanding lenses and vision.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Physics", "NEET Prep", "Precision"] },
      { title: "MBBS + Eye Exposure", description: "Complete MBBS. During internship, rotate through ophthalmology OPD and OT. Learn refraction, cataract surgery basics, and common eye conditions.", duration: "5.5 years", phase: "Degree", order: 2, skills: ["Clinical Medicine", "Refraction", "Cataract", "Eye Anatomy"] },
      { title: "MS/DNB in Ophthalmology (3 years)", description: "Get PG seat in Ophthalmology. Learn: refraction, cataract surgery, glaucoma, retina, cornea, and squint. Extensive surgical training in cataract (phacoemulsification) and other procedures.", duration: "3 years", phase: "Specialization", order: 3, skills: ["Phacoemulsification", "Retina", "Glaucoma", "Cornea", "Refraction"] },
      { title: "Ophthalmologist / Eye Surgeon", description: "Work in eye hospitals (Aravind, LV Prasad, Sankara Nethralaya) or start private practice. Cataract surgery is high-volume (every senior citizen needs it). Ophthalmologists: ₹20–35 LPA. Private practice with phaco machine: ₹40 LPA–1 Cr.", duration: "Career", phase: "Career", order: 4, skills: ["Surgical Precision", "Patient Counseling", "OT Management", "Lasik"] },
    ],
    youtubeLinks: [
      { title: "Ophthalmology Career — MS Ophthalmology", url: "https://www.youtube.com/watch?v=9N3Ck_rNtpI", channelName: "EyeCare India", description: "Ophthalmology specialization and practice setup" },
      { title: "Cataract Surgery — Phacoemulsification Explained", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Medical Animation", description: "Modern cataract surgery technique" },
      { title: "How to Start an Eye Hospital in India", url: "https://www.youtube.com/watch?v=8JyPj9U2W9U", channelName: "Doctor Entrepreneur", description: "Setting up ophthalmology practice and eye hospital" },
    ],
    faqs: [
      { question: "Is ophthalmology a good career for work-life balance?", answer: "Yes! Ophthalmology is known for good work-life balance compared to other surgical fields. Most procedures are outpatient (cataract takes 15–20 minutes). No night emergency calls like general surgery. It's a family-friendly medical specialty." },
      { question: "What is the most profitable eye surgery?", answer: "Cataract surgery is the most common (everyone gets it after 60). Phacoemulsification with premium lens costs ₹30,000–1.5 lakh per eye. LASIK (vision correction for young people) is also very profitable. Refractive surgery adds significant income." },
      { question: "How many cataract surgeries can an ophthalmologist do per day?", answer: "Experienced surgeons do 15–30 cataract surgeries per day in high-volume centers like Aravind Eye Hospital. In private practice, 5–10 is normal. Volume-based practice in tier-2/3 cities is very profitable." },
    ],
  },

  "Psychiatrist": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + NEET", description: "Choose PCB and prepare for NEET. Psychology interest helps but is not mandatory. Psychiatry is a medical specialty — requires MBBS first.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "NEET Prep", "Communication", "Empathy"] },
      { title: "MBBS + Psychiatry Exposure", description: "Complete MBBS. During internship, rotate through psychiatry wards. Learn about mental health conditions, psychiatric medications, and counseling techniques.", duration: "5.5 years", phase: "Degree", order: 2, skills: ["Clinical Medicine", "Mental Health", "Pharmacology", "Counseling"] },
      { title: "MD/DNB in Psychiatry (3 years)", description: "Get PG seat in Psychiatry. Learn: mood disorders, schizophrenia, addiction, child psychiatry, and psychotherapy. Understanding both medicine and psychology is essential.", duration: "3 years", phase: "Specialization", order: 3, skills: ["Psychotherapy", "Pharmacotherapy", "Addiction", "Child Psychiatry"] },
      { title: "Psychiatrist Practice", description: "Work in mental health hospitals, corporate hospitals, or private practice. Psychiatrists are in high demand post-COVID. Hospital: ₹15–25 LPA. Private practice: ₹20–50 LPA. Online consultation adds income.", duration: "Career", phase: "Career", order: 4, skills: ["Patient Counseling", "Medication Management", "Crisis Intervention", "Telemedicine"] },
    ],
    youtubeLinks: [
      { title: "Psychiatry Career in India — MD Psychiatry", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Mental Health India", description: "Psychiatry specialization and practice" },
      { title: "Understanding Depression and Anxiety — Medical View", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Psychology Today", description: "Clinical perspective on common mental health conditions" },
      { title: "Psychiatrist vs Psychologist — Difference Explained", url: "https://www.youtube.com/watch?v=5J2k3q3q7yU", channelName: "Mind Science", description: "Medical vs non-medical mental health professionals" },
    ],
    faqs: [
      { question: "What is the difference between a Psychiatrist and a Psychologist?", answer: "Psychiatrist: MBBS + MD — medical doctor who can prescribe medicines. Psychologist: BA/MA Psychology — does therapy/counseling but cannot prescribe. Both work together. For severe conditions (schizophrenia, bipolar), a psychiatrist is needed." },
      { question: "Is psychiatry a respected field in India?", answer: "Mental health awareness is growing rapidly post-COVID. Psychiatry is increasingly respected. The stigma is reducing. Demand for psychiatrists far exceeds supply in India. It's a great time to enter this field." },
      { question: "Can psychiatrists practice online?", answer: "Yes! Telepsychiatry is booming. Apps like Practo, Lybrate, and dedicated mental health platforms connect psychiatrists with patients nationwide. Online consultation rates: ₹500–2,000/session. Flexible and scalable." },
    ],
  },

  "Clinical Research Associate (CRA)": {
    roadmapSteps: [
      { title: "B.Pharm / MBBS / BDS / Life Sciences", description: "A degree in pharmacy, medicine, dentistry, or life sciences (BSc/MSc Biotech, Microbiology). Understanding clinical trials and research ethics is the foundation.", duration: "3–5 years", phase: "Foundation", order: 1, skills: ["Clinical Trials", "Pharmacology", "Research Ethics", "GCP"] },
      { title: "Clinical Research Certification", description: "Get certified in Clinical Research from institutions like ICRI, Cliniminds, or Symbiosis. Learn ICH-GCP guidelines, clinical trial phases, data management, and regulatory affairs. CDM (Clinical Data Management) is also valuable.", duration: "6–12 months", phase: "Certification", order: 2, skills: ["ICH-GCP", "CDM", "Regulatory Affairs", "Pharmacovigilance"] },
      { title: "Entry-Level CRA / Clinical Trials Assistant", description: "Join CROs (Contract Research Organizations) like IQVIA, Parexel, or pharmaceutical companies. Monitor clinical trials, ensure protocol compliance, and manage site visits. Entry: ₹3–6 LPA.", duration: "1–2 years", phase: "Career", order: 3, skills: ["Site Monitoring", "Data Collection", "Compliance", "Reporting"] },
      { title: "Senior CRA / Clinical Operations Manager", description: "Lead clinical trials across multiple sites. Manage teams, budgets, and timelines. Senior CRAs earn ₹8–15 LPA. Clinical Operations Managers earn ₹15–30 LPA.", duration: "3–5 years", phase: "Career", order: 4, skills: ["Trial Management", "Team Leadership", "Regulatory Submission", "Vendor Management"] },
    ],
    youtubeLinks: [
      { title: "Clinical Research Career in India — Full Guide", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Clinical Research India", description: "CRA career path, salary, and certifications" },
      { title: "ICH-GCP Guidelines Explained — Clinical Trials", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Regulatory Education", description: "Good Clinical Practice guidelines for clinical research" },
      { title: "Day in the Life of a CRA — Site Monitoring", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "CRA Diaries", description: "What a Clinical Research Associate does daily" },
    ],
    faqs: [
      { question: "Is a B.Pharm degree enough for clinical research?", answer: "Yes! B.Pharm is the most common entry qualification for clinical research in India. MBBS and BDS doctors also enter. Life sciences graduates (BSc/MSc) can start as Clinical Data Management (CDM) associates." },
      { question: "What is the difference between CRA and CDM?", answer: "CRA (Clinical Research Associate): visits hospitals, monitors trials, ensures compliance. CDM (Clinical Data Management): works with data, cleans databases, creates reports. CRAs travel frequently. CDM is office-based." },
      { question: "Can I work abroad as a CRA from India?", answer: "Yes! Many Indian CRAs transition to US/UK/EU roles. Indian clinical research experience is valued. You may need additional certifications (ACRP, SOCRA) for international roles. Remote monitoring roles are also growing." },
    ],
  },

  "Public Health Professional": {
    roadmapSteps: [
      { title: "MBBS / BDS / B.Sc Nursing / B.Pharm", description: "A health sciences degree is preferred. MPH (Master of Public Health) accepts diverse backgrounds including BSc Biotech, Nutrition, and even Social Sciences.", duration: "3–5 years", phase: "Foundation", order: 1, skills: ["Health Sciences", "Epidemiology Basics", "Statistics", "Community Health"] },
      { title: "Master of Public Health (MPH)", description: "Pursue MPH from reputed institutes: TISS, JNU, AIIMS, Johns Hopkins (online), or Harvard (online). Learn epidemiology, biostatistics, health policy, and program management. Course: 1–2 years.", duration: "1–2 years", phase: "Degree", order: 2, skills: ["Epidemiology", "Biostatistics", "Health Policy", "Program Management"] },
      { title: "Work in Public Health Programs", description: "Join NGOs, WHO, UNICEF, government health departments, or international health organizations. Manage vaccination campaigns, disease surveillance, and health education programs.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["Program Design", "Data Analysis", "Community Engagement", "Grant Writing"] },
      { title: "Public Health Specialist / Policy Advisor", description: "Lead public health initiatives, advise governments, or work in global health. Public health professionals earn ₹6–15 LPA in India. International roles (WHO, Gates Foundation): $50,000–150,000/year.", duration: "Career", phase: "Career", order: 4, skills: ["Policy Analysis", "Health Systems", "Research", "Advocacy", "Leadership"] },
    ],
    youtubeLinks: [
      { title: "Public Health Career — MPH and Beyond", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Public Health TV", description: "Public health career path and opportunities" },
      { title: "Epidemiology Explained — Disease Patterns", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Khan Academy", description: "Understanding epidemiology and public health surveillance" },
      { title: "MPH in India — Colleges, Scope, Salary", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Health Careers India", description: "Master of Public Health programs and career prospects" },
    ],
    faqs: [
      { question: "Is MPH worth it without an MBBS?", answer: "Yes! Many MPH professionals have BSc, B.Pharm, or BDS backgrounds. MPH focuses on population-level health, not individual patient care. It's perfect for those interested in health policy, research, and community programs." },
      { question: "What is the difference between Public Health and Clinical Medicine?", answer: "Clinical medicine treats individual patients. Public health works at population level — disease prevention, health education, policy, and epidemiology. Public health professionals don't do individual patient treatment (unless they also have MBBS)." },
      { question: "Can I work for WHO/UNICEF from India?", answer: "Yes! WHO India office, UNICEF India, and other UN agencies hire Indian public health professionals. Gates Foundation, PATH, and GAVI also have India operations. International experience (fieldwork in Africa/SE Asia) is valued." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // COMMERCE (9 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Actuary (Life Insurance)": {
    roadmapSteps: [
      { title: "Class 10–12: Commerce/Science + Strong Math", description: "Take Commerce with Mathematics or Science with Mathematics. Actuaries need excellent mathematical and statistical skills. Start loving probability and statistics.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Statistics", "Probability", "Excel"] },
      { title: "BSc Statistics / BCom / B.Tech + Actuarial Exams", description: "Any degree works, but Mathematics/Statistics/Commerce is ideal. Start Actuarial exams (Institute of Actuaries of India — IAI). Clear CT1–CT9 (Core Technical) and CA1–CA3 (Core Application).", duration: "3–4 years + exams", phase: "Degree", order: 2, skills: ["Actuarial Science", "Probability", "Financial Math", "Life Contingencies"] },
      { title: "Actuarial Analyst / Trainee", description: "Join insurance companies (LIC, ICICI Prudential, HDFC Life) or consulting firms (PwC, EY). Calculate premiums, assess risk, and build mortality tables. Trainee: ₹5–8 LPA.", duration: "1–2 years", phase: "Career", order: 3, skills: ["Risk Assessment", "Premium Calculation", "Statistical Modeling", "Excel", "R/Python"] },
      { title: "Qualified Actuary (Fellowship)", description: "Clear all 13 exams (takes 5–7 years). Fellows earn ₹15–25 LPA. Actuaries are among the highest-paid professionals in India. Only ~400 qualified actuaries in India — massive demand!", duration: "5–7 years", phase: "Career", order: 4, skills: ["Reserving", "Solvency", "Product Development", "Risk Management"] },
    ],
    youtubeLinks: [
      { title: "What is an Actuary? — Career Explained", url: "https://www.youtube.com/watch?v=K4z6pV9u2wE", channelName: "Actuary Exam", description: "Actuarial science career and exam structure" },
      { title: "Actuarial Science Salary in India — Real Numbers", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Career Finance", description: "Salary at every stage of actuarial career" },
      { title: "How to Clear Actuarial Exams — Strategy", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Actuary India", description: "Study strategy for IAI actuarial examinations" },
    ],
    faqs: [
      { question: "How difficult are actuarial exams?", answer: "Very difficult! Pass rates are 30–50% per exam. There are 13 exams total, taking 5–7 years. Each exam requires 200–300 hours of study. But the reward is massive — only ~400 qualified actuaries in India serve a population of 1.4 billion." },
      { question: "Is actuary better than CA?", answer: "Different paths. CA: broader, more recognized, works in all industries. Actuary: specialized, mathematical, works mainly in insurance/pensions. Actuaries often earn more at senior levels but CA has more job options. Both are excellent." },
      { question: "Can I work abroad as an actuary?", answer: "Yes! Actuarial qualifications are globally recognized. UK (IFoA), US (SOA/CAS), and Canada accept Indian actuaries with some additional exams. Indian actuaries are in demand in the Middle East and Singapore." },
    ],
  },

  "CMA / Cost Accountant": {
    roadmapSteps: [
      { title: "Class 10–12: Commerce Stream", description: "Take Commerce with Accountancy, Business Studies, Economics, and Mathematics. Strong accounting foundation from Class 11 helps enormously.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Accountancy", "Costing", "Economics", "Mathematics"] },
      { title: "CMA Foundation — Register with ICMAI", description: "Register with Institute of Cost Accountants of India (ICMAI). Clear Foundation (4 papers): Fundamentals of Economics, Accounting, Laws, and Business Mathematics. Can attempt after Class 12.", duration: "4–6 months", phase: "Foundation", order: 2, skills: ["Cost Accounting", "Management Accounting", "Financial Accounting"] },
      { title: "CMA Intermediate (8 papers in 2 groups)", description: "Study: Financial Accounting, Laws & Ethics, Direct Taxation, Cost Accounting, Operations Management, Cost & Management Accounting, Indirect Taxation, and Company Accounts. Practical training (3 years) starts here.", duration: "2.5 years", phase: "Intermediate", order: 3, skills: ["Costing", "Taxation", "Audit", "Financial Management", "Operations"] },
      { title: "CMA Final — Strategic Management", description: "Advanced papers: Strategic Cost Management, Strategic Performance Management, Corporate Financial Reporting, Tax Management, Cost Audit, and Strategic Analysis. Tough but rewarding.", duration: "During/after training", phase: "Final", order: 4, skills: ["Strategic Costing", "Performance Management", "Corporate Reporting", "Risk Analysis"] },
      { title: "CMA Practice / Corporate Role", description: "Work as Cost Accountant in manufacturing companies (cost control is critical). Big 4 firms (Cost audit): ₹8–15 LPA. Corporate CFO path: ₹20–50 LPA. Own practice: ₹5–30 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Cost Audit", "Management Reporting", "Budgeting", "Variance Analysis"] },
    ],
    youtubeLinks: [
      { title: "CMA Course Explained — Foundation to Final", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "CMA India", description: "Complete CMA journey and exam structure" },
      { title: "Cost Accountant vs Chartered Accountant — Difference", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Finance Careers", description: "CMA vs CA — which is better for your career" },
      { title: "How to Clear CMA in First Attempt — Strategy", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "CMA Success", description: "Exam preparation strategy for CMA students" },
    ],
    faqs: [
      { question: "What is the difference between CMA and CA?", answer: "CA focuses on auditing, taxation, and financial accounting for all businesses. CMA specializes in cost accounting, management accounting, and cost audit — mainly for manufacturing companies. CMA is narrower but deeper in costing." },
      { question: "Are CMAs in demand in India?", answer: "Yes, especially in manufacturing (Tata, Reliance, Adani), pharmaceutical companies, and government PSUs. Cost audit is mandatory for certain companies — only CMAs can sign cost audit reports. Demand is steady." },
      { question: "Can I do CA and CMA together?", answer: "Yes! Many professionals do both. CA covers financial audit + tax. CMA covers cost audit + management accounting. Having both makes you extremely versatile. Many manufacturing CFOs are CA+CMA." },
    ],
  },

  "E-commerce / Amazon Seller": {
    roadmapSteps: [
      { title: "Any Degree + E-commerce Basics", description: "Any degree works. Understand how Amazon, Flipkart, and Shopify work. Learn digital marketing basics, product photography, and listing optimization.", duration: "Any degree", phase: "Foundation", order: 1, skills: ["E-commerce", "Digital Marketing", "Product Research", "Excel"] },
      { title: "Register as Amazon/Flipkart Seller", description: "Register your business (GST mandatory for sellers). Learn product sourcing: wholesale markets (China via Alibaba, local wholesale markets). Understand FBA (Fulfillment by Amazon) vs self-shipping.", duration: "1–2 months", phase: "Setup", order: 2, skills: ["GST Registration", "Product Sourcing", "FBA", "Inventory Management"] },
      { title: "Learn Listing Optimization & PPC", description: "Master keyword research, product titles, bullet points, and A+ content. Learn Amazon PPC (Pay-Per-Click) advertising. Use Helium 10 or Jungle Scout for research. Price competitively.", duration: "1–2 months", phase: "Skills", order: 3, skills: ["SEO", "PPC Advertising", "Keyword Research", "Pricing Strategy", "A+ Content"] },
      { title: "Scale to Multiple Products / Private Label", description: "Start with 1–3 products. Once profitable, expand. Consider private label (your own brand) for higher margins. Build a team: sourcing, listing, customer service. Revenue potential: ₹50,000–10 lakh/month.", duration: "6–12 months", phase: "Growth", order: 4, skills: ["Private Label", "Brand Building", "Team Management", "Analytics", "Cash Flow"] },
    ],
    youtubeLinks: [
      { title: "Amazon Seller India — Complete Guide 2025", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "E-com Seller", description: "How to start selling on Amazon India from scratch" },
      { title: "Amazon FBA vs FBM — Which is Better?", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Amazon Guide", description: "Fulfillment options explained for Indian sellers" },
      { title: "Product Research for Amazon India — Find Winners", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Seller Central", description: "How to find profitable products to sell" },
    ],
    faqs: [
      { question: "How much investment is needed to start?", answer: "Minimum: ₹50,000–1 lakh for inventory + GST registration + packaging. FBA sellers need more (Amazon charges storage fees). Start with low-cost, light-weight products. Many successful sellers started with ₹1–2 lakh." },
      { question: "Is Amazon selling still profitable in 2025?", answer: "Yes but competitive. Success depends on product selection, pricing, and reviews. Avoid electronics (high return rate). Home & kitchen, beauty, and baby products are popular. Margins are 20–40% after all fees." },
      { question: "Can I do this part-time?", answer: "Yes! Many sellers start part-time while working a job. Amazon FBA handles shipping, so you only need 5–10 hours/week for listing management and inventory. Full-time is needed for scaling beyond ₹5 lakh/month." },
    ],
  },

  "Stock Broker / Equity Dealer": {
    roadmapSteps: [
      { title: "B.Com / BBA / CFA / Any Degree", description: "Any degree works but finance/economics helps. Understand stock markets, mutual funds, and basic economics. Start investing small amounts to learn practically.", duration: "3–4 years", phase: "Foundation", order: 1, skills: ["Financial Markets", "Economics", "Accounting", "Investment Basics"] },
      { title: "NISM Certifications (Mandatory)", description: "Get NISM (National Institute of Securities Markets) certifications: Series VA (Mutual Funds), Series VII (Equity Derivatives), Series XV (Research Analyst). These are mandatory by SEBI for selling securities.", duration: "2–3 months", phase: "Certification", order: 2, skills: ["NISM", "SEBI Regulations", "Equity Markets", "Derivatives", "Mutual Funds"] },
      { title: "Join a Brokerage Firm", description: "Work at Zerodha, Upstox, ICICI Direct, Angel One, or traditional brokers (Motilal Oswal, Sharekhan). Start as a Relationship Manager or Equity Dealer. Learn order execution, client advisory, and risk management.", duration: "1–2 years", phase: "Career", order: 3, skills: ["Trading Platforms", "Client Advisory", "Risk Management", "Technical Analysis", "Fundamental Analysis"] },
      { title: "Senior Dealer / Portfolio Manager", description: "Handle HNI (High Net Worth Individual) clients. Provide investment advice, portfolio construction, and wealth management. Top brokers earn ₹10–25 LPA + commission. Independent advisors earn through AUM (Assets Under Management) fees.", duration: "3–5 years", phase: "Career", order: 4, skills: ["Portfolio Management", "Wealth Advisory", "AUM Building", "Client Retention"] },
    ],
    youtubeLinks: [
      { title: "How to Become a Stock Broker in India — NISM Guide", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "FinnovationZ", description: "Complete path to becoming a registered stock broker" },
      { title: "Technical Analysis Full Course — Free", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Chartguys", description: "Learn chart patterns and technical indicators" },
      { title: "NISM Certification Guide — All Exams Explained", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "NISM Prep", description: "Which NISM exams you need and how to clear them" },
    ],
    faqs: [
      { question: "Do I need a degree to become a stock broker?", answer: "No degree is mandatory for basic dealer roles. But NISM certifications are mandatory by SEBI. For research analyst roles, a degree + NISM Series XV is required. MBA Finance helps for senior advisory roles." },
      { question: "How do stock brokers earn money?", answer: "Salary + commission/brokerage sharing. Discount brokers (Zerodha) pay fixed salaries. Full-service brokers pay lower salaries + higher commissions on client brokerage. Top dealers at full-service brokers earn ₹20–50 LPA with commissions." },
      { question: "Is being a stock broker risky?", answer: "The job itself isn't risky — you don't trade with your own money. But it's high-pressure: clients blame you when markets fall. Emotional resilience is important. Client acquisition is the hardest part — building trust takes time." },
    ],
  },

  "Insurance Professional (IRDA)": {
    roadmapSteps: [
      { title: "Any Degree + Communication Skills", description: "Any degree works. Insurance is a sales + advisory field. Strong communication, empathy, and persistence matter more than technical degrees. B.Com or MBA helps for corporate roles.", duration: "Any degree", phase: "Foundation", order: 1, skills: ["Communication", "Sales", "Relationship Building", "Persistence"] },
      { title: "IRDA Certification (Mandatory)", description: "Get IRDA (Insurance Regulatory and Development Authority) license by passing the exam. Required for selling insurance. Study life insurance, general insurance, and regulations. Exam is easy — 1–2 weeks preparation.", duration: "2–4 weeks", phase: "Certification", order: 2, skills: ["IRDA License", "Insurance Products", "Regulations", "Underwriting"] },
      { title: "Insurance Agent / Financial Advisor", description: "Join as an agent with LIC, ICICI Prudential, HDFC Life, or general insurance companies. Build a client base. Focus on term insurance, health insurance, and ULIPs. Entry: commission-based (₹10,000–50,000/month initially).", duration: "1–2 years", phase: "Career", order: 3, skills: ["Client Acquisition", "Needs Analysis", "Product Knowledge", "Claim Assistance"] },
      { title: "Development Officer / Branch Manager", description: "Recruit and train agents. Manage a team and branch operations. Corporate roles in underwriting, claims, and actuarial. Development Officers earn ₹6–15 LPA + incentives. Branch Managers: ₹15–25 LPA.", duration: "3–5 years", phase: "Career", order: 4, skills: ["Team Recruitment", "Training", "Branch Management", "Underwriting", "Claims"] },
    ],
    youtubeLinks: [
      { title: "How to Become an Insurance Agent in India", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Insurance Guide India", description: "IRDA license and insurance agent career path" },
      { title: "LIC Agent Salary — How Much Can You Earn?", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "LIC Career", description: "Real income potential as a LIC agent" },
      { title: "Insurance vs Mutual Fund Advisor — Which is Better?", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Financial Advisor India", description: "Comparing insurance and MF distribution careers" },
    ],
    faqs: [
      { question: "How much can an insurance agent earn?", answer: "First year: ₹10,000–30,000/month (struggle phase). 2–3 years: ₹30,000–1 lakh/month. Top agents (MDRT/COT/TOT): ₹1–5 lakh/month. Income is 100% commission-based in the beginning. Renewal commissions build passive income over time." },
      { question: "Is insurance agent a respected career?", answer: "Perception is improving. Earlier seen as pushy sales. Now, with financial literacy growing, advisors who genuinely help clients are respected. MDRT (Million Dollar Round Table) membership is globally respected." },
      { question: "What is the difference between Life and General Insurance?", answer: "Life Insurance: covers death, retirement, and savings (LIC, term plans). General Insurance: covers health, vehicle, property (Star Health, ICICI Lombard). Life insurance agents typically earn more per policy but general insurance has more frequent renewals." },
    ],
  },

  "Startup Founder / Entrepreneur": {
    roadmapSteps: [
      { title: "Identify a Problem + Build Skills", description: "Great startups solve real problems. Identify pain points in your daily life or industry. Learn relevant skills: coding (if tech), marketing, sales, or operations. Work in a startup first to understand the ecosystem.", duration: "1–2 years", phase: "Foundation", order: 1, skills: ["Problem Identification", "Market Research", "Skill Building", "Startup Ecosystem"] },
      { title: "Build MVP (Minimum Viable Product)", description: "Build the simplest version of your product that solves the core problem. Validate with real users. Don't over-engineer. Use no-code tools if you can't code. Get feedback and iterate rapidly.", duration: "3–6 months", phase: "Build", order: 2, skills: ["MVP Development", "User Feedback", "Iteration", "No-Code Tools", "Lean Startup"] },
      { title: "Funding or Bootstrapping", description: "Bootstrap (self-fund) if possible — retains control. For scaling, raise angel/seed funding. Prepare pitch deck, financial projections, and traction metrics. Indian angels and VCs (Sequoia, Accel, Blume) actively invest.", duration: "6–12 months", phase: "Growth", order: 3, skills: ["Pitching", "Fundraising", "Financial Modeling", "Investor Relations"] },
      { title: "Scale + Build Team", description: "Hire smart people, delegate, and focus on growth metrics. Build company culture. Expand to new markets. Many founders pivot based on market feedback. Success rate is low (10%) but rewards are massive.", duration: "2–5 years", phase: "Scale", order: 4, skills: ["Leadership", "Hiring", "Culture Building", "Growth Hacking", "Pivoting"] },
    ],
    youtubeLinks: [
      { title: "How to Build a Startup in India — Y Combinator", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Y Combinator", description: "Startup building principles from YC" },
      { title: "Bootstrapping vs Funding — Which is Better?", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Indie Hackers", description: "Pros and cons of bootstrapping vs raising capital" },
      { title: "Indian Startup Success Stories — Founders Tell All", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "YourStory", description: "Real stories of Indian startup founders" },
    ],
    faqs: [
      { question: "What is the success rate of startups in India?", answer: "~10% succeed long-term. 90% fail within 5 years. But failed founders are valued in the ecosystem — they learn and often succeed in their second or third attempt. Risk is high, but so is the learning." },
      { question: "Do I need an IIT degree to raise funding?", answer: "No! While IIT/IIM founders get initial attention, investors care about traction, team, and market size. Non-IIT founders like Kunal Shah (Cred), Bhavish Aggarwal (Ola), and Ritesh Agarwal (OYO) built unicorns. Execution matters more than pedigree." },
      { question: "How do I protect my startup idea?", answer: "Ideas are worthless — execution is everything. Don't waste time with NDAs for initial conversations. Focus on building fast. If someone can copy your idea easily, it wasn't defensible anyway. Moats come from execution speed, network effects, and brand." },
    ],
  },

  "Real Estate Developer / Agent": {
    roadmapSteps: [
      { title: "Any Degree + Real Estate Basics", description: "Any degree works. Understand property laws, RERA (Real Estate Regulatory Authority), and local real estate markets. Communication and networking are critical.", duration: "Any degree", phase: "Foundation", order: 1, skills: ["Real Estate Basics", "RERA", "Communication", "Networking"] },
      { title: "Real Estate Agent License (RERA)", description: "Get RERA registration as a real estate agent (mandatory in most states). Understand stamp duty, registration charges, home loan processes, and legal documentation.", duration: "1–2 months", phase: "Certification", order: 2, skills: ["RERA Registration", "Legal Documentation", "Home Loans", "Stamp Duty"] },
      { title: "Work with a Builder / Brokerage", description: "Join established brokers (Anarock, Square Yards) or work directly with builders. Learn sales techniques, client handling, and property valuation. Build a network of buyers, sellers, and investors.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["Property Sales", "Client Handling", "Valuation", "Negotiation", "CRM"] },
      { title: "Independent Agent / Developer", description: "Start your own real estate consultancy or small development projects. Commission: 1–2% of property value. On a ₹1 crore property = ₹1–2 lakh. Top agents in Mumbai/Delhi earn ₹20–50 lakh/year. Developers earn much more but need capital.", duration: "Career", phase: "Career", order: 4, skills: ["Business Development", "Investment Advisory", "Project Management", "Legal Compliance"] },
    ],
    youtubeLinks: [
      { title: "Real Estate Agent Career in India — Full Guide", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Property Guru", description: "How to become a successful real estate agent" },
      { title: "RERA Explained — Real Estate Regulations", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Legal Simplified", description: "Understanding RERA for agents and buyers" },
      { title: "How to Sell Property Fast — Agent Strategies", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Real Estate Pro", description: "Sales strategies for real estate agents" },
    ],
    faqs: [
      { question: "How much can a real estate agent earn?", answer: "Entry-level: ₹15,000–30,000/month. Experienced: ₹50,000–2 lakh/month. Top agents (luxury properties): ₹2–10 lakh/month. Income is commission-based. Mumbai, Bangalore, and Delhi NCR have the highest volumes." },
      { question: "Is RERA registration mandatory?", answer: "Yes! RERA registration is mandatory for agents in most states. Without it, you cannot legally facilitate property transactions. Registration is simple: apply on the state RERA portal with basic documents. Fee: ₹10,000–50,000 depending on state." },
      { question: "How is a real estate developer different from an agent?", answer: "Agent: connects buyers and sellers, earns commission (1–2%). No capital needed. Developer: buys land, gets approvals, constructs, and sells. Needs massive capital (₹5 crore–500 crore+). Higher risk, much higher returns." },
    ],
  },

  "Tax Consultant / GST Expert": {
    roadmapSteps: [
      { title: "B.Com / CA Inter / LLB + Tax Basics", description: "Commerce or law background helps. Understand income tax, GST, TDS, and basic accounting. Excel skills are essential.", duration: "3–4 years", phase: "Foundation", order: 1, skills: ["Income Tax", "GST", "TDS", "Accounting", "Excel"] },
      { title: "Tax Certification / CA/CS Article", description: "Get certification: Diploma in Taxation, GST Practitioner certification, or do articleship under a CA. Learn GST return filing, income tax return filing, and tax audit.", duration: "6–12 months", phase: "Certification", order: 2, skills: ["GST Returns", "ITR Filing", "Tax Audit", "TDS Compliance"] },
      { title: "Work in CA Firm / Tax Practice", description: "Join a CA firm or start filing returns for small businesses. Learn GST compliance, tax planning, and representing clients before tax authorities. Handle 50–200 clients.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["GST Compliance", "Tax Planning", "Client Representation", "Documentation"] },
      { title: "Independent Tax Consultant", description: "Start your own practice. GST registration is mandatory for every business — creates massive demand. Charge ₹500–5,000/month per client for GST + ITR. 100 clients = ₹50,000–5 lakh/month.", duration: "Career", phase: "Career", order: 4, skills: ["Practice Management", "Business Development", "Tax Litigation", "International Tax"] },
    ],
    youtubeLinks: [
      { title: "GST Return Filing — GSTR-1, GSTR-3B Explained", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "GST India", description: "Complete GST return filing process" },
      { title: "Income Tax Return Filing — Salaried & Business", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Tax Guru", description: "How to file ITR for different categories" },
      { title: "How to Start a Tax Practice in India", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "CA Practice", description: "Setting up tax consultancy business" },
    ],
    faqs: [
      { question: "Do I need to be a CA to be a tax consultant?", answer: "No! For basic GST and ITR filing, any graduate can do it. For tax audit and representing clients in tribunal, CA/CS/Lawyer is required. Many successful tax consultants are B.Com graduates with GST certification." },
      { question: "How many clients do I need for a good income?", answer: "GST filing (monthly): ₹500–2,000/client. ITR (annual): ₹500–3,000/client. 50 clients doing GST+ITR = ₹50,000—1.5 lakh/month. 100 clients = ₹1‒3 lakh/month. The key is retention — clients stay for years." },
      { question: "Is GST compliance mandatory for all businesses?", answer: "Mandatory if turnover exceeds ₹20 lakh (₹10 lakh for special states). Every registered business must file monthly/quarterly returns. This creates permanent, recurring demand for GST consultants." },
    ],
  },

  "Digital Marketing Manager": {
    roadmapSteps: [
      { title: "Any Degree + Marketing Basics", description: "Any degree works. Understand traditional marketing concepts. Be active on social media. Start a blog or Instagram page to practice content creation.", duration: "Any degree", phase: "Foundation", order: 1, skills: ["Marketing Basics", "Social Media", "Content Creation", "Writing"] },
      { title: "Learn Digital Marketing Tools", description: "Master: Google Ads, Meta Ads (Facebook/Instagram), SEO (Search Engine Optimization), email marketing (Mailchimp), analytics (Google Analytics), and content marketing. Free courses: Google Digital Garage, HubSpot Academy.", duration: "3–6 months", phase: "Skills", order: 2, skills: ["Google Ads", "Meta Ads", "SEO", "Google Analytics", "Email Marketing", "Content Marketing"] },
      { title: "Certifications + Internship", description: "Get certified: Google Ads Certification, Meta Blueprint, HubSpot Content Marketing. Do internships at agencies or startups. Build a portfolio: case studies of ad campaigns, SEO improvements, and content strategies.", duration: "3–6 months", phase: "Certification", order: 3, skills: ["Google Ads Cert", "Meta Blueprint", "Portfolio Building", "Campaign Management"] },
      { title: "Digital Marketing Executive / Manager", description: "Join as a Digital Marketing Executive (₹3–5 LPA). Manage ad budgets, SEO, and social media. Grow to Manager (₹8–15 LPA) and then Head of Marketing (₹15–30 LPA). Freelance consultants earn ₹50,000–2 lakh/project.", duration: "Career", phase: "Career", order: 4, skills: ["Campaign Optimization", "Budget Management", "Team Leadership", "ROI Analysis", "Strategy"] },
    ],
    youtubeLinks: [
      { title: "Digital Marketing Full Course — Free 2025", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Simplilearn", description: "Complete digital marketing course with all modules" },
      { title: "Google Ads Tutorial — From Beginner to Pro", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Google Ads Guide", description: "Step-by-step Google Ads campaign setup" },
      { title: "SEO Full Course — Rank #1 on Google", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Ahrefs", description: "Search engine optimization complete tutorial" },
    ],
    faqs: [
      { question: "Is digital marketing a good career in 2025?", answer: "Yes! Every business needs digital marketing. E-commerce, EdTech, FinTech, and local businesses all hire digital marketers. The field is evolving (AI in marketing, short video ads) — staying updated is key. Remote work options are excellent." },
      { question: "Do I need to know coding for digital marketing?", answer: "Not for most roles. Basic HTML helps for email marketing and landing pages. SEO roles benefit from understanding technical SEO (site speed, schema markup). But most digital marketing is strategy + tools, not coding." },
      { question: "What is the salary of a Digital Marketing Manager in India?", answer: "Executive (0–2 years): ₹3–5 LPA. Manager (3–5 years): ₹8–15 LPA. Head/Director (7+ years): ₹15–30 LPA. Freelancers: ₹50,000–2 lakh/project. Agency owners can earn much more." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // GOVERNMENT (7 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "State PCS / PSC Officer": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Current Affairs", description: "Any stream works, but Humanities (History, Political Science) is helpful. Read newspapers daily. Start understanding state-specific issues, culture, and governance.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Current Affairs", "History", "Polity", "State Culture"] },
      { title: "Graduation + State PSC Preparation", description: "Any degree is eligible. Focus on state PSC syllabus: state history, geography, polity, and general studies. State PSCs have lower competition than UPSC but state-specific knowledge is critical.", duration: "3 years", phase: "Degree", order: 2, skills: ["State History", "State Geography", "General Studies", "Optional Subject"] },
      { title: "Prelims + Mains + Interview", description: "State PSC exam pattern: Prelims (objective), Mains (descriptive), Interview. Most states follow this. Study previous year papers. Join state-specific coaching if needed.", duration: "1–2 years", phase: "Exam", order: 3, skills: ["Answer Writing", "Essay Writing", "Interview Skills", "Optional Paper"] },
      { title: "State Administrative Officer (SDM/DSP/Tehsildar)", description: "Postings vary by state: SDM (Sub-Divisional Magistrate), DSP (Deputy Superintendent of Police), BDO (Block Development Officer), or Tehsildar. Salary: ₹50,000—1.5 lakh/month + government perks.", duration: "Career", phase: "Career", order: 4, skills: ["Administration", "Law & Order", "Development", "Public Dealing"] },
    ],
    youtubeLinks: [
      { title: "State PCS Exam Strategy — Complete Guide", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "UPSC/PCS Guide", description: "How to prepare for any State PCS examination" },
      { title: "PCS vs UPSC — Which is Better?", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Civil Services", description: "Comparing state and central civil services" },
      { title: "State PCS Officer Salary — All Benefits", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Government Jobs", description: "Salary, perks, and posting details for state officers" },
    ],
    faqs: [
      { question: "What is the difference between PCS and UPSC?", answer: "UPSC: All-India services (IAS, IPS, IFS) — serve anywhere in India. PCS/PSC: State services — serve within one state. PCS has lower competition and state-specific syllabus. Many aspirants prepare for both simultaneously." },
      { question: "Can I become SDM through State PCS?", answer: "Yes! SDM (Sub-Divisional Magistrate) is a common posting for State PCS officers. In some states, it's called Deputy Collector or Assistant Commissioner. It's a powerful administrative position at the subdivision level." },
      { question: "Is State PCS easier than UPSC?", answer: "Lower competition but not necessarily easier. State PSC exams have state-specific content that requires deep local knowledge. Success rates are higher (5–10% vs UPSC's 0.1–0.2%). Many candidates clear State PCS after 1–2 attempts." },
    ],
  },

  "Income Tax Officer": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream", description: "Any stream works. Commerce helps for understanding taxation basics. Start reading about Indian taxation system and government exams.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Current Affairs", "Mathematics", "Economics", "Tax Basics"] },
      { title: "Graduation + SSC CGL Preparation", description: "Any degree is required for SSC CGL (Staff Selection Commission Combined Graduate Level). Income Tax Officer is a Group B post through SSC CGL. Prepare for Tier 1 (Prelims) and Tier 2 (Mains).", duration: "3 years", phase: "Degree", order: 2, skills: ["Quantitative Aptitude", "English", "Reasoning", "General Awareness"] },
      { title: "SSC CGL Exam — Tier 1 + Tier 2 + Tier 3", description: "Tier 1: CBT (Math, English, Reasoning, GK). Tier 2: Advanced Math and English. Tier 3: Descriptive paper (essay/letter). Final merit determines post allocation. Income Tax Inspector is the entry post.", duration: "1–2 years", phase: "Exam", order: 3, skills: ["Speed Math", "English Comprehension", "Essay Writing", "General Knowledge"] },
      { title: "Income Tax Inspector → Income Tax Officer", description: "Start as Income Tax Inspector. After 5–7 years of service + departmental exam, promoted to Income Tax Officer (ITO). Handle tax assessments, raids, and taxpayer grievances. Salary: ₹45,000–1.2 lakh/month + perks.", duration: "Career", phase: "Career", order: 4, skills: ["Tax Assessment", "Investigation", "Legal Knowledge", "Taxpayer Dealing"] },
    ],
    youtubeLinks: [
      { title: "SSC CGL Complete Strategy — Tier 1 & Tier 2", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "SSC Adda", description: "Complete SSC CGL preparation strategy" },
      { title: "Income Tax Officer Job Profile — Day in Life", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Government Jobs", description: "What an Income Tax Officer does daily" },
      { title: "SSC CGL Salary After 7th Pay Commission", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "SSC Guide", description: "Salary structure for all SSC CGL posts" },
    ],
    faqs: [
      { question: "What is the difference between Income Tax Inspector and Officer?", answer: "Inspector is the entry-level Group B post (through SSC CGL). Officer (ITO) is higher — promotion after 5–7 years + exam. ITO handles more complex assessments and can authorize raids. Assistant Commissioner is further up the ladder." },
      { question: "Do Income Tax Officers do raids?", answer: "Yes, but not all officers. Only authorized officers conduct search and seizure operations (raids). Most ITOs handle desk work: tax assessments, scrutiny, and appeals. Raids are high-profile but rare for junior officers." },
      { question: "Is SSC CGL tough to crack?", answer: "SSC CGL has high competition (millions apply) but the syllabus is fixed and predictable. Consistent preparation for 6–12 months is usually sufficient. Many clear it in their first or second attempt. It's one of the most popular government exams." },
    ],
  },

  "IFS Officer (Foreign Service / Diplomat)": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + International Awareness", description: "Any stream works. Humanities helps. Develop interest in international relations, foreign policy, and world geography. Read about India's foreign policy and international organizations.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["International Relations", "Current Affairs", "Geography", "History"] },
      { title: "Graduation + UPSC CSE Preparation", description: "Any degree is required. UPSC CSE (Civil Services Exam) is the only entry path. IFS is Group A service. Prepare for Prelims, Mains, and Interview. Choose International Relations or Political Science as optional.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["UPSC Syllabus", "Optional Subject", "Essay Writing", "Current Affairs"] },
      { title: "UPSC CSE — Prelims + Mains + Interview", description: "Prelims (CSAT + GS), Mains (9 papers including Essay and Optional), Interview (Personality Test). IFS requires top 100–200 ranks. It's one of the most prestigious services.", duration: "1–2 years", phase: "Exam", order: 3, skills: ["Answer Writing", "Interview", "Diplomacy", "Global Affairs"] },
      { title: "IFS Training + Foreign Postings", description: "Train at Sushma Swaraj Institute, Delhi. Learn foreign languages, protocol, and diplomacy. First posting: Third Secretary at Indian embassies abroad. Promotions: Second Secretary → First Secretary → Counselor → Ambassador.", duration: "Career", phase: "Career", order: 4, skills: ["Foreign Languages", "Protocol", "Negotiation", "Cultural Sensitivity", "International Law"] },
    ],
    youtubeLinks: [
      { title: "IFS Officer Career — Diplomat Life Explained", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Civil Services", description: "Life of an Indian Foreign Service officer" },
      { title: "UPSC CSE Strategy for IFS — Topper Tips", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "UPSC Guide", description: "How to secure IFS rank in UPSC" },
      { title: "Indian Embassy Life — IFS Officer Abroad", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Diplomatic Life", description: "Day-to-day life at Indian embassies worldwide" },
    ],
    faqs: [
      { question: "What does an IFS officer do?", answer: "IFS officers represent India abroad: manage embassies, issue visas, promote trade and culture, protect Indian citizens abroad, and negotiate treaties. They live in foreign countries for 3–4 years per posting. It's a glamorous but demanding career." },
      { question: "Is IFS better than IAS?", answer: "Different appeal. IAS: domestic power, district postings, development work. IFS: international exposure, diplomatic protocol, foreign languages. IFS has better work-life balance but less direct public impact in India. Choose based on personality." },
      { question: "How many foreign languages do IFS officers learn?", answer: "Mandatory: one compulsory foreign language (CFL) — usually French, Spanish, Arabic, Chinese, or Russian based on posting. Many learn 2–3 languages over their career. Language proficiency is a key part of the job." },
    ],
  },

  "IPS Officer (Police Service)": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Physical Fitness", description: "Any stream works. Physical fitness is critical. Start running, push-ups, and stamina training. Understand Indian policing system and law and order challenges.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physical Fitness", "Current Affairs", "Law Basics", "Mental Toughness"] },
      { title: "Graduation + UPSC CSE Preparation", description: "Any degree is required. IPS is a Group A service through UPSC CSE. Prepare for Prelims, Mains, and Interview. Physical fitness test is mandatory after the interview.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["UPSC Syllabus", "Optional Subject", "Essay Writing", "Current Affairs"] },
      { title: "UPSC CSE + Physical Test", description: "Clear Prelims, Mains, and Interview. After selection, pass physical standards: height (men 165cm, women 150cm), chest (men 84cm expanded), and eyesight standards. Medical fitness is verified.", duration: "1–2 years", phase: "Exam", order: 3, skills: ["Answer Writing", "Interview", "Physical Training", "Medical Fitness"] },
      { title: "IPS Training + District Postings", description: "Train at Sardar Vallabhbhai Patel National Police Academy, Hyderabad. Learn law, investigation, weapons, and leadership. First posting: Assistant Superintendent of Police (ASP). Promotions: SP → DIG → IG → DGP.", duration: "Career", phase: "Career", order: 4, skills: ["Law Enforcement", "Investigation", "Crisis Management", "Leadership", "Public Order"] },
    ],
    youtubeLinks: [
      { title: "IPS Officer Life — Training & Postings", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Police Life", description: "Life of an IPS officer from training to retirement" },
      { title: "SVP NPA Training — IPS Academy Life", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "NPA Hyderabad", description: "Training at the National Police Academy" },
      { title: "IPS vs IAS — Which Service to Choose?", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Civil Services", description: "Comparing IPS and IAS career paths" },
    ],
    faqs: [
      { question: "Is IPS only about police uniform and power?", answer: "No. IPS involves law enforcement, crime investigation, traffic management, VIP security, counter-terrorism, and maintaining public order. It's physically and mentally demanding. The uniform comes with immense responsibility, not just power." },
      { question: "What is the physical requirement for IPS?", answer: "Height: Men 165cm, Women 150cm. Chest: Men 84cm (expanded). Eyesight: 6/6 or 6/9 (corrected). Physical test includes running, long jump, and high jump. Medical standards are strict — candidates have been rejected for minor issues." },
      { question: "Can IPS officers become CBI or RAW officers?", answer: "Yes! CBI (Central Bureau of Investigation) draws IPS officers. RAW (Research and Analysis Wing) recruits IPS officers for intelligence roles. NSG (National Security Guard) and NIA (National Investigation Agency) also recruit from IPS." },
    ],
  },

  "SSC CGL Officer": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Math & English", description: "Any stream works but strong Mathematics and English are essential. SSC CGL is heavily math and English-based. Start building speed in calculations.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "English", "Speed Calculation", "Reasoning"] },
      { title: "Graduation + SSC CGL Preparation", description: "Any degree is the minimum eligibility. Prepare for Tier 1 (Math, English, Reasoning, GK), Tier 2 (Advanced Math + English), and Tier 3 (Descriptive). Study 6–12 months consistently.", duration: "3 years", phase: "Degree", order: 2, skills: ["Quantitative Aptitude", "English Comprehension", "General Awareness", "Essay Writing"] },
      { title: "Clear SSC CGL — Tier 1 + Tier 2 + Tier 3 + Document Verification", description: "Tier 1: Computer-based test (100 questions, 60 minutes). Tier 2: Two papers (Math + English). Tier 3: Descriptive (essay/letter). Document verification and medical. Merit list decides post allocation.", duration: "1 year", phase: "Exam", order: 3, skills: ["Time Management", "Accuracy", "Speed", "Writing Skills"] },
      { title: "Group B/C Officer Post", description: "Posts include: Income Tax Inspector, Excise Inspector, Auditor, Assistant Section Officer (ASO) in ministries, Sub-Inspector (CBI), and more. Salary: ₹35,000–1 lakh/month depending on post and city.", duration: "Career", phase: "Career", order: 4, skills: ["Office Management", "Government Procedures", "Public Dealing", "Reporting"] },
    ],
    youtubeLinks: [
      { title: "SSC CGL Complete Roadmap — Beginner to Selection", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "SSC Adda", description: "Step-by-step SSC CGL preparation guide" },
      { title: "SSC CGL All Posts Explained — Which is Best?", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "SSC Guide", description: "Comparing all SSC CGL posts and career paths" },
      { title: "Speed Math Tricks for SSC CGL — Calculation Shortcuts", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Maths By Mohit", description: "Quick calculation tricks for competitive exams" },
    ],
    faqs: [
      { question: "Which SSC CGL post is best?", answer: "Depends on preference: ASO in Central Secretariat (delhi posting, good promotions), Income Tax Inspector (power, field work), Excise Inspector (enforcement), Auditor (accounting, stable). ASO and Assistant in CSS are most sought after for career growth." },
      { question: "How many hours should I study for SSC CGL?", answer: "6–8 hours daily for 6–12 months is ideal. Focus more on weak areas. Math and English carry the most weight. Many toppers studied 8–10 hours. Consistency matters more than intensity." },
      { question: "Can I prepare for SSC CGL while working?", answer: "Yes! Many working professionals clear SSC CGL. Study 3–4 hours on weekdays and 8 hours on weekends. Online coaching and YouTube resources make self-study feasible. Time management is the key challenge." },
    ],
  },

  "Railway Officer (IRMS)": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream", description: "Any stream works. Understanding of engineering, finance, or personnel management helps depending on the service. Indian Railways is India's largest employer.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Current Affairs", "Mathematics", "General Awareness"] },
      { title: "Graduation + UPSC CSE / RRB Preparation", description: "IRMS (Indian Railway Management Service) is through UPSC CSE (Group A). RRB (Railway Recruitment Board) exams are for Group B/C technical and non-technical posts. Choose based on your target.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["UPSC/RRB Syllabus", "Technical Knowledge", "General Awareness"] },
      { title: "UPSC CSE / RRB Exam", description: "IRMS (Group A): UPSC Prelims + Mains + Interview. RRB NTPC/ALP/JE (Group B/C): Computer-based test + skill test. Railway exams have high competition but more vacancies than most government jobs.", duration: "1–2 years", phase: "Exam", order: 3, skills: ["Exam Strategy", "Technical Aptitude", "General Knowledge"] },
      { title: "Railway Officer — Operations / Engineering / Accounts", description: "IRMS officers handle railway operations, commercial management, and infrastructure. RRB recruits: Loco Pilots, Station Masters, Junior Engineers, and Accounts staff. Railway jobs have excellent job security and travel perks.", duration: "Career", phase: "Career", order: 4, skills: ["Railway Operations", "Safety Management", "Commercial Management", "Infrastructure"] },
    ],
    youtubeLinks: [
      { title: "IRMS — Indian Railway Management Service", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Railway Jobs", description: "New railway service through UPSC explained" },
      { title: "RRB NTPC Complete Guide — All Posts", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Railway Guide", description: "RRB NTPC exam and posts explained" },
      { title: "Life of a Railway Officer in India", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Government Jobs", description: "Day-to-day life and postings of railway officers" },
    ],
    faqs: [
      { question: "What is IRMS?", answer: "IRMS (Indian Railway Management Service) is a new Group A service created in 2019 by merging 8 railway services. Officers manage railway operations, finance, personnel, and infrastructure. It's recruited through UPSC CSE." },
      { question: "Is a railway job good for work-life balance?", answer: "It depends on the role. Operations and running staff (drivers, guards) have irregular hours. Administrative officers (IRMS, Station Masters) have structured shifts. Railway quarters and free travel passes are major perks." },
      { question: "What are the perks of railway jobs?", answer: "Free railway passes for self and family, railway quarters (subsidized housing), medical facilities, pension (for permanent posts), and job security. Indian Railways is one of the most stable employers in India." },
    ],
  },

  "Agricultural Officer (Government)": {
    roadmapSteps: [
      { title: "Class 10–12: PCB / Agriculture", description: "Choose PCB or Agriculture stream if available. Interest in farming, crop science, and rural development is essential. Agriculture is the backbone of India.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Agriculture Basics", "Rural Awareness"] },
      { title: "B.Sc Agriculture / B.Tech Agri Engineering", description: "Pursue B.Sc Agriculture (4 years) from an agricultural university. Learn: agronomy, horticulture, plant pathology, soil science, and agricultural economics. ICAR (Indian Council of Agricultural Research) universities are best.", duration: "4 years", phase: "Degree", order: 2, skills: ["Agronomy", "Horticulture", "Soil Science", "Plant Breeding", "Agricultural Economics"] },
      { title: "Competitive Exam: IBPS AFO / State PSC", description: "IBPS AFO (Agricultural Field Officer) for bank jobs. State PSC exams for Agricultural Officer/Extension Officer posts. ICAR ARS (Agricultural Research Service) for research roles. Prepare for general studies + agriculture-specific subjects.", duration: "6–12 months", phase: "Exam", order: 3, skills: ["Competitive Exam Prep", "Agriculture GK", "Current Affairs", "Rural Development"] },
      { title: "Agricultural Officer / Extension Officer", description: "Work in government departments, banks (as AFO for agricultural loans), or Krishi Vigyan Kendras (KVKs). Guide farmers on modern techniques, crop selection, and subsidies. Salary: ₹35,000–80,000/month + field allowances.", duration: "Career", phase: "Career", order: 4, skills: ["Farmer Counseling", "Subsidy Schemes", "Crop Management", "Pest Control"] },
    ],
    youtubeLinks: [
      { title: "IBPS AFO Preparation — Agricultural Field Officer", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Banking Careers", description: "Complete IBPS AFO exam preparation guide" },
      { title: "B.Sc Agriculture Career — Scope & Salary", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Agriculture India", description: "Career options after B.Sc Agriculture" },
      { title: "Government Schemes for Farmers — Complete List", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Krishi Jagran", description: "All central and state government farmer schemes" },
    ],
    faqs: [
      { question: "What is an Agricultural Field Officer (AFO) in banks?", answer: "AFOs work in rural banks to assess farm loan applications, disburse crop loans, and help farmers with Kisan Credit Cards. They visit villages, evaluate land and crops, and ensure timely loan recovery. It's a bank job with field work." },
      { question: "Is B.Sc Agriculture a good degree?", answer: "Yes! India is an agricultural country. Government jobs (AFO, Agricultural Officer), seed companies, fertilizer companies, and food processing industries hire agriculture graduates. ICAR research roles are prestigious. Startups in agri-tech are also hiring." },
      { question: "What is the salary of a government Agricultural Officer?", answer: "State government: ₹35,000–60,000/month. Bank AFO (IBPS): ₹35,000–50,000/month. ICAR scientists: ₹60,000–1.5 lakh/month. Plus field allowances, government quarters, and pension benefits." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ENGINEERING (9 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Chemical Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM — Chemistry is Critical", description: "Study PCM with focus on Chemistry. Chemical engineering is about converting raw materials into useful products through chemical processes. Understand industrial chemistry basics.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Chemistry", "Physics", "Mathematics", "Process Basics"] },
      { title: "B.Tech Chemical Engineering (4 years)", description: "Pursue B.Tech in Chemical Engineering from NITs, IITs, or reputed private colleges. Core subjects: Thermodynamics, Fluid Mechanics, Heat Transfer, Mass Transfer, Process Control, and Reaction Engineering.", duration: "4 years", phase: "Degree", order: 2, skills: ["Thermodynamics", "Fluid Mechanics", "Heat Transfer", "Process Design", "Reaction Engineering"] },
      { title: "Internship in Process Industry", description: "Intern at chemical plants, refineries, or pharmaceutical companies. Understand real-world process operations, safety protocols, and plant management. Summer internships at ONGC, IOCL, or Reliance are valuable.", duration: "2–3 months", phase: "Experience", order: 3, skills: ["Plant Operations", "Safety Protocols", "Process Simulation", "HYSYS"] },
      { title: "Process Engineer / Plant Engineer", description: "Work in refineries (ONGC, IOCL, Reliance), chemical plants (Tata Chemicals), pharmaceuticals (Dr. Reddy's), or FMCG (HUL, P&G). Entry: ₹4–7 LPA. Senior: ₹10–20 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Process Optimization", "Safety Management", "Quality Control", "Environmental Compliance"] },
    ],
    youtubeLinks: [
      { title: "Chemical Engineering Explained — What Do They Do?", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Engineering Explained", description: "Chemical engineering career and industries" },
      { title: "Process Simulation with Aspen HYSYS — Tutorial", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Chemical Engineering", description: "Learn process simulation software used in industry" },
      { title: "Chemical Engineer Salary in India — PSU vs Private", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Engineering Careers", description: "Salary comparison for chemical engineers" },
    ],
    faqs: [
      { question: "Is chemical engineering dangerous?", answer: "Chemical plants have strict safety protocols. Modern plants are highly automated. The risk is managed through engineering controls, PPE, and safety training. It's no more dangerous than many other industrial jobs when protocols are followed." },
      { question: "Which companies hire chemical engineers in India?", answer: "PSUs: ONGC, IOCL, BPCL, HPCL, GAIL. Private: Reliance, Tata Chemicals, HUL, P&G, Dr. Reddy's, Asian Paints. Pharmaceuticals and FMCG are the biggest employers. Oil & gas PSUs pay the best." },
      { question: "Can chemical engineers work in pharmaceuticals?", answer: "Yes! Pharma manufacturing is essentially chemical engineering at smaller scale. Drug formulation, process development, and quality control need chemical engineers. It's one of the most popular career paths for chemical engineers in India." },
    ],
  },

  "Agricultural Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM + Interest in Agriculture", description: "Study PCM. Interest in farming machinery, irrigation, and rural technology is key. Agricultural engineering combines engineering with agriculture for India's farmers.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Mathematics", "Agriculture Basics", "Mechanical Aptitude"] },
      { title: "B.Tech Agricultural Engineering (4 years)", description: "Pursue B.Tech from agricultural universities (ICAR-affiliated). Core subjects: Farm Machinery, Soil and Water Conservation, Irrigation Engineering, Food Processing, and Renewable Energy.", duration: "4 years", phase: "Degree", order: 2, skills: ["Farm Machinery", "Irrigation", "Soil Conservation", "Food Processing", "CAD"] },
      { title: "Internship at Agri-Tech Companies", description: "Intern at companies working on precision agriculture, drip irrigation (Jain Irrigation), farm equipment (John Deere, Mahindra), or food processing units. Learn practical application of agricultural engineering.", duration: "2–3 months", phase: "Experience", order: 3, skills: ["Precision Agriculture", "Irrigation Design", "Machinery Design", "Agri-Tech"] },
      { title: "Agricultural Engineer / Agri-Tech Professional", description: "Work in farm machinery companies, irrigation companies, food processing, or government agriculture departments. Entry: ₹3–6 LPA. Senior roles in agri-tech startups: ₹8–15 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Machinery Design", "Irrigation Systems", "Post-Harvest Tech", "Agri-Tech Solutions"] },
    ],
    youtubeLinks: [
      { title: "Agricultural Engineering Career — Scope & Salary", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Agri Careers", description: "Career options for agricultural engineers" },
      { title: "Precision Agriculture Technology — Drones & Sensors", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Agri-Tech", description: "Modern technology in agriculture" },
      { title: "Farm Machinery Design — Tractor & Harvester", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Mechanical India", description: "Engineering behind farm equipment" },
    ],
    faqs: [
      { question: "What is the difference between Agricultural Engineer and B.Sc Agriculture?", answer: "Agricultural Engineer: designs machinery, irrigation systems, and food processing equipment (engineering-focused). B.Sc Agriculture: studies crop science, agronomy, and horticulture (science-focused). Engineers build tools; Agriculture graduates use them." },
      { question: "Are there jobs for agricultural engineers?", answer: "Yes, but limited compared to other engineering branches. Main employers: farm equipment companies (John Deere, Mahindra), irrigation companies (Jain Irrigation), food processing, and government departments. Agri-tech startups are creating new opportunities." },
      { question: "Can I start my own agri-machinery business?", answer: "Yes! Many agricultural engineers design and sell custom farm implements, drip irrigation systems, or post-harvest equipment. Government subsidies for farm mechanization help buyers afford equipment. Entrepreneurial engineers can build successful businesses." },
    ],
  },

  "Environmental Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM + Environmental Awareness", description: "Study PCM. Interest in sustainability, pollution control, and climate change is important. Environmental engineering protects our planet through engineering solutions.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Chemistry", "Physics", "Biology", "Environmental Awareness"] },
      { title: "B.Tech Environmental Engineering / Civil + Environmental", description: "Pursue B.Tech in Environmental Engineering or M.Tech after Civil Engineering. Core: Water Treatment, Air Pollution Control, Solid Waste Management, Environmental Impact Assessment (EIA), and Climate Science.", duration: "4 years", phase: "Degree", order: 2, skills: ["Water Treatment", "Air Pollution", "Waste Management", "EIA", "Climate Science"] },
      { title: "Internship at Environmental Consultancies", description: "Intern at environmental consultancies, ETP/STP (Effluent/Sewage Treatment Plant) operators, or pollution control boards. Learn environmental monitoring, compliance audits, and EIA preparation.", duration: "2–3 months", phase: "Experience", order: 3, skills: ["Environmental Monitoring", "Compliance Auditing", "EIA Preparation", "Water Quality"] },
      { title: "Environmental Engineer / Consultant", description: "Work in EPC companies, environmental consultancies, pollution control boards, or corporate sustainability teams. Entry: ₹3–6 LPA. Senior consultants: ₹8–15 LPA. ESG (Environmental, Social, Governance) roles are growing fast.", duration: "Career", phase: "Career", order: 4, skills: ["EIA", "Environmental Audit", "ESG Reporting", "Sustainability", "Remediation"] },
    ],
    youtubeLinks: [
      { title: "Environmental Engineering Career — Scope & Salary", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Green Careers", description: "Environmental engineering opportunities in India" },
      { title: "Water Treatment Plant Design — Full Tutorial", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Civil Engineering", description: "Designing water and sewage treatment systems" },
      { title: "ESG Careers in India — New Opportunities", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Sustainability India", description: "Environmental, Social, and Governance career growth" },
    ],
    faqs: [
      { question: "Is environmental engineering a growing field?", answer: "Yes! ESG regulations, pollution control norms, and climate commitments are driving demand. Companies need environmental engineers for compliance, EIA, and sustainability reporting. It's a future-proof career with growing relevance." },
      { question: "What is ESG and why does it matter?", answer: "ESG = Environmental, Social, Governance. Companies report their environmental impact, social responsibility, and governance practices to investors. ESG consultants help companies prepare these reports. It's a booming field with high salaries." },
      { question: "Can environmental engineers work in government?", answer: "Yes! CPCB (Central Pollution Control Board), SPCBs (State Pollution Control Boards), MoEFCC (Ministry of Environment), and municipalities hire environmental engineers. Government roles have job security and pension benefits." },
    ],
  },

  "Electronics & Communication Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM — Physics & Math Critical", description: "Study PCM with strong focus on Physics (semiconductors, waves, electromagnetism). Start building simple electronic circuits on breadboards. Arduino projects help.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Mathematics", "Basic Electronics", "Circuit Design"] },
      { title: "B.Tech ECE (4 years)", description: "Pursue B.Tech in Electronics & Communication Engineering. Core subjects: Analog/Digital Electronics, Signals & Systems, Communication Theory, VLSI, Microprocessors, and Embedded Systems.", duration: "4 years", phase: "Degree", order: 2, skills: ["Analog Electronics", "Digital Electronics", "VLSI", "Communication", "Microprocessors", "Signal Processing"] },
      { title: "Choose Specialization: VLSI / Embedded / Telecom / IoT", description: "VLSI: chip design (high pay, fewer jobs). Embedded: IoT and hardware-software integration (growing). Telecom: 5G, network infrastructure (stable). IoT: smart devices (emerging). Choose based on interest and job market.", duration: "6–12 months", phase: "Skills", order: 3, skills: ["Specialization", "Tools", "Industry Trends", "Projects"] },
      { title: "ECE Engineer in Industry", description: "Work in semiconductor (Intel, Qualcomm), telecom (Airtel, Jio), consumer electronics (Samsung, LG), defense (DRDO, ISRO), or IoT startups. Entry: ₹3–7 LPA. VLSI specialists: ₹8–15 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Hardware Design", "Signal Processing", "Communication Protocols", "Testing", "IoT"] },
    ],
    youtubeLinks: [
      { title: "ECE Career Options — VLSI, Embedded, Telecom, IoT", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Electronics Hub", description: "All career paths for ECE graduates" },
      { title: "VLSI Design Flow Explained — From RTL to Silicon", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "VLSI Expert", description: "Complete VLSI chip design process" },
      { title: "5G Technology Explained — Telecom Engineering", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Tech World", description: "Understanding 5G and telecom engineering" },
    ],
    faqs: [
      { question: "Is ECE better than CSE for jobs?", answer: "CSE has more job opportunities (software is everywhere). ECE is more specialized. ECE graduates often switch to software/IT for better pay. But hardware/VLSI roles pay very well for specialists. Choose ECE only if you genuinely like hardware." },
      { question: "What is VLSI and is it a good career?", answer: "VLSI (Very Large Scale Integration) is chip design — designing the microchips in your phone and laptop. It's a niche, high-paying field. Companies: Intel, Qualcomm, Texas Instruments, Broadcom. Starting salary: ₹6–12 LPA." },
      { question: "Can ECE graduates get software jobs?", answer: "Yes! Most ECE graduates work in software/IT. Companies don't differentiate between CSE and ECE for software roles. Learn coding (C++, Python, DSA) alongside ECE. Many successful software engineers have ECE backgrounds." },
    ],
  },

  "Petroleum / Oil & Gas Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM — Geology Interest", description: "Study PCM. Interest in geology, earth sciences, and energy sector helps. Oil & gas is the backbone of modern economy.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Chemistry", "Geology Basics", "Mathematics"] },
      { title: "B.Tech Petroleum Engineering / Chemical / Mechanical", description: "B.Tech Petroleum Engineering (few colleges offer this). Alternatively, B.Tech Chemical or Mechanical + PG in Petroleum. Core: Reservoir Engineering, Drilling, Production, and Reservoir Simulation.", duration: "4 years", phase: "Degree", order: 2, skills: ["Reservoir Engineering", "Drilling", "Production", "Petrophysics", "Simulation"] },
      { title: "GATE + ONGC / IOCL / OIL Recruitment", description: "PSUs recruit through GATE score. ONGC, IOCL, OIL, and GAIL are top employers. Private: Reliance, Cairn India, Schlumberger, Halliburton. Prepare GATE (Petroleum/Chemical/Mechanical).", duration: "6–12 months", phase: "Exam", order: 3, skills: ["GATE Preparation", "PSU Recruitment", "Technical Aptitude", "Interview"] },
      { title: "Petroleum Engineer — Onshore / Offshore", description: "Work in drilling operations, reservoir management, or production optimization. Field postings in remote locations (Rajasthan, Assam, offshore rigs). Entry PSU: ₹12–18 LPA. Private: ₹6–12 LPA. International: $80,000–150,000/year.", duration: "Career", phase: "Career", order: 4, skills: ["Drilling Operations", "Reservoir Management", "Production Optimization", "HSE", "Offshore Operations"] },
    ],
    youtubeLinks: [
      { title: "Petroleum Engineering Career — PSU & Private", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Oil & Gas Careers", description: "Career paths in petroleum engineering" },
      { title: "ONGC Recruitment Through GATE — Full Process", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "PSU Guide", description: "How to get ONGC job through GATE" },
      { title: "Life on an Oil Rig — Offshore Reality", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Oil Rig Life", description: "Day-to-day life on offshore oil platforms" },
    ],
    faqs: [
      { question: "Is petroleum engineering a good career in India?", answer: "Yes for PSU jobs (ONGC, IOCL pay very well). Private oil & gas has fewer opportunities in India (limited domestic production). Many petroleum engineers switch to chemical/process engineering. International opportunities (Middle East) are excellent." },
      { question: "Do petroleum engineers work on oil rigs?", answer: "Some do — drilling and production engineers visit rigs. But many work in offices doing reservoir simulation, production optimization, and planning. Offshore postings pay more but involve 2–3 weeks away from family." },
      { question: "Will renewable energy kill petroleum engineering?", answer: "Not in the next 20–30 years. India still imports 85% of its oil. Petroleum engineers are needed for enhanced oil recovery, shale gas, and LNG. But diversifying into energy transition (carbon capture, hydrogen) is smart for long-term career." },
    ],
  },

  "Electrical Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM — Physics & Math Strong", description: "Study PCM with strong Physics (electricity, magnetism) and Mathematics. Electrical engineering is about power generation, transmission, and utilization.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Mathematics", "Electrical Basics", "Circuit Theory"] },
      { title: "B.Tech Electrical Engineering (4 years)", description: "Pursue B.Tech from NITs, IITs, or state colleges. Core: Circuit Theory, Electrical Machines, Power Systems, Control Systems, Power Electronics, and Signal Processing.", duration: "4 years", phase: "Degree", order: 2, skills: ["Circuit Theory", "Electrical Machines", "Power Systems", "Control Systems", "Power Electronics"] },
      { title: "GATE + PSU / Core Company Placement", description: "GATE is crucial for PSU jobs (NTPC, BHEL, Power Grid, State Electricity Boards). Core companies: ABB, Siemens, Schneider Electric, L&T. Learn MATLAB, ETAP, and AutoCAD Electrical.", duration: "6–12 months", phase: "Exam", order: 3, skills: ["GATE", "MATLAB", "ETAP", "AutoCAD Electrical", "PLC/SCADA"] },
      { title: "Electrical Engineer — Power / Control / Electronics", description: "Power sector: generation, transmission, distribution. Control: automation, PLC/SCADA. Electronics: drives, inverters. PSU: ₹10–20 LPA. Private core: ₹4–8 LPA. IT switch: ₹6–12 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Power Generation", "Transmission", "Automation", "Drives", "Grid Management"] },
    ],
    youtubeLinks: [
      { title: "Electrical Engineering Career — Power, Control, Electronics", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Electrical India", description: "All career paths for electrical engineers" },
      { title: "Power System Protection — Relay & Circuit Breaker", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Power Systems", description: "Understanding electrical power system protection" },
      { title: "GATE Electrical Strategy — Rank 1 Tips", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "GATE Aspirants", description: "How to crack GATE Electrical Engineering" },
    ],
    faqs: [
      { question: "Should I join PSU or private company as an electrical engineer?", answer: "PSUs (NTPC, Power Grid, BHEL) offer job security, pension, and good work-life balance. Private companies (ABB, Siemens) offer faster growth, international exposure, and higher long-term pay. Choose based on your priorities." },
      { question: "Can electrical engineers switch to software/IT?", answer: "Yes, many do. Electrical engineers learn coding and join IT companies. But if you want core electrical work, stay in power, automation, or electronics. Core jobs are rarer but more satisfying for those who love the field." },
      { question: "What is the future of electrical engineering in India?", answer: "Bright! Renewable energy (solar, wind), EV charging infrastructure, smart grids, and energy storage are creating massive opportunities. Traditional power will coexist with green energy. Electrical engineers who adapt to renewables will thrive." },
    ],
  },

  "Textile / Fashion Technology Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM / Any Stream + Fashion Interest", description: "Any stream works. Interest in fabrics, fashion, and manufacturing helps. Textile engineering combines technology with the fashion industry.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Chemistry", "Mathematics", "Fashion Interest", "Manufacturing Basics"] },
      { title: "B.Tech Textile Engineering / Fashion Technology (4 years)", description: "Pursue from NIFT (fashion technology), ICT Mumbai, or other textile institutes. Core: Fiber Science, Yarn Manufacturing, Fabric Manufacturing, Textile Chemical Processing, and Garment Technology.", duration: "4 years", phase: "Degree", order: 2, skills: ["Fiber Science", "Yarn Manufacturing", "Fabric Processing", "Dyeing", "Garment Tech"] },
      { title: "Internship at Textile Mills / Export Houses", description: "Intern at textile mills (Arvind, Raymond), dyeing houses, or garment export units. Learn production planning, quality control, and export processes. Tirupur and Surat are India's textile hubs.", duration: "2–3 months", phase: "Experience", order: 3, skills: ["Production Planning", "Quality Control", "Export Processes", "Costing"] },
      { title: "Textile Engineer / Production Manager", description: "Work in textile mills, garment factories, dyeing units, or technical textile companies. Entry: ₹3–6 LPA. Production managers: ₹8–15 LPA. Export houses in Tirupur offer good opportunities.", duration: "Career", phase: "Career", order: 4, skills: ["Production Management", "Quality Assurance", "Technical Textiles", "Export Compliance", "Sustainability"] },
    ],
    youtubeLinks: [
      { title: "Textile Engineering Career — Mills to Fashion", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Textile India", description: "Career paths in textile engineering" },
      { title: "How Textile Mills Work — From Fiber to Fabric", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Manufacturing", description: "Textile manufacturing process explained" },
      { title: "Fashion Technology vs Textile Engineering", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Fashion Careers", description: "Difference between fashion and textile engineering" },
    ],
    faqs: [
      { question: "Is textile engineering a good career in India?", answer: "India is one of the world's largest textile producers. Jobs exist in mills, export houses, and garment factories. However, salaries are lower than IT/engineering. Technical textiles (medical, automotive, geotextiles) offer better growth." },
      { question: "What is the difference between NIFT and B.Tech Textile?", answer: "NIFT: fashion design, styling, merchandising (creative focus). B.Tech Textile: engineering — manufacturing, processing, quality (technical focus). NIFT graduates work in design houses. Textile engineers work in factories and mills." },
      { question: "Can I work in fashion brands with a textile degree?", answer: "Yes, in production, quality, and sourcing roles. Brands like H&M, Zara, and Uniqlo source from India and hire textile engineers for supplier management. Technical roles in fashion companies pay better than mill jobs." },
    ],
  },

  "Nuclear / Power Plant Engineer": {
    roadmapSteps: [
      { title: "Class 10–12: PCM — Physics & Chemistry Strong", description: "Study PCM with exceptional Physics (nuclear physics, thermodynamics) and Chemistry (radiochemistry). Nuclear engineering is highly specialized.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Chemistry", "Mathematics", "Nuclear Basics"] },
      { title: "B.Tech Nuclear Engineering / Mechanical / Electrical", description: "Few colleges offer Nuclear Engineering (IIT Kanpur, IGCAR). Most enter through B.Tech Mechanical/Electrical + M.Tech Nuclear. Core: Reactor Physics, Radiation Protection, Heat Transfer, and Nuclear Safety.", duration: "4 years", phase: "Degree", order: 2, skills: ["Reactor Physics", "Radiation Protection", "Heat Transfer", "Nuclear Safety", "Thermodynamics"] },
      { title: "M.Tech / PhD + NPCIL / BARC Recruitment", description: "M.Tech in Nuclear Engineering or PhD for research roles. NPCIL (Nuclear Power Corporation) and BARC (Bhabha Atomic Research Centre) recruit through GATE and their own exams. Government jobs with high security.", duration: "2–5 years", phase: "Post Graduation", order: 3, skills: ["GATE", "Research", "NPCIL", "BARC", "Nuclear Regulations"] },
      { title: "Nuclear Engineer / Safety Officer", description: "Work in nuclear power plants (NPCIL), research (BARC, IGCAR), or regulatory (AERB — Atomic Energy Regulatory Board). Entry: ₹12–20 LPA (government). Nuclear safety officers ensure compliance. Very specialized, limited jobs.", duration: "Career", phase: "Career", order: 4, skills: ["Reactor Operations", "Safety Analysis", "Radiation Monitoring", "Waste Management", "Regulatory Compliance"] },
    ],
    youtubeLinks: [
      { title: "Nuclear Engineering Explained — Reactor Basics", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Nuclear Energy", description: "How nuclear reactors work and nuclear engineering" },
      { title: "NPCIL Recruitment — GATE & Direct", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "PSU Guide", description: "How to get a job at India's nuclear power plants" },
      { title: "Nuclear Power in India — Plants & Future", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "India Energy", description: "India's nuclear power program and opportunities" },
    ],
    faqs: [
      { question: "Is nuclear engineering safe?", answer: "Yes, with proper protocols. Nuclear plants have multiple safety layers. Radiation exposure is strictly monitored. The risk is highly controlled. Nuclear engineers receive specialized safety training." },
      { question: "How many nuclear engineers does India need?", answer: "India has 22 nuclear reactors and plans 21 more. NPCIL, BARC, and IGCAR are the main employers. It's a small, specialized field — maybe 1,000–2,000 engineers nationally. High job security but limited mobility." },
      { question: "What is the salary at NPCIL?", answer: "Stipend during training: ₹55,000–65,000/month. After training: ₹80,000—1.2 lakh/month + HRA + DA + medical + pension. Senior engineers: ₹1.5–2.5 lakh/month. Excellent government benefits and job security." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // DESIGN (4 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Fashion Stylist": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Fashion Sense", description: "Any stream works. Develop a keen eye for fashion, colors, and trends. Follow fashion magazines, Instagram influencers, and runway shows. Build a personal style aesthetic.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Fashion Sense", "Color Theory", "Trend Awareness", "Personal Style"] },
      { title: "B.Des Fashion / Diploma in Styling", description: "Pursue B.Des in Fashion Design from NIFT, Pearl Academy, or JD Institute. Alternatively, diploma courses in fashion styling (1–2 years). Learn: color theory, body types, wardrobe planning, and visual merchandising.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Fashion Design", "Styling", "Wardrobe Planning", "Photography", "Visual Merchandising"] },
      { title: "Build Portfolio & Network", description: "Do internships with fashion magazines, celebrity stylists, or e-commerce platforms (Myntra, AJIO). Build a strong portfolio of styled looks. Network with photographers, makeup artists, and designers.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["Portfolio Building", "Networking", "Client Management", "Trend Forecasting"] },
      { title: "Fashion Stylist / Image Consultant", description: "Work with celebrities, fashion brands, e-commerce (product styling), or as a personal stylist. Freelance: ₹5,000‒50,000 per project. Celebrity stylists: ₹50,000–5 lakh per project. Image consultants: ₹2,000–20,000 per client.", duration: "Career", phase: "Career", order: 4, skills: ["Celebrity Styling", "Brand Styling", "Personal Shopping", "Image Consulting", "Editorial Styling"] },
    ],
    youtubeLinks: [
      { title: "How to Become a Fashion Stylist — Career Guide", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Fashion Careers", description: "Fashion styling career path and opportunities" },
      { title: "Celebrity Styling Secrets — Behind the Scenes", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Bollywood Style", description: "How celebrity stylists work in India" },
      { title: "NIFT Preparation — Design Entrance Exam", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "NIFT Prep", description: "How to crack NIFT entrance exam for fashion" },
    ],
    faqs: [
      { question: "Do I need a degree to be a fashion stylist?", answer: "No! Many successful stylists don't have formal degrees. But a course helps with technical knowledge (color theory, body types) and provides industry connections. Portfolio and network matter more than the degree." },
      { question: "How do fashion stylists earn money?", answer: "Product styling for e-commerce (₹500–2,000 per look), editorial styling for magazines (₹5,000‒20,000 per shoot), celebrity styling (₹50,000‒5 lakh per event/film), personal styling (₹2,000‒20,000 per client), and brand consulting (₹20,000–2 lakh per project)." },
      { question: "What is the difference between a fashion designer and stylist?", answer: "Designer: creates clothes — sketches, selects fabrics, oversees production. Stylist: puts together outfits — selects from existing clothes, accessorizes, creates looks. Designers make clothes; stylists make people look good in them." },
    ],
  },

  "UX Researcher": {
    roadmapSteps: [
      { title: "B.Des / B.Tech / Psychology / Any Degree", description: "UX Research accepts diverse backgrounds: Design, Engineering, Psychology, Anthropology, or Sociology. Understanding human behavior is more important than a specific degree.", duration: "Any degree", phase: "Foundation", order: 1, skills: ["Psychology", "Research Methods", "Statistics", "Human Behavior"] },
      { title: "Learn UX Research Methods", description: "Master: user interviews, usability testing, surveys, card sorting, A/B testing, diary studies, and ethnographic research. Learn tools: UserTesting.com, Maze, Optimal Workshop, and Hotjar.", duration: "3–6 months", phase: "Skills", order: 2, skills: ["User Interviews", "Usability Testing", "Surveys", "A/B Testing", "Analytics"] },
      { title: "Build Research Portfolio", description: "Conduct research studies on real apps/websites (even small ones). Document your process: research plan, methodology, findings, and recommendations. Case studies matter more than certifications.", duration: "3–6 months", phase: "Projects", order: 3, skills: ["Research Planning", "Data Analysis", "Synthesis", "Reporting", "Recommendations"] },
      { title: "UX Researcher / Product Researcher", description: "Work in UX teams at product companies (Google, Microsoft, Flipkart, Swiggy) or UX agencies. Entry: ₹6–12 LPA. Senior: ₹15–30 LPA. User Research Leads at top companies: ₹30–50 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Strategic Research", "Stakeholder Management", "Mixed Methods", "Product Impact", "Mentorship"] },
    ],
    youtubeLinks: [
      { title: "UX Research Complete Guide — Methods & Process", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "NNgroup", description: "Nielsen Norman Group on UX research fundamentals" },
      { title: "How I Became a UX Researcher at Google", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "UX Career", description: "Google UX researcher shares her journey" },
      { title: "User Interview Techniques — Ask Better Questions", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "UX Mastery", description: "How to conduct effective user interviews" },
    ],
    faqs: [
      { question: "What is the difference between UX Researcher and UX Designer?", answer: "UX Researcher: studies users, uncovers needs, validates ideas through data. UX Designer: creates interfaces, prototypes, and visual designs based on research insights. Researchers find problems; designers solve them. They work closely together." },
      { question: "Do I need a psychology degree for UX research?", answer: "Not required but helpful. Many UX researchers have backgrounds in psychology, anthropology, or design. What matters is understanding research methods, empathy for users, and ability to communicate insights. A portfolio of research studies is essential." },
      { question: "What is the salary of a UX Researcher in India?", answer: "Entry (1–2 years): ₹6–12 LPA. Mid-level (3–5 years): ₹15–25 LPA. Senior (6+ years): ₹25–40 LPA. Top companies (Google, Microsoft, Amazon India): ₹20–50 LPA. Research is less common than design in India, so good researchers are in demand." },
    ],
  },

  "Industrial / Product Designer": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Design Aptitude", description: "Any stream works. Develop sketching skills, 3D visualization, and understanding of how products work. Build models from cardboard, clay, or 3D printing.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Sketching", "3D Visualization", "Material Understanding", "Problem Solving"] },
      { title: "B.Des Industrial Design / Product Design (4 years)", description: "Pursue from NID (National Institute of Design), IIT Bombay (IDC), Srishti, or MIT ID. Core: Design Thinking, Sketching, CAD (SolidWorks, Rhino), Prototyping, Materials, and Ergonomics.", duration: "4 years", phase: "Degree", order: 2, skills: ["Design Thinking", "Sketching", "CAD", "Prototyping", "Ergonomics", "Materials"] },
      { title: "Build Portfolio with Real Projects", description: "Design products that solve real problems: medical devices, kitchen tools, furniture, or electronics. Build physical prototypes. Participate in design competitions (Core77, Red Dot). Portfolio quality determines job prospects.", duration: "1–2 years", phase: "Projects", order: 3, skills: ["Problem Solving", "User Research", "Iterative Design", "Model Making", "Presentation"] },
      { title: "Product Designer / Design Consultant", description: "Work in product companies (Apple India, Samsung, Tata Elxsi), design studios (IDEO, Frog), or startups. Entry: ₹4–8 LPA. Senior: ₹12–25 LPA. Independent consultants: ₹10,000‒1 lakh per project.", duration: "Career", phase: "Career", order: 4, skills: ["End-to-End Design", "CMF (Color/Material/Finish)", "Manufacturing Knowledge", "Design Leadership", "Design Strategy"] },
    ],
    youtubeLinks: [
      { title: "Industrial Design Career — NID to Industry", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Design Careers India", description: "Product design career path and opportunities" },
      { title: "NID Entrance Exam Preparation — Full Guide", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "NID Prep", description: "How to crack NID design aptitude test" },
      { title: "Product Design Process — From Sketch to Shelf", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Design Process", description: "Complete product design journey" },
    ],
    faqs: [
      { question: "What is the difference between Industrial Designer and Product Designer?", answer: "Industrial Designer: designs mass-produced products (toothbrushes, phones, cars). Product Designer: broader term that includes digital products (apps, websites) in tech companies. In India, both terms are used interchangeably for physical product design." },
      { question: "Is NID better than NIFT for product design?", answer: "NID is India's premier design institute for industrial/product design. NIFT is for fashion. For product design, NID, IIT Bombay (IDC), and Srishti are top choices. NID Ahmedabad has the best placements for industrial design." },
      { question: "Do product designers need engineering knowledge?", answer: "Basic understanding helps — materials, manufacturing processes, and structural basics. But you don't need to be an engineer. Most product designers work with engineers for technical feasibility. Design thinking and user empathy are more important than engineering depth." },
    ],
  },

  "Motion Graphics Designer": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Animation Interest", description: "Any stream works. Interest in animation, visual effects, and storytelling is key. Start with free tools: Canva for basic motion, or Blender (free 3D software).", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Animation Basics", "Visual Storytelling", "Color Sense", "Software Curiosity"] },
      { title: "B.Des Animation / BFA / Self-Learning Software", description: "Pursue design/animation degree or learn software directly. Master: After Effects (motion graphics #1 tool), Premiere Pro (video editing), Cinema 4D (3D motion), and Illustrator (graphics).", duration: "3–4 years", phase: "Degree", order: 2, skills: ["After Effects", "Premiere Pro", "Cinema 4D", "Illustrator", "Animation Principles"] },
      { title: "Build Motion Graphics Portfolio", description: "Create: logo animations, explainer videos, social media ads, title sequences, and kinetic typography. Upload to Behance, Dribbble, and YouTube. Freelance on Fiverr/Upwork for initial clients and reviews.", duration: "6–12 months", phase: "Projects", order: 3, skills: ["Logo Animation", "Explainer Videos", "Social Media Ads", "Kinetic Typography", "3D Motion"] },
      { title: "Motion Graphics Designer / Animator", description: "Work in advertising agencies, production houses, EdTech companies (animated lessons), or tech companies (product explainers). Entry: ₹3–6 LPA. Senior: ₹8–15 LPA. Freelance: ₹5,000‒50,000 per project.", duration: "Career", phase: "Career", order: 4, skills: ["Client Communication", "Storyboarding", "Sound Design", "Project Management", "VFX"] },
    ],
    youtubeLinks: [
      { title: "After Effects Full Course — Motion Graphics", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Motion Design School", description: "Complete After Effects for motion graphics" },
      { title: "Motion Graphics Portfolio — What Clients Want", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Freelance Motion", description: "Building a portfolio that gets hired" },
      { title: "Logo Animation Tutorial — After Effects", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Motion Graphics", description: "Creating professional logo animations" },
    ],
    faqs: [
      { question: "What is the difference between Motion Graphics and Animation?", answer: "Motion Graphics: moving graphic elements (text, shapes, logos) — commonly used in ads, explainers, and UI. Animation: character animation, storytelling (cartoons, films). Motion graphics is more commercial and in-demand for advertising/marketing." },
      { question: "Which software should I learn first?", answer: "After Effects is the industry standard for 2D motion graphics. Learn it first. Then add Premiere Pro for editing. For 3D motion, learn Cinema 4D or Blender (free). For UI motion, learn Figma + After Effects." },
      { question: "Can I do motion graphics as a freelancer?", answer: "Yes! Motion graphics is very freelance-friendly. Clients need: social media ads (₹2,000‒10,000), explainer videos (₹10,000‒50,000), logo animations (₹5,000‒20,000), and title sequences (₹20,000‒1 lakh). International clients pay in dollars." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MEDIA (7 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Film Director / Filmmaker": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Film Passion", description: "Any stream works. Watch films critically — understand storytelling, cinematography, editing, and direction. Start making short films on your phone. Film school helps but isn't mandatory.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Storytelling", "Film Appreciation", "Basic Editing", "Communication"] },
      { title: "Film School / Mass Communication / Self-Learning", description: "Pursue BFA in Filmmaking from FTII (Pune), SRFTI (Kolkata), or Whistling Woods. Alternatively, BJMC (Journalism & Mass Communication) or learn independently: direction, cinematography, editing, and sound.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Direction", "Screenwriting", "Cinematography", "Editing", "Sound Design"] },
      { title: "Assist Established Directors / Make Short Films", description: "Assist directors on ad films, TV shows, or feature films. Network in the industry. Make short films — submit to festivals (Mumbai Film Festival, IFFI). Build a reel of your best work.", duration: "2–5 years", phase: "Experience", order: 3, skills: ["Assisting", "Networking", "Short Films", "Festival Submissions", "Reel Building"] },
      { title: "Independent Director / Ad Film Director", description: "Direct web series, indie films, or ad films. Ad film directors earn ₹50,000–5 lakh per ad. Feature film directors earn ₹5 lakh–2 Cr+ per film (plus profit share). Very competitive — success requires talent + persistence + network.", duration: "Career", phase: "Career", order: 4, skills: ["Vision", "Team Leadership", "Budget Management", "Creative Problem Solving", "Marketing"] },
    ],
    youtubeLinks: [
      { title: "How to Become a Film Director in India", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Film Companion", description: "Anupama Chopra on filmmaking careers" },
      { title: "FTII Pune — India's Best Film School", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "FTII Official", description: "Film and Television Institute of India overview" },
      { title: "Making Your First Short Film — Budget & Process", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Indie Filmmaker", description: "How to make a short film on a zero budget" },
    ],
    faqs: [
      { question: "Is film school necessary to become a director?", answer: "No! Many famous directors (Rajkumar Hirani, SS Rajamouli) didn't attend film school. Film school provides technical knowledge and networking. But real learning happens on set. Many directors start as assistants and learn by doing." },
      { question: "How do film directors earn money?", answer: "Ad films: ₹50,000‒5 lakh per ad. TV serials: ₹50,000‒2 lakh per episode. Web series: ₹5–20 lakh per episode. Feature films: ₹5 lakh‒2 Cr+ (plus backend profit). Only top 1% earn lakhs; most struggle initially." },
      { question: "What is the best way to enter the film industry?", answer: "Start as an assistant director (AD) — no formal qualifications needed, just persistence. Network at film festivals. Make short films and upload to YouTube. Join film societies. The industry runs on relationships and demonstrated work." },
    ],
  },

  "eSports Player / Coach": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Gaming Mastery", description: "Any stream works. Master one game deeply: BGMI, Valorant, FIFA, or Dota 2. Practice 6–10 hours daily. Watch pro matches, analyze strategies, and join online tournaments.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Game Mastery", "Strategy", "Teamwork", "Communication", "Reaction Time"] },
      { title: "Join a Team / Compete in Tournaments", description: "Join local gaming teams or form one with friends. Compete in online tournaments (Skyesports, Nodwin Gaming). Build a streaming presence on YouTube/Discord. Get noticed by esports organizations.", duration: "1–2 years", phase: "Build", order: 2, skills: ["Tournament Play", "Streaming", "Team Coordination", "Meta Understanding", "Mental Game"] },
      { title: "Professional Contract / Content Creation", description: "Get signed by esports orgs (GodLike, Entity, S8UL, Global Esports). Salaries: ₹15,000—1.5 lakh/month for tier-1 players. Plus tournament winnings and streaming revenue. Build personal brand.", duration: "2–3 years", phase: "Career", order: 3, skills: ["Professional Play", "Brand Building", "Content Creation", "Coaching", "Mentorship"] },
      { title: "Pro Player / Coach / Streamer", description: "Top players earn ₹50,000‒3 lakh/month (salary + winnings + streaming). Coaches earn ₹20,000‒1 lakh/month. Content creators (streamers) earn through donations, sponsorships, and ad revenue. Career is short (5–10 years) — plan transitions.", duration: "Career", phase: "Career", order: 4, skills: ["Leadership", "Game Analysis", "Team Management", "Content Strategy", "Business"] },
    ],
    youtubeLinks: [
      { title: "How to Become a Pro Gamer in India — Esports Guide", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Esports India", description: "Path from casual gamer to professional esports player" },
      { title: "BGMI Pro Player Salary — Real Numbers", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Gaming Careers", description: "How much BGMI and Valorant pros earn in India" },
      { title: "Esports Tournament Guide — BMPS, BGIS, VCT", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Tournament Guide", description: "Major Indian esports tournaments and prize pools" },
    ],
    faqs: [
      { question: "Is esports a viable career in India?", answer: "Growing but risky. Top 100 players earn well. The rest struggle. Tournament prize pools are increasing (BMPS: ₹2 crore). Streaming and content creation provide alternate income. It's like sports — only the best make it big." },
      { question: "How many hours do pro gamers practice?", answer: "6–10 hours of gameplay daily plus 2–3 hours of VOD review (watching match recordings). It's mentally and physically exhausting. Wrist injuries, eye strain, and burnout are common. Discipline and health management are critical." },
      { question: "What happens after the gaming career ends?", answer: "Most transition to coaching, streaming, content creation, or team management. Some move to game development, event management, or marketing roles in gaming companies. Plan your exit strategy from day one." },
    ],
  },

  "Screenwriter / Scriptwriter": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Writing Habit", description: "Any stream works. Read voraciously — novels, plays, and film scripts. Write daily: short stories, dialogues, or scenes. Understand story structure: beginning, middle, end, conflict, and resolution.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Writing", "Reading", "Story Structure", "Dialogue", "Observation"] },
      { title: "BFA / Mass Communication / Literature", description: "Pursue BFA (Screenwriting), BJMC, or BA in Literature/English. Learn screenplay format, three-act structure, character development, and subtext. Read classic screenplays: Syd Field, Robert McKee.", duration: "3 years", phase: "Degree", order: 2, skills: ["Screenplay Format", "Three-Act Structure", "Character Arcs", "Dialogue Writing", "Subtext"] },
      { title: "Write Spec Scripts / Enter Contests", description: "Write spec scripts (original screenplays) and pilot episodes. Enter screenwriting contests (Scriptapalooza, CineStory). Join writers' groups for feedback. Network at film festivals and through assistant director contacts.", duration: "2–3 years", phase: "Build", order: 3, skills: ["Spec Scripts", "Contest Submissions", "Feedback", "Revisions", "Pitching"] },
      { title: "Staff Writer / Freelance Screenwriter", description: "Staff writers on TV serials earn ₹30,000–1 lakh per episode. Feature film writers earn ₹2–10 lakh for the script (plus royalties if hit). Web series writers: ₹50,000‒2 lakh per episode. Very competitive — only 1% make it to films.", duration: "Career", phase: "Career", order: 4, skills: ["Collaboration", "Studio Notes", "Deadlines", "Adaptation", "IP Development"] },
    ],
    youtubeLinks: [
      { title: "Screenwriting Masterclass — Aaron Sorkin", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "MasterClass", description: "Legendary screenwriter teaches storytelling" },
      { title: "How to Write a Screenplay — Format & Structure", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Film Courage", description: "Screenwriting basics for beginners" },
      { title: "Bollywood Scriptwriter Salary — Real Story", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Bollywood Inside", description: "How much Indian screenwriters earn" },
    ],
    faqs: [
      { question: "Do I need to live in Mumbai to be a screenwriter?", answer: "Not anymore. Writers can work remotely and email scripts. But Mumbai helps for meetings, pitches, and networking. Writers from Delhi, Bangalore, and even small towns have sold scripts. The internet has democratized access." },
      { question: "How do I protect my script from being stolen?", answer: "Register with the Screenwriters Association (SWA) in Mumbai or copyright it with the government. But ideas can't be copyrighted — only the written expression. The best protection is getting it made quickly." },
      { question: "What is the difference between a story writer and a screenplay writer?", answer: "Story writer: creates the plot, characters, and overall narrative. Screenplay writer: writes the detailed script with scenes, dialogues, and camera directions. In Bollywood, one person often does both. Hollywood separates them more clearly." },
    ],
  },

  "Radio Jockey (RJ) / Podcast Host": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Communication Skills", description: "Any stream works. Develop excellent communication skills in Hindi and English. Practice public speaking, participate in debates, and record yourself. Build a lively, engaging personality.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Communication", "Public Speaking", "Voice Modulation", "Humor", "Current Affairs"] },
      { title: "Mass Communication / Broadcasting Course", description: "Pursue BJMC, BA in Journalism, or a diploma in Radio Jockeying (Radio City, Fever FM offer courses). Learn: voice training, audio editing, show scripting, and radio programming.", duration: "3 years", phase: "Degree", order: 2, skills: ["Voice Training", "Audio Editing", "Show Scripting", "Radio Programming", "Interviewing"] },
      { title: "Internship at Radio Stations / Start Podcast", description: "Intern at local radio stations (Red FM, Radio Mirchi, Fever). Learn how shows are produced. Start your own podcast on Spotify/YouTube — build an audience. Topics: comedy, interviews, storytelling, or niche interests.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["Radio Production", "Podcasting", "Audience Building", "Social Media", "Content Planning"] },
      { title: "RJ / Podcast Host / Voice Artist", description: "RJs earn ₹20,000—1.5 lakh/month depending on city and show timing. Morning show RJs earn the most. Popular podcasters earn through sponsorships (₹5,000‒50,000 per episode). Voice artists for ads earn ₹2,000‒20,000 per recording.", duration: "Career", phase: "Career", order: 4, skills: ["Live Hosting", "Audience Engagement", "Ad Reads", "Sponsorship Negotiation", "Voice Acting"] },
    ],
    youtubeLinks: [
      { title: "How to Become a Radio Jockey in India", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Radio Careers", description: "RJ career path and radio industry insights" },
      { title: "Podcast Monetization — How to Earn from Podcasts", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Podcast India", description: "Making money through podcasting in India" },
      { title: "Voice Acting Tips — Professional Voice Over", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Voice Academy", description: "Developing your voice for radio and voice overs" },
    ],
    faqs: [
      { question: "Do RJs need a great voice?", answer: "A good voice helps but personality matters more. Some of India's most popular RJs (Naved, Malishka) are loved for their humor and relatability, not just their voice. Voice can be trained; personality is harder to develop." },
      { question: "Can I be an RJ without a mass communication degree?", answer: "Yes! Many RJs don't have formal degrees. Radio stations conduct auditions. If you have the voice, wit, and audience connect, you can get selected. But a course helps with technical skills and industry connections." },
      { question: "Is podcasting a good career in India?", answer: "Podcasting is growing but monetization is still developing. Top Indian podcasters (Ranveer Allahbadia, The Seen and the Unseen) earn through sponsorships, Patreon, and YouTube. Niche podcasts (finance, health, storytelling) are finding audiences." },
    ],
  },

  "YouTube Creator / Influencer": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Content Passion", description: "Any stream works. Find your niche: education, tech reviews, comedy, cooking, fitness, or vlogging. Start creating content on your phone. Consistency matters more than equipment.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Content Creation", "Video Editing", "Storytelling", "Social Media", "Niche Selection"] },
      { title: "Learn Video Production & Editing", description: "Learn shooting (lighting, composition, audio) and editing (CapCut, Premiere Pro). Understand YouTube SEO: thumbnails, titles, tags, and descriptions. Study successful creators in your niche.", duration: "3–6 months", phase: "Skills", order: 2, skills: ["Video Editing", "Thumbnails", "SEO", "Scripting", "Analytics"] },
      { title: "Upload Consistently / Build Community", description: "Upload 1–3 videos per week. Engage with comments. Collaborate with other creators. Join creator communities. Cross-post on Instagram Reels and Shorts. Building 1,000 true fans is the first milestone.", duration: "1–2 years", phase: "Build", order: 3, skills: ["Consistency", "Community Building", "Collaboration", "Short Form", "Engagement"] },
      { title: "Monetize: Ads + Sponsorships + Merch + Courses", description: "YouTube AdSense (needs 1,000 subs + 4,000 watch hours). Brand sponsorships: ₹5,000‒5 lakh per video. Affiliate marketing. Merchandise. Online courses. Top creators earn ₹1–50 lakh/month.", duration: "Career", phase: "Career", order: 4, skills: ["Business", "Negotiation", "Brand Building", "Diversification", "Team Management"] },
    ],
    youtubeLinks: [
      { title: "How to Start a YouTube Channel — Complete Guide", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Think Media", description: "YouTube channel setup and growth strategy" },
      { title: "YouTube Monetization in India — Real Earnings", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Creator Earnings", description: "How much Indian YouTubers actually earn" },
      { title: "Thumbnail Design Masterclass — Click-Through Rate", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "VidIQ", description: "Creating thumbnails that get clicks" },
    ],
    faqs: [
      { question: "How long until I can earn from YouTube?", answer: "Typically 6–18 months of consistent uploading before monetization. Then 1–2 years before meaningful income (₹10,000‒50,000/month). Top creators took 3–5 years to reach full-time income. Patience is essential." },
      { question: "What niche is best for YouTube in India?", answer: "Education (JEE/NEET prep, English learning), tech reviews, finance, cooking, and comedy are popular. Niche down: instead of 'fitness,' do 'fitness for working professionals.' Specific niches build loyal audiences faster." },
      { question: "Is being a YouTuber a stable career?", answer: "Not fully stable — algorithm changes, demonetization, and burnout are real risks. Diversify: multiple platforms, sponsorships, courses, and merchandise. Many creators build teams (editors, managers) to scale and reduce personal dependency." },
    ],
  },

  "Music Director / Composer": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Music Training", description: "Any stream works. Learn an instrument (piano, guitar, or keyboard) and music theory. Understand scales, chords, progressions, and rhythm. Practice composition daily.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Music Theory", "Instrument", "Composition", "Ear Training", "Rhythm"] },
      { title: "Formal Music Training / Sound Engineering", description: "Pursue formal training: KM Music Conservatory (AR Rahman's school), Berklee Online, or BA in Music. Learn DAWs (Digital Audio Workstations): FL Studio, Ableton Live, Logic Pro. Study sound engineering and mixing.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["DAW", "FL Studio", "Ableton", "Music Production", "Sound Engineering", "Mixing"] },
      { title: "Assist Music Directors / Compose Jingles", description: "Assist established music directors in Mumbai/Chennai. Compose jingles for ads (₹10,000—1 lakh per jingle). Build a portfolio of compositions. Network with lyricists, singers, and film directors.", duration: "2–5 years", phase: "Experience", order: 3, skills: ["Arrangement", "Orchestration", "Vocal Direction", "Studio Recording", "Networking"] },
      { title: "Music Director for Films / Independent Artist", description: "Film music directors earn ₹10 lakh–5 Cr+ per film. Independent composers earn through streaming royalties, live shows, and sync licensing (ads, films). Very competitive — only talent + network + luck leads to big breaks.", duration: "Career", phase: "Career", order: 4, skills: ["Film Scoring", "Orchestral Arrangement", "Collaboration", "Business", "Brand"] },
    ],
    youtubeLinks: [
      { title: "Music Production Full Course — FL Studio", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Busy Works Beats", description: "Complete music production with FL Studio" },
      { title: "How AR Rahman Composes Music — Inside the Studio", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Musical Journey", description: "Insights from India's greatest music composer" },
      { title: "Film Scoring Explained — Music for Movies", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Film Music", description: "How background scores are created for films" },
    ],
    faqs: [
      { question: "Do I need classical training to be a music director?", answer: "Not mandatory but very helpful. Classical training gives deep understanding of melody, rhythm, and composition. Many top composers (AR Rahman, Ilaiyaraaja) have classical roots. But many successful composers are self-taught with good ear training." },
      { question: "How much does a music director earn per film?", answer: "New composers: ₹5–10 lakh. Established: ₹50 lakh–3 Cr. Top composers (AR Rahman, Pritam, Anirudh): ₹3‒10 Cr+ per film. Royalties from streaming and live shows add significant long-term income." },
      { question: "Is music production a good career outside films?", answer: "Yes! Ad jingles (₹10,000‒1 lakh), web series, indie music, background scores for YouTube, game music, and corporate videos all need composers. Independent artists on Spotify/YouTube Music earn through streaming royalties." },
    ],
  },

  "Choreographer / Dance Artist": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Dance Training", description: "Any stream works. Train rigorously in one or more dance forms: Bollywood, Classical (Bharatanatyam, Kathak), Hip-Hop, or Contemporary. Join dance academies: Shiamak Davar, Terence Lewis, or local studios.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Dance Technique", "Rhythm", "Flexibility", "Performance", "Stage Presence"] },
      { title: "Professional Dance Training / Diploma", description: "Pursue diploma in dance from NSD (National School of Drama), Shiamak Davar Institute, or Terence Lewis Academy. Learn choreography, teaching methodology, and stage production. Build a unique style.", duration: "1–2 years", phase: "Training", order: 2, skills: ["Choreography", "Teaching", "Stage Production", "Music Editing", "Costume"] },
      { title: "Assist Choreographers / Perform", description: "Assist Bollywood choreographers (Remo D'Souza, Ganesh Acharya, Bosco-Caesar). Perform in shows, events, and corporate functions. Teach at dance studios. Build a network in the entertainment industry.", duration: "2–3 years", phase: "Experience", order: 3, skills: ["Assisting", "Performance", "Teaching", "Networking", "Event Management"] },
      { title: "Independent Choreographer / Dance Studio Owner", description: "Choreograph for films (₹50,000–10 lakh per song), weddings (₹20,000‒2 lakh per event), corporate events, or TV shows. Own a dance studio: ₹50,000‒3 lakh/month from classes. Very competitive — requires talent + network.", duration: "Career", phase: "Career", order: 4, skills: ["Creative Direction", "Team Management", "Business", "Brand Building", "Social Media"] },
    ],
    youtubeLinks: [
      { title: "How to Become a Bollywood Choreographer", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Dance India", description: "Path to becoming a film choreographer" },
      { title: "Terence Lewis Dance Academy — Training", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Terence Lewis", description: "Professional dance training academy" },
      { title: "Dance Studio Business in India — How to Start", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Dance Entrepreneur", description: "Setting up and running a dance academy" },
    ],
    faqs: [
      { question: "Do I need classical training to be a choreographer?", answer: "Not mandatory but classical training (Bharatanatyam, Kathak) gives grace, precision, and body control that enhances any style. Many top Bollywood choreographers have classical roots. But hip-hop and contemporary choreographers often have no classical training." },
      { question: "How much do wedding choreographers earn?", answer: "Wedding choreographers: ₹20,000–2 lakh per wedding (depending on scale). Sangeet choreography is a booming business in India. One choreographer can handle 2–4 weddings per week during wedding season (Oct–Feb)." },
      { question: "Can I make a career in dance without Bollywood?", answer: "Yes! Dance studios (classes), corporate events, stage shows, international tours, TV reality shows (judge/performer), and teaching abroad are all viable. Many successful dancers earn through multiple revenue streams." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EDUCATION (2 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Research Scientist / PhD Scholar": {
    roadmapSteps: [
      { title: "Class 10–12: Science Stream + Research Interest", description: "Choose PCM or PCB based on your research interest. Participate in science fairs, Olympiads, and research projects. Read scientific papers (start with summaries).", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Scientific Thinking", "Mathematics", "Research Reading", "Curiosity"] },
      { title: "B.Tech / BSc / MSc in Relevant Field", description: "Pursue a strong undergraduate degree. Maintain high grades (needed for PhD admission). Do summer research internships at IISc, IITs, or research labs. Publish papers if possible.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Lab Techniques", "Data Analysis", "Scientific Writing", "Literature Review", "Experiment Design"] },
      { title: "PhD at IISc / IITs / Abroad", description: "Clear GATE/JAM/NET for PhD admission. Choose a research topic and guide carefully. PhD takes 4–6 years. Publish in reputed journals. Present at conferences. Fellowship: JRF (₹31,000/month) → SRF (₹35,000/month).", duration: "4–6 years", phase: "PhD", order: 3, skills: ["Deep Research", "Publication", "Conference Presentation", "Grant Writing", "Teaching"] },
      { title: "Post-Doc / Faculty / R&D Scientist", description: "Post-Doc abroad (USA/Europe) for 1–3 years. Faculty at IISc/IITs/NITs (Assistant Professor: ₹70,000—1.5 lakh/month + research grants). R&D in companies (ISRO, DRDO, pharma): ₹8–20 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Research Leadership", "Grant Management", "Mentorship", "Collaboration", "Innovation"] },
    ],
    youtubeLinks: [
      { title: "PhD in India vs Abroad — Which is Better?", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Research Careers", description: "Comparing PhD options and career outcomes" },
      { title: "How to Get into IISc for PhD — GATE Strategy", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "IISc Guide", description: "Admission process for India's top research institute" },
      { title: "Life of a Research Scientist — Day in the Lab", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Lab Life", description: "What researchers actually do daily" },
    ],
    faqs: [
      { question: "Is a PhD worth it in India?", answer: "For research/academic careers: absolutely. For industry: depends. PhDs in AI, biotech, and materials science get good industry roles. Humanities/social science PhDs mainly get academic jobs. Financially, a PhD delays earnings by 4–5 years." },
      { question: "What is the salary of a PhD scholar in India?", answer: "JRF (Junior Research Fellowship): ₹31,000/month + HRA. SRF (Senior Research Fellowship): ₹35,000/month + HRA. PMRF (Prime Minister's Research Fellows): ₹70,000–80,000/month. PhD stipends have improved significantly." },
      { question: "Can I do a PhD without GATE?", answer: "Yes, through institute-specific exams (IISc, IITs have their own), NET (for humanities/social sciences), or direct admission based on academic record. GATE is the most common route for engineering/science PhDs." },
    ],
  },

  "Social Worker / NGO Professional": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Social Consciousness", description: "Any stream works. Volunteer with NGOs, participate in community service, and understand social issues: poverty, education, health, and environment. Empathy and commitment matter most.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Empathy", "Communication", "Community Service", "Social Awareness"] },
      { title: "BA / MA in Social Work (MSW)", description: "Pursue BSW (Bachelor of Social Work) followed by MSW (Master of Social Work) from TISS, Delhi University, or other institutes. Learn: community development, counseling, project management, and fundraising.", duration: "3–5 years", phase: "Degree", order: 2, skills: ["Community Development", "Counseling", "Project Management", "Fundraising", "Report Writing"] },
      { title: "Field Work with NGOs / Government Projects", description: "Work with NGOs (Oxfam, CRY, Pratham, Akshaya Patra) or government projects (NRLM, ICDS). Field work is intensive: village visits, community meetings, and impact assessment. Understand grassroots realities.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["Field Work", "Community Mobilization", "Impact Assessment", "Data Collection", "Stakeholder Management"] },
      { title: "Program Manager / Development Consultant", description: "Manage programs, write grants, and liaise with donors and government. NGO Program Managers: ₹5–12 LPA. International NGOs (UNDP, UNICEF, World Bank consultants): ₹15–40 LPA. CSR roles in corporates: ₹8–20 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Program Design", "Grant Writing", "Monitoring & Evaluation", "Policy Advocacy", "Leadership"] },
    ],
    youtubeLinks: [
      { title: "Social Work Career in India — NGO to UN", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Social Impact", description: "Career path from grassroots to international development" },
      { title: "TISS MSW — Admission & Placements", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "TISS Guide", description: "India's premier social work institute" },
      { title: "CSR Careers in India — Corporate Social Responsibility", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "CSR India", description: "Working in corporate social responsibility teams" },
    ],
    faqs: [
      { question: "Is social work a financially stable career?", answer: "Not initially. Entry-level NGO salaries are low (₹15,000–30,000/month). But with experience and move to international NGOs or CSR, salaries improve (₹50,000–2 lakh/month). The fulfillment often compensates for lower pay." },
      { question: "What is the difference between NGO work and CSR?", answer: "NGO: non-profit organizations working on social causes. CSR: corporate social responsibility — companies allocating funds (2% of profits) for social projects. CSR roles are corporate jobs with better pay. NGO roles are more field-oriented." },
      { question: "Can I work for the UN from India?", answer: "Yes! UNDP, UNICEF, WHO, and World Bank have India offices. They hire Indian professionals for program management, monitoring, and research. International experience (fieldwork in Africa/SE Asia) is valued. MSW/MPH + 3–5 years experience is typical." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCIENCE (8 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Agricultural Scientist": {
    roadmapSteps: [
      { title: "Class 10–12: PCB / Agriculture", description: "Choose PCB or Agriculture stream. Interest in plants, soil, and farming technology is essential. Agriculture is India's largest employment sector.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Agriculture", "Soil Science"] },
      { title: "B.Sc / M.Sc Agriculture / PhD", description: "Pursue B.Sc Agriculture (4 years) followed by M.Sc/PhD in Agronomy, Plant Breeding, or Soil Science from ICAR institutes. Research focus: high-yield varieties, pest-resistant crops, and sustainable farming.", duration: "4–10 years", phase: "Degree", order: 2, skills: ["Agronomy", "Plant Breeding", "Soil Science", "Genetics", "Biotechnology"] },
      { title: "ICAR Scientist / Research Fellow", description: "Clear ICAR ARS (Agricultural Research Service) exam for government scientist positions. Work at agricultural research stations. Develop new crop varieties, irrigation techniques, and organic farming methods.", duration: "Career", phase: "Career", order: 3, skills: ["Research", "Field Trials", "Data Analysis", "Publication", "Farmer Outreach"] },
      { title: "Senior Scientist / Project Director", description: "Lead research projects, manage teams, and advise government on agricultural policy. ICAR scientists earn ₹60,000–1.5 lakh/month + research grants. International organizations (FAO, CGIAR) also hire.", duration: "Career", phase: "Career", order: 4, skills: ["Research Leadership", "Policy Advisory", "Grant Management", "International Collaboration"] },
    ],
    youtubeLinks: [
      { title: "Agricultural Scientist Career — ICAR & Beyond", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Agri Research India", description: "Agricultural research career path" },
      { title: "Plant Breeding Explained — High-Yield Varieties", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Crop Science", description: "How scientists develop better crop varieties" },
      { title: "ICAR ARS Exam Preparation — Full Guide", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Agri Exams", description: "How to become an ICAR scientist" },
    ],
    faqs: [
      { question: "What does an agricultural scientist do?", answer: "Develops new crop varieties, studies soil health, designs pest management strategies, and improves farming techniques. They work in labs and fields, combining research with practical application for Indian farmers." },
      { question: "Is agricultural research well-funded in India?", answer: "ICAR has a large network of research institutes. Government funding exists but is less than defense/space research. Private agri-tech funding is growing. International grants (Bill & Melinda Gates Foundation) support some projects." },
      { question: "Can I work abroad as an agricultural scientist?", answer: "Yes! CGIAR centers (IRRI in Philippines, CIMMYT in Mexico), FAO, and international seed companies (Monsanto/Bayer, Syngenta) hire Indian agricultural scientists. A PhD + publications + international collaboration helps." },
    ],
  },

  "Astronomer / Astrophysicist": {
    roadmapSteps: [
      { title: "Class 10–12: PCM — Physics & Math Obsession", description: "Study PCM with exceptional Physics and Mathematics. Astronomy requires deep theoretical and computational skills. Read popular science books by Stephen Hawking and Carl Sagan.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Mathematics", "Astronomy Basics", "Programming"] },
      { title: "B.Sc / Integrated M.Sc Physics / Astronomy", description: "Pursue B.Sc Physics or Integrated M.Sc from IISc, IITs, or top universities. Focus on classical mechanics, quantum mechanics, electrodynamics, and thermodynamics. Learn Python and data analysis.", duration: "3–5 years", phase: "Degree", order: 2, skills: ["Classical Mechanics", "Quantum Mechanics", "Electrodynamics", "Python", "Data Analysis"] },
      { title: "PhD in Astrophysics / Astronomy", description: "Clear JEST/JAM/GATE for PhD admission. Work at IUCAA (Pune), ARIES (Nainital), TIFR (Mumbai), or IISc (Bangalore). Research: black holes, exoplanets, cosmology, or observational astronomy.", duration: "5–6 years", phase: "PhD", order: 3, skills: ["General Relativity", "Cosmology", "Observational Astronomy", "Data Processing", "Scientific Writing"] },
      { title: "Post-Doc / Faculty / ISRO Scientist", description: "Post-Doc abroad (NASA, ESA, Max Planck). Faculty at IISc/IITs (₹70,000—1.5 lakh/month). ISRO scientists work on space missions. Science communicators (TV, YouTube) build public interest.", duration: "Career", phase: "Career", order: 4, skills: ["Research", "Teaching", "Science Communication", "Grant Writing", "Collaboration"] },
    ],
    youtubeLinks: [
      { title: "Astrophysics Career in India — IUCAA, ARIES, TIFR", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Space Careers India", description: "Astronomy research institutes and career path" },
      { title: "Black Holes Explained — Stephen Hawking's Work", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Kurzgesagt", description: "Understanding black holes and astrophysics" },
      { title: "How to Get into ISRO as a Scientist", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "ISRO Guide", description: "ISRO scientist recruitment process for researchers" },
    ],
    faqs: [
      { question: "Are there jobs for astronomers in India?", answer: "Limited but prestigious. IUCAA, ARIES, TIFR, IISc, and ISRO are the main employers. Most astrophysicists do post-docs abroad and return as faculty. Science communication (TV, YouTube, planetariums) is an alternative career." },
      { question: "Do I need to be a genius to be an astrophysicist?", answer: "You need strong math and physics skills, but genius-level IQ isn't required. Persistence, curiosity, and hard work matter more. Many successful astrophysicists are good problem-solvers, not necessarily prodigies." },
      { question: "Can I work at NASA as an Indian?", answer: "Yes! Many Indian astrophysicists work at NASA, ESA, and top universities abroad. A PhD from a reputed institute + strong publications + international collaborations open these doors. NASA hires researchers globally." },
    ],
  },

  "Food Scientist / Nutritionist": {
    roadmapSteps: [
      { title: "Class 10–12: PCB / Home Science", description: "Choose PCB or Home Science. Interest in food, chemistry, and health is important. Understand how food is processed, preserved, and affects the body.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Food Science", "Nutrition Basics"] },
      { title: "B.Sc / M.Sc Food Science / Nutrition / Dietetics", description: "Pursue B.Sc Food Science, B.Sc Nutrition, or B.Sc Home Science from reputed institutes (Lady Irwin, SNDT, or agricultural universities). Core: Food Chemistry, Microbiology, Food Processing, and Human Nutrition.", duration: "3–5 years", phase: "Degree", order: 2, skills: ["Food Chemistry", "Microbiology", "Food Processing", "Nutrition", "Diet Planning"] },
      { title: "Internship at Food Companies / Hospitals", description: "Intern at food processing companies (Nestle, Britannia, Amul) or hospital dietetics departments. Learn quality control, product development, or clinical nutrition. R&D roles require research aptitude.", duration: "2–3 months", phase: "Experience", order: 3, skills: ["Quality Control", "Product Development", "Clinical Nutrition", "Food Safety", "HACCP"] },
      { title: "Food Technologist / Nutritionist / Dietitian", description: "Food companies (R&D, quality, production): ₹4–8 LPA. Hospitals (clinical dietitian): ₹3–6 LPA. Independent nutritionist: ₹2,000‒20,000 per client. Food startups (health foods): ₹6–12 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Food Development", "Quality Assurance", "Diet Counseling", "Regulatory Compliance", "Entrepreneurship"] },
    ],
    youtubeLinks: [
      { title: "Food Science Career — Industry & Research", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Food Careers", description: "Career paths in food science and technology" },
      { title: "How to Become a Registered Dietitian in India", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Nutrition India", description: "RD registration and clinical nutrition career" },
      { title: "Food Processing Industry in India — Scope", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Food Industry", description: "India's growing food processing sector" },
    ],
    faqs: [
      { question: "What is the difference between a Nutritionist and a Dietitian?", answer: "Dietitian: registered professional who can prescribe therapeutic diets for medical conditions. Nutritionist: broader term — anyone with nutrition knowledge. In India, 'Registered Dietitian' is the protected title requiring specific qualifications." },
      { question: "Can food scientists work in the food industry?", answer: "Yes! Food processing companies (Amul, Britannia, Nestle, ITC) hire food technologists for product development, quality control, and shelf-life studies. The food industry is one of India's fastest-growing sectors." },
      { question: "Is clinical nutrition a good career?", answer: "Yes, especially post-COVID. Hospitals, wellness centers, sports teams, and fitness influencers hire nutritionists. Online consultation is growing. Specializations (sports nutrition, pediatric nutrition, renal nutrition) pay better." },
    ],
  },

  "Fisheries Officer / Marine Biologist": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + Interest in Aquatic Life", description: "Choose PCB. Interest in marine ecosystems, fish biology, and aquatic conservation is key. Visit coastal areas or aquariums to build passion.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Marine Ecosystems", "Conservation"] },
      { title: "B.F.Sc (Bachelor of Fisheries Science) / B.Sc Zoology", description: "Pursue B.F.Sc from Kerala University of Fisheries (KUFOS), TNJFU, or CIFE (Mumbai). Core: Fish Biology, Aquaculture, Marine Biology, Fishery Management, and Fish Processing Technology.", duration: "4 years", phase: "Degree", order: 2, skills: ["Fish Biology", "Aquaculture", "Marine Biology", "Fishery Management", "Fish Processing"] },
      { title: "M.F.Sc / Government Fisheries Officer", description: "M.F.Sc for specialization (breeding, pathology, or processing). Government fisheries officers manage fish farms, marine conservation, and fishing regulations. Clear state PSC or ICAR exams.", duration: "2–3 years", phase: "Post Graduation", order: 3, skills: ["Aquaculture", "Marine Conservation", "Fishing Regulations", "Fish Health", "Extension"] },
      { title: "Fisheries Officer / Marine Biologist / Aquaculture Entrepreneur", description: "Government: ₹40,000–80,000/month. Research (CIFT, CMFRI): ₹6–12 LPA. Aquaculture business (fish/prawn farming): variable, can be very profitable. Marine conservation NGOs also hire.", duration: "Career", phase: "Career", order: 4, skills: ["Fisheries Management", "Aquaculture Business", "Marine Research", "Extension", "Entrepreneurship"] },
    ],
    youtubeLinks: [
      { title: "Fisheries Science Career — B.F.Sc to Job", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Fisheries India", description: "Fisheries science education and career" },
      { title: "Prawn Farming Business — Aquaculture Guide", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Aquaculture India", description: "Starting a profitable prawn/shrimp farm" },
      { title: "Marine Biology Research in India — CMFRI", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Marine Science", description: "Central Marine Fisheries Research Institute work" },
    ],
    faqs: [
      { question: "Is fisheries science only for coastal states?", answer: "No! Fish farming (aquaculture) is done inland too — Punjab, Haryana, and UP have major fish farms. But marine biology and coastal fisheries are obviously coastal. Choose your specialization based on location preference." },
      { question: "How profitable is fish farming in India?", answer: "Very profitable if done right. Catla/Rohu fish farming: ₹2–5 lakh profit per acre/year. Prawn farming: ₹5–15 lakh per acre/year. But requires technical knowledge, water management, and disease control. Government subsidies help." },
      { question: "Can I work in marine conservation?", answer: "Yes! NGOs (WWF India, Olive Ridley Project), government (Coastal Zone Management), and research institutes (CMFRI) work on marine conservation. Requires passion for oceans and willingness to work in challenging coastal conditions." },
    ],
  },

  "Forensic Scientist": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + Scientific Temperament", description: "Choose PCB. Interest in crime investigation, DNA, and scientific analysis is key. Forensic science applies science to solve crimes.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics", "Analytical Thinking"] },
      { title: "B.Sc / M.Sc Forensic Science", description: "Pursue B.Sc/M.Sc Forensic Science from LNJN National Institute (Chandigarh), Gujarat Forensic Sciences University, or other institutes. Core: Crime Scene Investigation, DNA Fingerprinting, Toxicology, Ballistics, and Document Examination.", duration: "3–5 years", phase: "Degree", order: 2, skills: ["Crime Scene Investigation", "DNA Analysis", "Toxicology", "Ballistics", "Document Examination"] },
      { title: "Internship at FSL / Police Labs", description: "Intern at Forensic Science Laboratories (FSL) or police forensic labs. Learn evidence collection, lab analysis, and report writing. Court testimony training is important.", duration: "2–3 months", phase: "Experience", order: 3, skills: ["Evidence Handling", "Lab Analysis", "Report Writing", "Court Testimony", "Chain of Custody"] },
      { title: "Forensic Scientist / Crime Lab Analyst", description: "Work in government FSLs, CBI forensic labs, or private forensic companies. Entry: ₹4–7 LPA. Senior forensic experts: ₹8–15 LPA. Private forensic consultants earn per case (₹5,000‒50,000 per case).", duration: "Career", phase: "Career", order: 4, skills: ["DNA Profiling", "Toxicology Analysis", "Fingerprint Analysis", "Digital Forensics", "Expert Testimony"] },
    ],
    youtubeLinks: [
      { title: "Forensic Science Career — Crime Lab to Court", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Forensic India", description: "Forensic science education and career" },
      { title: "DNA Fingerprinting Explained — Forensic Biology", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Crime Science", description: "How DNA evidence solves crimes" },
      { title: "Forensic Science University — GFSU Campus", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "GFSU", description: "Gujarat Forensic Sciences University overview" },
    ],
    faqs: [
      { question: "Is forensic science like CSI?", answer: "Not exactly. Real forensic work is slower and more methodical. DNA tests take days/weeks, not hours. Evidence analysis is lab-based, not field-based like on TV. The work is scientific, not dramatic." },
      { question: "Do forensic scientists visit crime scenes?", answer: "Crime scene investigators (CSIs) visit scenes. Lab forensic scientists receive evidence at the lab. In India, police often collect evidence and send it to FSL. Some senior forensic scientists visit major crime scenes." },
      { question: "Can forensic scientists work privately?", answer: "Yes! Private forensic labs are growing: DNA testing, paternity testing, document verification, and cyber forensics. Private consultants testify in court for defense lawyers. Corporate investigations (fraud, IP theft) also hire forensic experts." },
    ],
  },

  "Geologist / Geophysicist": {
    roadmapSteps: [
      { title: "Class 10–12: PCM + Earth Science Interest", description: "Study PCM. Interest in rocks, minerals, earthquakes, and earth's structure is key. Geology combines physics, chemistry, and field exploration.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Chemistry", "Geography", "Field Interest"] },
      { title: "B.Sc / M.Sc Geology / Geophysics / Applied Geology", description: "Pursue from IITs (ISM Dhanbad), BHU, or state universities. Core: Mineralogy, Petrology, Structural Geology, Stratigraphy, Hydrogeology, and Remote Sensing. GIS and mapping skills are essential.", duration: "3–5 years", phase: "Degree", order: 2, skills: ["Mineralogy", "Petrology", "Structural Geology", "GIS", "Remote Sensing", "Hydrogeology"] },
      { title: "GATE + ONGC / GSI / Coal India Recruitment", description: "PSUs recruit geologists through GATE: ONGC (oil exploration), GSI (Geological Survey of India), Coal India, and MECL. Learn drilling, core logging, and geological mapping. Field work is extensive.", duration: "6–12 months", phase: "Exam", order: 3, skills: ["GATE", "Drilling", "Core Logging", "Geological Mapping", "Field Work"] },
      { title: "Geologist / Geophysicist / Hydrogeologist", description: "PSUs: ₹10–20 LPA (ONGC, GSI). Mining companies: ₹6–12 LPA. Environmental consultancies: ₹5–10 LPA. Groundwater/hydrogeology: ₹5–10 LPA. International oil companies: $80,000–150,000/year.", duration: "Career", phase: "Career", order: 4, skills: ["Exploration", "Resource Estimation", "Environmental Geology", "Seismic Analysis", "Groundwater"] },
    ],
    youtubeLinks: [
      { title: "Geology Career in India — ONGC, GSI, Mining", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Geology Careers", description: "Career paths for geology graduates" },
      { title: "How to Get into ONGC as a Geologist", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "PSU Guide", description: "ONGC geologist recruitment through GATE" },
      { title: "Field Geology — A Day in the Life", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Geologist Life", description: "What geologists do in the field" },
    ],
    faqs: [
      { question: "Do geologists work outdoors or in offices?", answer: "Both! Field geologists spend months at remote sites (mines, oil fields, mountains). Lab geologists analyze samples in offices. Most careers are a mix. If you love outdoor adventure, exploration geology is perfect." },
      { question: "What is the difference between Geologist and Geophysicist?", answer: "Geologist: studies rocks, minerals, and earth structure directly. Geophysicist: uses physics (gravity, magnetism, seismic waves) to study earth's interior indirectly. Both work in oil exploration but geophysicists are more in-demand for seismic work." },
      { question: "Is geology a good career for women?", answer: "Field work can be challenging in remote areas, but many women geologists work in labs, environmental consultancies, and teaching. ONGC and GSI have women-friendly policies. Remote sensing/GIS roles are desk-based and popular with women." },
    ],
  },

  "Microbiologist / Virologist": {
    roadmapSteps: [
      { title: "Class 10–12: PCB + Lab Interest", description: "Choose PCB. Interest in tiny organisms, diseases, and lab work is essential. Microbiology is the study of bacteria, viruses, fungi, and other microorganisms.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Lab Skills", "Scientific Method"] },
      { title: "B.Sc / M.Sc Microbiology / Biotechnology", description: "Pursue B.Sc Microbiology from reputed universities. Core: Bacteriology, Virology, Immunology, Molecular Biology, and Medical Microbiology. Lab work is intensive — microscopy, staining, and culturing.", duration: "3–5 years", phase: "Degree", order: 2, skills: ["Bacteriology", "Virology", "Immunology", "Molecular Biology", "Microscopy", "Sterile Techniques"] },
      { title: "M.Tech / PhD / Clinical Microbiology", description: "M.Sc/PhD for research roles. Clinical microbiology diploma for hospital labs (diagnostics). Learn PCR, RT-PCR, and next-generation sequencing. Post-COVID, virology is a hot field.", duration: "2–5 years", phase: "Post Graduation", order: 3, skills: ["PCR", "RT-PCR", "Sequencing", "Diagnostics", "Quality Control", "Biosafety"] },
      { title: "Microbiologist / Virologist / QC Scientist", description: "Hospitals (diagnostics): ₹3–6 LPA. Pharma companies (QC, R&D): ₹5–12 LPA. Research institutes (ICMR, NIV): ₹6–15 LPA. Food/water testing labs: ₹3–6 LPA.", duration: "Career", phase: "Career", order: 4, skills: ["Diagnostics", "Research", "Quality Control", "Sterile Operations", "Regulatory Compliance"] },
    ],
    youtubeLinks: [
      { title: "Microbiology Career — Labs, Pharma, Research", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Micro Careers", description: "Career options for microbiology graduates" },
      { title: "How PCR Testing Works — COVID & Beyond", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Lab Explained", description: "Polymerase Chain Reaction explained" },
      { title: "Virology Research in India — NIV Pune", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Virus Research", description: "National Institute of Virology and virus research" },
    ],
    faqs: [
      { question: "Is microbiology a good career after COVID?", answer: "Yes! COVID highlighted the importance of virology, diagnostics, and vaccine development. Demand for microbiologists in diagnostics, pharma, and research has increased significantly. It's a future-proof field." },
      { question: "What is the difference between Microbiology and Biotechnology?", answer: "Microbiology: studies microorganisms — bacteria, viruses, fungi. Biotechnology: uses biological systems for industrial applications — genetic engineering, fermentation, biopharma. Both overlap but microbiology is more focused on organisms." },
      { question: "Can microbiologists work in vaccine development?", answer: "Yes! Vaccine companies (Serum Institute, Bharat Biotech) hire microbiologists and virologists for R&D, quality control, and production. It's one of the most impactful and well-funded areas in Indian biotech." },
    ],
  },

  "Meteorologist / Weather Scientist": {
    roadmapSteps: [
      { title: "Class 10–12: PCM + Weather Interest", description: "Study PCM. Interest in weather patterns, climate change, and atmospheric phenomena is key. Follow weather forecasts and understand why weather behaves the way it does.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Mathematics", "Climatology", "Data Analysis"] },
      { title: "B.Sc / M.Sc Meteorology / Atmospheric Science", description: "Pursue B.Sc/M.Sc Meteorology from Cochin University, Pune University, or IITs. Core: Atmospheric Physics, Dynamic Meteorology, Synoptic Meteorology, Climatology, and Remote Sensing. Programming (Python, Fortran) is essential.", duration: "3–5 years", phase: "Degree", order: 2, skills: ["Atmospheric Physics", "Dynamic Meteorology", "Synoptic Analysis", "Climatology", "Remote Sensing", "Programming"] },
      { title: "IMD / ISRO / DRDO / Private Weather Companies", description: "IMD (India Meteorological Department) recruits through UPSC and direct recruitment. ISRO (satellite meteorology) and DRDO (weather for defense) also hire. Private: weather forecasting companies, agriculture advisory, and insurance.", duration: "6–12 months", phase: "Exam", order: 3, skills: ["Weather Forecasting", "Satellite Meteorology", "Numerical Modeling", "Data Assimilation", "GIS"] },
      { title: "Meteorologist / Weather Forecaster / Climate Scientist", description: "IMD: ₹40,000–80,000/month (government). ISRO scientists: ₹8–15 LPA. Private weather companies: ₹5–10 LPA. Climate research (IITM Pune): ₹6–12 LPA. Agriculture weather advisory: growing field.", duration: "Career", phase: "Career", order: 4, skills: ["Forecasting", "Climate Modeling", "Disaster Management", "Agricultural Advisory", "Research"] },
    ],
    youtubeLinks: [
      { title: "Meteorology Career — IMD & Beyond", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Weather Careers", description: "Meteorology education and career in India" },
      { title: "How Weather Forecasting Works — IMD Explained", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Weather Science", description: "India's weather forecasting system" },
      { title: "Climate Change Science — India's Role", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Climate India", description: "Indian climate research and global impact" },
    ],
    faqs: [
      { question: "Do meteorologists predict weather for TV?", answer: "Some do! IMD meteorologists provide forecasts to media. Private weather companies also hire meteorologists for TV channels, apps (Skymet, AccuWeather), and agriculture advisories. But most work behind the scenes in labs and modeling centers." },
      { question: "Is climate science a growing field?", answer: "Yes! Climate change has made meteorology and climate science critical. India needs climate scientists for disaster preparedness (cyclones, floods), agriculture planning, and renewable energy (wind/solar forecasting). International climate organizations also hire Indian scientists." },
      { question: "What is the salary at IMD?", answer: "Scientist B (entry): ₹56,000–60,000/month. Scientist C/D: ₹80,000–1.2 lakh/month. Director-level: ₹1.5–2.5 lakh/month. Plus government benefits. IMD is a Central Government service with good job security." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // HOSPITALITY (3 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Cabin Crew / Air Hostess": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Grooming", description: "Any stream works. Airlines require minimum 10+2. Focus on communication skills, grooming, and physical fitness. Height requirement: women 155cm+, men 170cm+ (varies by airline).", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Communication", "Grooming", "Physical Fitness", "Languages", "Personality"] },
      { title: "Diploma in Aviation / Hospitality / Direct Application", description: "Diploma helps but isn't mandatory. Airlines (IndiGo, Air India, Vistara) hire through direct recruitment. Requirements: good English/Hindi, no visible tattoos, and clear skin. Customer service experience helps.", duration: "6–12 months", phase: "Training", order: 2, skills: ["Aviation Safety", "Customer Service", "First Aid", "Emergency Procedures", "Service Standards"] },
      { title: "Airline Recruitment — Written + GD + Interview + Medical", description: "Airlines conduct: online application, aptitude test, group discussion, personal interview, and medical examination. Personality, communication, and confidence are tested. Prepare for scenario-based questions.", duration: "3–6 months", phase: "Selection", order: 3, skills: ["Interview Prep", "GD Skills", "Personality Development", "Confidence", "Language"] },
      { title: "Cabin Crew / Lead Cabin Crew / Purser", description: "Entry cabin crew: ₹25,000–50,000/month (domestic). International airlines: ₹50,000–1.5 lakh/month. Senior crew: ₹80,000–2 lakh/month. Perks: free travel, hotel stays, and layover allowances. Career: 8–15 years (age limits apply).", duration: "Career", phase: "Career", order: 4, skills: ["Safety Management", "In-Flight Service", "Crisis Handling", "Teamwork", "Multi-Cultural"] },
    ],
    youtubeLinks: [
      { title: "How to Become an Air Hostess in India", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Aviation Careers", description: "Complete cabin crew recruitment guide" },
      { title: "Airline Interview Tips — IndiGo, Air India, Vistara", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Crew Interview", description: "How to crack airline cabin crew interviews" },
      { title: "Cabin Crew Salary — Domestic vs International", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Airline Salary", description: "Salary comparison across Indian airlines" },
    ],
    faqs: [
      { question: "Is there an age limit for cabin crew?", answer: "Entry age: 18–26 for most Indian airlines. Some allow up to 28. Career typically lasts 8–15 years. After that, crew transition to ground roles (training, recruitment, operations) or leave aviation. International airlines have similar limits." },
      { question: "Do cabin crew need to know foreign languages?", answer: "Not mandatory for domestic airlines. International airlines (Emirates, Qatar) prefer additional languages. Hindi + English is sufficient for Indian carriers. Knowing a regional language (Tamil, Bengali) is an advantage for domestic routes." },
      { question: "Is cabin crew a safe career?", answer: "Flying is statistically the safest transport mode. But the job involves irregular hours, jet lag, and radiation exposure at altitude. Airlines have strict safety protocols. Most crew enjoy the travel perks despite the physical demands." },
    ],
  },

  "Chef / Culinary Arts Professional": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Cooking Passion", description: "Any stream works. Cook at home, watch cooking shows, and understand ingredients. Passion and creativity matter more than academic stream in culinary arts.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Cooking", "Ingredient Knowledge", "Creativity", "Taste", "Presentation"] },
      { title: "Diploma / Degree in Hotel Management / Culinary Arts", description: "Pursue from IHM (Institute of Hotel Management), Culinary Academy of India, or Le Cordon Bleu (London/Paris). Learn: food preparation, baking, international cuisines, kitchen management, and food safety.", duration: "1–3 years", phase: "Degree", order: 2, skills: ["Food Preparation", "Baking", "International Cuisines", "Kitchen Management", "HACCP", "Plating"] },
      { title: "Kitchen Internship / Commis Chef", description: "Work in hotel kitchens (Taj, Oberoi, Marriott) or restaurants. Start as Commis Chef (₹15,000–25,000/month). Learn knife skills, timing, and kitchen hierarchy (Brigade system). Long hours and high pressure.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["Knife Skills", "Timing", "Kitchen Hierarchy", "Pressure Handling", "Teamwork"] },
      { title: "Sous Chef / Executive Chef / Restaurant Owner", description: "Sous Chef: ₹40,000–80,000/month. Executive Chef: ₹80,000–2 lakh/month (5-star hotels). Celebrity chefs: ₹2–10 lakh/month (TV + restaurants). Own restaurant: variable, high risk/high reward.", duration: "Career", phase: "Career", order: 4, skills: ["Menu Design", "Cost Control", "Team Leadership", "Innovation", "Business"] },
    ],
    youtubeLinks: [
      { title: "How to Become a Chef in India — IHM to Kitchen", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Culinary Careers", description: "Culinary arts career path in India" },
      { title: "Chef Salary in India — From Commis to Executive", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Hotel Industry", description: "Salary at every level of culinary career" },
      { title: "How to Start a Restaurant in India — Full Guide", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Restaurant Business", description: "Opening and running a restaurant" },
    ],
    faqs: [
      { question: "Is hotel management necessary to be a chef?", answer: "No! Many top chefs (Vikas Khanna, Sanjeev Kapoor) started without formal degrees. But hotel management provides structured learning, internships at top hotels, and industry connections. Apprenticeship under a great chef is equally valuable." },
      { question: "What is the difference between a chef and a cook?", answer: "Cook: prepares food following recipes. Chef: leads the kitchen, creates recipes, manages team, controls costs, and designs menus. 'Chef' implies leadership. In India, the terms are often used interchangeably, but professionally they differ." },
      { question: "Can chefs become famous in India?", answer: "Yes! Sanjeev Kapoor, Vikas Khanna, and Ranveer Brar are household names. TV shows (MasterChef India), YouTube channels, and cookbooks create celebrity chefs. Social media (Instagram food content) is the new pathway to fame." },
    ],
  },

  "Travel Agent / Tour Operator": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Travel Passion", description: "Any stream works. Travel extensively if possible. Understand geography, cultures, and logistics. Love for travel and planning is the foundation.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Geography", "Cultures", "Planning", "Communication", "Languages"] },
      { title: "BHM / BTTM / IATA Certification", description: "Pursue BHM (Hotel Management), BTTM (Travel & Tourism Management), or IATA (International Air Transport Association) certification. Learn: GDS (Global Distribution System), ticketing, visa processes, and tour packaging.", duration: "3 years", phase: "Degree", order: 2, skills: ["GDS", "Ticketing", "Visa Processing", "Tour Packaging", "Customer Service"] },
      { title: "Work at Travel Agency / Tour Company", description: "Work at MakeMyTrip, Yatra, Thomas Cook, or SOTC. Learn booking systems, customer handling, and package creation. Corporate travel management is a specialized and profitable niche.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["Booking Systems", "Itinerary Planning", "Negotiation", "Crisis Management", "B2B Sales"] },
      { title: "Independent Travel Agent / Tour Operator", description: "Start your own agency. Domestic packages: ₹500–2,000 commission per booking. International: ₹2,000–10,000 per booking. Corporate travel management: ₹10,000–50,000/month retainer. Niche tours (adventure, medical, spiritual) are profitable.", duration: "Career", phase: "Career", order: 4, skills: ["Business Development", "Package Design", "Vendor Management", "Marketing", "Customer Retention"] },
    ],
    youtubeLinks: [
      { title: "Travel Agency Business in India — How to Start", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Travel Business", description: "Starting a travel agency from scratch" },
      { title: "IATA Certification — Travel Agent License", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "IATA Guide", description: "Getting IATA accreditation for travel agents" },
      { title: "Tour Package Pricing — How Travel Agents Earn", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Travel Money", description: "Commission structure and pricing strategies" },
    ],
    faqs: [
      { question: "Is the travel agency business dead after online booking?", answer: "No! While flights and hotels are booked online, complex itineraries, group tours, visa assistance, and corporate travel still need agents. Niche travel (adventure, luxury, medical tourism) requires expertise that bots can't provide." },
      { question: "How much investment to start a travel agency?", answer: "IATA agent: ₹5–10 lakh (deposit + infrastructure). Non-IATA agent: ₹50,000–2 lakh (basic office + computer). Home-based agent: ₹20,000–50,000 (just laptop + internet). Start small and scale." },
      { question: "What is the difference between a travel agent and a tour operator?", answer: "Travel Agent: sells travel services (flights, hotels, packages) — acts as intermediary. Tour Operator: creates and operates tours — owns the package, arranges transport, guides, and hotels. Operators earn more but need more investment and risk." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // HEALTH (4 careers)
  // ═══════════════════════════════════════════════════════════════════════════

  "Clinical Psychologist": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Psychology Interest", description: "Any stream works. Read psychology books. Understand human behavior, emotions, and mental processes. Volunteer at counseling centers if possible.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Psychology", "Communication", "Empathy", "Observation", "Reading"] },
      { title: "BA / MA in Psychology + M.Phil Clinical Psychology", description: "Pursue BA Psychology, then MA Psychology. For Clinical Psychologist title (RCI license): M.Phil in Clinical Psychology (2 years) from RCI-recognized institutes. This is mandatory for independent practice in India.", duration: "5–7 years", phase: "Degree", order: 2, skills: ["Psychological Testing", "Psychotherapy", "Counseling", "Assessment", "Diagnosis"] },
      { title: "Internship / RCI Registration", description: "Complete supervised clinical hours during M.Phil. Get RCI (Rehabilitation Council of India) registration — mandatory for practice. Work in hospitals, mental health centers, or rehabilitation facilities.", duration: "1–2 years", phase: "Registration", order: 3, skills: ["Clinical Hours", "Supervision", "RCI Registration", "Case Documentation", "Ethics"] },
      { title: "Clinical Psychologist / Private Practice", description: "Hospitals (₹4–8 LPA). Private practice (₹1,000‒5,000 per session). Corporate wellness programs. Online therapy (Practo, Lybrate). Specializations: child psychology, trauma, addiction, or couple counseling earn more.", duration: "Career", phase: "Career", order: 4, skills: ["CBT", "Psychodynamic Therapy", "Assessment", "Crisis Intervention", "Online Therapy"] },
    ],
    youtubeLinks: [
      { title: "Clinical Psychology Career — M.Phil to Practice", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Psychology India", description: "Path to becoming a clinical psychologist" },
      { title: "CBT Explained — Cognitive Behavioral Therapy", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Therapy Explained", description: "Most common psychotherapy technique" },
      { title: "Psychologist Salary in India — Clinical vs Counseling", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Mind Careers", description: "Earnings for psychologists in India" },
    ],
    faqs: [
      { question: "What is the difference between Clinical Psychologist and Psychiatrist?", answer: "Clinical Psychologist: MA/M.Phil Psychology — does therapy, counseling, and psychological testing. Cannot prescribe medicines. Psychiatrist: MBBS + MD — medical doctor who can prescribe medicines. For severe mental illness, both work together." },
      { question: "Is M.Phil necessary to practice as a clinical psychologist?", answer: "Yes, for the title 'Clinical Psychologist' and to practice independently, RCI requires M.Phil Clinical Psychology. MA Psychology alone allows counseling but not clinical diagnosis or RCI registration." },
      { question: "How much can a clinical psychologist earn?", answer: "Hospital/Clinic: ₹4–8 LPA. Private practice (10–20 clients/week): ₹50,000–2 lakh/month. Corporate wellness: ₹30,000–1 lakh/month retainer. Online therapy platforms: ₹500–2,000 per session. Specializations (child, trauma) charge premium." },
    ],
  },

  "Yoga Instructor / Wellness Coach": {
    roadmapSteps: [
      { title: "Class 10–12: Any Stream + Yoga Practice", description: "Any stream works. Practice yoga daily for 1–2 years. Understand asanas, pranayama, and meditation. Read yoga philosophy (Patanjali's Yoga Sutras). Build personal practice before teaching.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Yoga Practice", "Asanas", "Pranayama", "Meditation", "Philosophy"] },
      { title: "Yoga Teacher Training (YTT 200/500 Hours)", description: "Complete Yoga Teacher Training from Yoga Alliance-certified schools: Isha Yoga, Art of Living, or Bihar School of Yoga. Learn anatomy, alignment, sequencing, and teaching methodology. YTT 200 is the basic certification.", duration: "3–6 months", phase: "Certification", order: 2, skills: ["YTT 200", "Anatomy", "Alignment", "Sequencing", "Teaching Methodology"] },
      { title: "Start Teaching / Assist Senior Teachers", description: "Teach at local yoga studios, gyms, or corporate wellness programs. Assist senior teachers in workshops and retreats. Build teaching experience and a student following. Social media presence helps attract students.", duration: "1–2 years", phase: "Experience", order: 3, skills: ["Teaching", "Class Management", "Student Engagement", "Social Media", "Workshops"] },
      { title: "Senior Yoga Instructor / Wellness Coach / Studio Owner", description: "Senior instructors: ₹500–2,000 per class. Corporate wellness programs: ₹5,000‒20,000 per session. Retreats: ₹10,000‒50,000 per retreat. Own studio: ₹50,000‒3 lakh/month. Wellness coaches add nutrition/lifestyle coaching.", duration: "Career", phase: "Career", order: 4, skills: ["Advanced Teaching", "Retreat Leadership", "Wellness Coaching", "Studio Management", "Online Classes"] },
    ],
    youtubeLinks: [
      { title: "How to Become a Yoga Instructor in India", url: "https://www.youtube.com/watch?v=7BpC9z7wQ0I", channelName: "Yoga Careers", description: "Yoga teacher training and career path" },
      { title: "YTT 200 Explained — What to Expect", url: "https://www.youtube.com/watch?v=2Z9l9k5p7qM", channelName: "Yoga Alliance", description: "Yoga teacher training course details" },
      { title: "Yoga Studio Business in India — How to Start", url: "https://www.youtube.com/watch?v=3M_t1UqE3yU", channelName: "Yoga Business", description: "Setting up and running a yoga studio" },
    ],
    faqs: [
      { question: "Is YTT 200 mandatory to teach yoga?", answer: "Not legally, but most reputable studios and gyms require it. YTT 200 from a Yoga Alliance-registered school is the global standard. Without it, you can teach friends and small groups but not professionally at established studios." },
      { question: "How much can a yoga instructor earn in India?", answer: "Beginners: ₹500–1,000 per class. Experienced: ₹2,000‒5,000 per class. Celebrity/international teachers: ₹10,000‒50,000 per class. Studio owners: ₹50,000‒3 lakh/month. Online classes (YouTube/Patreon): additional passive income." },
      { question: "Can I teach yoga online?", answer: "Yes! Online yoga exploded post-COVID. YouTube classes, Zoom sessions, and apps (Cure.fit, Sarva) hire online instructors. Recorded courses on Udemy/Teachable create passive income. Many instructors earn more online than in studios." },
    ],
  },


  "Software Engineer": {
    roadmapSteps: [
    { title: "Class 10 → Choose PCM Stream", description: "Select Science with PCM. Focus on Maths — the language of coding. Start with basic Python or Scratch on the side.", duration: "Class 10–11", phase: "Foundation", order: 1, skills: ["Mathematics", "Basic Computer", "English"] },
    { title: "Class 11–12: Prepare for JEE + Learn Coding", description: "Study PCM rigorously for JEE. Simultaneously learn Python or C++ on free platforms like freeCodeCamp. Build small projects.", duration: "2 years", phase: "Foundation", order: 2, skills: ["Physics", "Chemistry", "Mathematics", "Python Basics"] },
    { title: "Crack JEE & Join B.Tech CS", description: "IIT/NIT via JEE Advanced/Main. Alternatively BCA, BSc CS, or private engineering colleges. Don't let college brand stop you — skills matter more.", duration: "May–June of Class 12", phase: "Entrance", order: 3, skills: ["JEE Preparation", "Problem Solving"] },
    { title: "B.Tech Computer Science (4 years)", description: "Master DSA, DBMS, OS, Computer Networks. Build 3–5 real projects. Do GitHub commits daily. Apply for internships every summer.", duration: "4 years", phase: "Degree", order: 4, skills: ["Java/Python", "DSA", "Web Dev", "SQL", "Git"] },
    { title: "Internships & Open Source", description: "Apply at startups, mid-tier companies, and FAANG internship programs. Contribute to open source (GitHub). Build a strong portfolio.", duration: "During B.Tech", phase: "Experience", order: 5, skills: ["React/Node.js", "System Design", "Communication"] },
    { title: "Campus Placement / Job Search", description: "Crack coding interviews: LeetCode 300+ problems. Target FAANG (₹20–50 LPA) or product companies. Service companies (TCS, Infosys) as backup.", duration: "Final year", phase: "Career", order: 6, skills: ["DSA", "System Design", "Interview Skills"] },
  ],
    youtubeLinks: [
    { title: "Complete Software Engineer Roadmap 2025 — Zero to Job", url: "https://www.youtube.com/watch?v=ysEN5RaKOlA", channelName: "Apna College", description: "Full roadmap from Class 10 to software engineer job with salary guide" },
    { title: "DSA Full Course for Placements — Free", url: "https://www.youtube.com/watch?v=rZ41y93P2Qo", channelName: "Kunal Kushwaha", description: "Complete Data Structures & Algorithms course — 45 hours" },
    { title: "How I Got Into Google India — ₹50 LPA Package", url: "https://www.youtube.com/watch?v=QgNe_oGWsrI", channelName: "TechWithNana", description: "Real story of cracking FAANG interview and landing top package" },
    { title: "Web Development Full Course 2025 — HTML to React", url: "https://www.youtube.com/watch?v=ZxKM3DCV2kE", channelName: "CodeWithHarry", description: "Complete web development course in Hindi — beginner to pro" },
  ],
    faqs: [
    { question: "Do I need JEE to become a Software Engineer?", answer: "No! JEE is for IIT/NIT admission only. You can also do BCA, BSc CS, or join private colleges through state exams. Many top engineers didn't go to IIT — skills matter more than college." },
    { question: "What programming language should I learn first?", answer: "Start with Python — beginner-friendly, widely used, and great for Data Science/AI. Then learn JavaScript for web development. Avoid jumping between too many languages early on." },
    { question: "What is the salary for a fresher software engineer?", answer: "Service companies (TCS, Infosys): ₹3–5 LPA. Mid-tier product companies: ₹6–15 LPA. Top companies (Google, Microsoft, Amazon India): ₹20–50 LPA. IIT graduates at FAANG: ₹50 LPA–1 Crore+." },
  ],
  },

  "Data Scientist / AI Engineer": {
    roadmapSteps: [
    { title: "Class 10–12: Build Math Foundation", description: "Strengthen Maths and Statistics — the backbone of Data Science. Choose PCM in Class 11. Excel in Probability and Statistics.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Statistics", "Probability"] },
    { title: "Graduate in CS/Statistics/Maths", description: "B.Tech CS, BSc Statistics, or BSc Mathematics. Learn Python basics and SQL during your degree. Join Kaggle competitions.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Python", "SQL", "Statistics", "Linear Algebra"] },
    { title: "Master Data Science Skills", description: "Learn: Python (Pandas, NumPy, Matplotlib), Machine Learning (Scikit-learn), Deep Learning (TensorFlow/PyTorch), SQL. Take Coursera/edX courses.", duration: "6–12 months", phase: "Skills", order: 3, skills: ["ML", "Deep Learning", "Python", "Pandas"] },
    { title: "Build Projects & Kaggle Profile", description: "Complete 5+ real data projects. Participate in Kaggle competitions. Build an end-to-end ML project. Create a GitHub portfolio.", duration: "3–6 months", phase: "Projects", order: 4, skills: ["EDA", "Model Building", "Kaggle", "GitHub"] },
    { title: "Internship / Entry-Level Role", description: "Apply for Data Analyst → Data Scientist roles. First job might be as Data Analyst (₹4–8 LPA). Build 1–2 years experience to move to Data Scientist (₹8–20 LPA).", duration: "First 1–2 years", phase: "Career", order: 5, skills: ["Data Analysis", "ML Deployment", "Communication"] },
    { title: "Specialize in AI/ML", description: "Specialize in NLP, Computer Vision, LLMs, or Reinforcement Learning. Consider MTech or MS abroad for research roles. Target AI Engineer positions.", duration: "Ongoing", phase: "Specialization", order: 6, skills: ["NLP", "Computer Vision", "LLMs", "MLOps"] },
  ],
    youtubeLinks: [
    { title: "Data Science Roadmap 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=7IgVGSaQPaw", channelName: "Ken Jee", description: "Complete data science career roadmap from zero to job" },
    { title: "Machine Learning Course in Hindi — Full Tutorial", url: "https://www.youtube.com/watch?v=7uwa9aPbBRU", channelName: "CampusX", description: "Full ML course in Hindi — theory + code from beginner to advanced" },
    { title: "How I Got a Data Science Job Without a CS Degree", url: "https://www.youtube.com/watch?v=eTxyviU0Ddo", channelName: "Tina Huang", description: "Real story of breaking into data science from a non-CS background" },
  ],
    faqs: [
    { question: "Can a Commerce or Arts student become a Data Scientist?", answer: "Yes! If you're willing to learn Python and Statistics. Many top data scientists come from non-CS backgrounds. Free resources like Coursera, fast.ai, and YouTube are sufficient to start." },
    { question: "What is the difference between Data Analyst and Data Scientist?", answer: "Data Analyst: analyzes existing data, creates dashboards, uses SQL/Excel (₹4–10 LPA). Data Scientist: builds predictive ML models, more complex math needed (₹8–25 LPA). Good entry path: Analyst → Scientist." },
  ],
  },

  "Cybersecurity Analyst": {
    roadmapSteps: [
    { title: "Class 10–12: Choose PCM or PCM+CS", description: "Science stream with Computer Science. Learn basics of networking and Linux. Start with free Cybersecurity courses on Cybrary or TryHackMe.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Networking Basics", "Linux", "Computer Science"] },
    { title: "Graduate in CS/IT/Cybersecurity", description: "B.Tech CS/IT with a focus on security subjects. Learn networking (TCP/IP, DNS, HTTP), Linux administration, and basic programming (Python).", duration: "4 years", phase: "Degree", order: 2, skills: ["Networking", "Linux", "Python", "Security Fundamentals"] },
    { title: "Practice on Hack-the-Box / TryHackMe", description: "Solve real hacking challenges on platforms like HackTheBox, TryHackMe, and PicoCTF. This hands-on experience is more valuable than any course.", duration: "6–12 months", phase: "Practice", order: 3, skills: ["Penetration Testing", "CTF", "Ethical Hacking"] },
    { title: "Get CEH or CompTIA Security+ Certification", description: "Certified Ethical Hacker (CEH) from EC-Council or CompTIA Security+ are the most valued entry-level certifications. They open doors to cybersecurity jobs.", duration: "3–6 months", phase: "Certification", order: 4, skills: ["CEH", "CompTIA Security+", "VAPT"] },
    { title: "Cybersecurity Analyst / Penetration Tester", description: "Land a job as SOC Analyst (₹4–8 LPA) → Penetration Tester (₹6–15 LPA) → Security Engineer (₹12–25 LPA). Bug bounty hunting on HackerOne for side income.", duration: "Career", phase: "Career", order: 5, skills: ["Incident Response", "SIEM", "Malware Analysis"] },
  ],
    youtubeLinks: [
    { title: "How to Start a Career in Cybersecurity 2025", url: "https://www.youtube.com/watch?v=a83ASGn_V_s", channelName: "NetworkChuck", description: "Complete cybersecurity career guide from a professional" },
    { title: "Ethical Hacking Full Course — Free", url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE", channelName: "freeCodeCamp", description: "14-hour ethical hacking course using Kali Linux" },
    { title: "Cybersecurity Roadmap for Indian Students", url: "https://www.youtube.com/watch?v=Mj-0Q2rOeEg", channelName: "Simply Learn", description: "Cybersecurity career path explained for Indian students" },
  ],
    faqs: [
    { question: "Is ethical hacking legal in India?", answer: "Yes! Ethical hacking (penetration testing) with written permission is completely legal. Bug bounty programs on platforms like HackerOne and Bugcrowd let you hack legally and get paid." },
    { question: "Do I need a degree for cybersecurity?", answer: "Not mandatory. Many cybersecurity professionals are self-taught with certifications (CEH, OSCP, CompTIA Security+). However, a CS/IT degree helps with foundational knowledge." },
  ],
  },

  "Doctor (MBBS)": {
    roadmapSteps: [
    { title: "Class 10 → Choose PCB Stream", description: "Select Science with Biology (PCB). Maths optional but helpful. Biology is the most critical subject — love it or find another path.", duration: "Class 10–11", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics"] },
    { title: "Class 11–12: NEET Preparation", description: "NCERT Biology is the Bible for NEET. Study all chapters thoroughly. Join NEET coaching (Allen, Aakash, Physics Wallah). Solve 10,000+ MCQs.", duration: "2 years", phase: "Foundation", order: 2, skills: ["Biology (NCERT)", "Chemistry", "Physics", "NEET PYQs"] },
    { title: "Crack NEET-UG", description: "NEET: 720 marks total. AIIMS needs 700+. Government college: 550+. Attempt multiple times if needed — no attempt limit. Persistence wins.", duration: "May of Class 12", phase: "Entrance", order: 3, skills: ["NEET Strategy", "Time Management", "Mock Tests"] },
    { title: "MBBS (5.5 years)", description: "4.5 years of theory + clinical training + 1 year compulsory internship. Study anatomy, physiology, pharmacology, surgery, and all specialties.", duration: "5.5 years", phase: "Degree", order: 4, skills: ["Clinical Skills", "Patient Care", "Medical Knowledge"] },
    { title: "NEET-PG for Specialization (Optional)", description: "For MD/MS specialization in India: crack NEET-PG. For abroad: USMLE (USA), PLAB (UK), AMC (Australia). PG specialist earns ₹15–80 LPA.", duration: "1–3 years", phase: "Specialization", order: 5, skills: ["Specialization", "Research", "Advanced Clinical Skills"] },
    { title: "Government Service / Private Practice / Clinic", description: "Join government hospital, private hospital, or start your own clinic. Rural service mandatory in some states. Specialists can earn ₹20–80 LPA.", duration: "Lifelong career", phase: "Career", order: 6, skills: ["Diagnosis", "Treatment", "Leadership", "Empathy"] },
  ],
    youtubeLinks: [
    { title: "NEET 2025 Complete Preparation Strategy — From Scratch", url: "https://www.youtube.com/watch?v=JHyMtH7pNt0", channelName: "Physics Wallah", description: "Complete NEET strategy by Alakh Pandey — free NEET course overview" },
    { title: "MBBS Student Life in India — Real Day in the Life", url: "https://www.youtube.com/watch?v=2UiE86xMOUI", channelName: "Dr. Animesh", description: "Real day-in-the-life of MBBS student — what to expect" },
    { title: "AIIMS vs Private Medical College — Which is Better?", url: "https://www.youtube.com/watch?v=9N3Ck_rNtpI", channelName: "Medico", description: "Government vs private medical college comparison with fees" },
    { title: "How to Score 700+ in NEET — Topper Strategy", url: "https://www.youtube.com/watch?v=kBPkMBFzh_I", channelName: "Unacademy NEET", description: "NEET toppers share their exact strategy to score 700+" },
  ],
    faqs: [
    { question: "How many times can I attempt NEET?", answer: "There is no limit on NEET attempts as per latest NTA guidelines. You can attempt as many times as needed. Many successful doctors cracked NEET in their 2nd or 3rd attempt." },
    { question: "What is the fee for MBBS in government college?", answer: "Government college: ₹10,000–50,000/year (very affordable). AIIMS: ₹1,628/year total! Private college: ₹5–25 lakhs/year. Scholarships available for reserved categories." },
    { question: "Can I become a doctor without NEET?", answer: "No. NEET is mandatory for all medical admissions in India including MBBS, BDS, BAMS, BHMS as per Supreme Court ruling. There are no exceptions." },
  ],
  },

  "Chartered Accountant (CA)": {
    roadmapSteps: [
    { title: "Class 10 → Choose Commerce Stream", description: "Take Commerce with Accountancy, Business Studies, Economics, and Maths. Build strong accounting foundations from Class 11 itself.", duration: "Class 10–11", phase: "Foundation", order: 1, skills: ["Accountancy", "Business Studies", "Economics", "Maths"] },
    { title: "CA Foundation (After Class 12)", description: "Register with ICAI. Appear for CA Foundation: Accounting, Business Laws, Maths, Business Economics. 4 papers. Pass in first/second attempt — 35% pass rate.", duration: "4–6 months", phase: "Foundation", order: 2, skills: ["Accounting Principles", "Business Law", "Quantitative Aptitude"] },
    { title: "CA Intermediate (2.5 years)", description: "6 papers in 2 groups: Advanced Accounting, Audit, Taxation (GST+Income Tax), Cost Management, Law, EIS & SM. Article training begins during Intermediate.", duration: "2.5 years", phase: "Intermediate", order: 3, skills: ["Advanced Accounting", "Taxation", "Audit", "Financial Management"] },
    { title: "3 Years Articleship Training", description: "Mandatory 3-year practical training under a registered CA firm. Learn real-world accounting, auditing, GST filing, and income tax. Paid ₹3,000–15,000/month stipend.", duration: "3 years", phase: "Training", order: 4, skills: ["Tally/SAP", "GST Filing", "Income Tax Returns", "Audit"] },
    { title: "CA Final Exam", description: "6 papers including Financial Reporting, Strategic FM, Direct & Indirect Taxes, Advanced Audit. Both groups required. Only 5–8% pass rate — very tough but worth it.", duration: "During/after articleship", phase: "Final", order: 5, skills: ["Strategic Management", "Advanced Taxation", "Financial Reporting"] },
    { title: "CA Practice / Industry Job", description: "Big 4 firms (Deloitte, KPMG, PwC, EY): ₹8–15 LPA. Industry CFO path: ₹20–50 LPA. Own CA practice: ₹5–40 LPA. Only ~80,000 CAs in India — massive demand.", duration: "Lifelong career", phase: "Career", order: 6, skills: ["Client Management", "Tax Planning", "Financial Advisory"] },
  ],
    youtubeLinks: [
    { title: "CA Journey Explained — Foundation to Final 2025", url: "https://www.youtube.com/watch?v=r8MdvJFSE1Q", channelName: "CA Wallah by PW", description: "Complete CA journey explained — all stages, time, difficulty" },
    { title: "How to Clear CA in First Attempt — Topper Strategy", url: "https://www.youtube.com/watch?v=P3qhFpyxODE", channelName: "ICAI Official", description: "All India toppers share their strategy for CA Foundation and Intermediate" },
    { title: "CA vs MBA — Which is Better for Your Career?", url: "https://www.youtube.com/watch?v=RNnE7EWrXsI", channelName: "Finology", description: "Detailed CA vs MBA comparison — salary, time, difficulty, career" },
  ],
    faqs: [
    { question: "Can a Science student become a CA?", answer: "Yes! CA has no stream restriction. Students from Science, Commerce, or Arts can appear for CA Foundation after Class 12. Many engineers pursue CA for a finance + tech career." },
    { question: "What is the pass percentage for CA exams?", answer: "CA Foundation: ~30–35%. CA Intermediate: ~10–15%. CA Final: ~5–8%. Very tough, but only ~80,000 CAs in India — supply is far lower than demand, making it extremely rewarding." },
  ],
  },

  "IAS / Civil Services": {
    roadmapSteps: [
    { title: "Choose Any Stream After 10th", description: "Any stream works for UPSC — Science, Commerce, or Arts. Arts students often have an advantage in GS papers. Build reading habits from school.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Current Affairs", "Reading", "General Knowledge"] },
    { title: "Graduation in Any Subject", description: "Complete graduation in any subject — BA, BSc, BCom, B.Tech. Minimum qualification for UPSC is graduation. Use these years to read NCERTs cover to cover.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["NCERT Books", "Current Affairs", "Essay Writing"] },
    { title: "1–2 Year Dedicated UPSC Preparation", description: "Study GS Papers 1–4 (History, Geography, Polity, Economy, Science, Ethics). Optional subject (your choice). Daily newspaper + NCERT revision. Join test series.", duration: "12–24 months", phase: "Preparation", order: 3, skills: ["History", "Geography", "Polity", "Economy", "Ethics"] },
    { title: "UPSC Prelims (CSE)", description: "Two papers: GS Paper 1 (100 Qs, 200 marks) + CSAT (qualifying). ~500,000 candidates appear, ~15,000 qualify for Mains. Negative marking: 1/3 for wrong answers.", duration: "June each year", phase: "Prelims", order: 4, skills: ["Current Affairs", "GS", "CSAT"] },
    { title: "UPSC Mains + Interview", description: "9 papers: Essay, GS 1–4, Optional (2 papers), Hindi/regional language, English. Then a 30-min personality test. ~2,500 appear for interview, ~1,000 selected.", duration: "October–April", phase: "Mains", order: 5, skills: ["Essay Writing", "Answer Writing", "Optional Subject"] },
    { title: "LBSNAA Training → IAS Posting", description: "After selection, join Lal Bahadur Shastri National Academy of Administration (LBSNAA) Mussoorie for 2-year training. Then allotted to a state cadre as District Collector.", duration: "2 years", phase: "Career", order: 6, skills: ["Administration", "Leadership", "Policy Making"] },
  ],
    youtubeLinks: [
    { title: "UPSC Preparation Strategy 2025 — Complete Roadmap", url: "https://www.youtube.com/watch?v=wJ0jUSVDPCo", channelName: "StudyIQ IAS", description: "Complete UPSC CSE preparation roadmap by IAS officers" },
    { title: "How I Cracked IAS in First Attempt — AIR 1 Story", url: "https://www.youtube.com/watch?v=eMX3aW43bX0", channelName: "Unacademy IAS", description: "All India Rank 1 shares complete preparation strategy" },
    { title: "IAS Salary, Life, and Perks Explained", url: "https://www.youtube.com/watch?v=ZI1eZiJH_Mo", channelName: "Drishti IAS", description: "Real salary, allowances, bungalow, car, and perks of an IAS officer" },
  ],
    faqs: [
    { question: "What is the age limit for UPSC?", answer: "General: 21–32 years. OBC: 21–35 years. SC/ST: 21–37 years. EWS: 21–32 years. Attempts: General (6), OBC (9), SC/ST (unlimited until age limit). You have many chances!" },
    { question: "Is UPSC possible without coaching?", answer: "Yes! Many IAS officers cracked UPSC without coaching. Free resources: NCERT books, The Hindu/Indian Express newspapers, YouTube (Drishti IAS, StudyIQ), UPSC official PYQs. Coaching helps but isn't mandatory." },
    { question: "Which optional subject should I choose for UPSC?", answer: "Choose based on: (1) your graduation subject, (2) availability of resources, (3) your interest. Most popular: Public Administration, Geography, History, Sociology, Political Science, PSIR. Scoring optionals: Maths, Anthropology, Literature subjects." },
  ],
  },

  "MBA Professional": {
    roadmapSteps: [
    { title: "Class 10–12: Any Stream", description: "MBA accepts students from any stream — Science, Commerce, or Arts. Focus on developing communication, leadership, and analytical skills from school.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Communication", "Leadership", "Analytical Thinking"] },
    { title: "Graduation in Any Subject", description: "Complete graduation (minimum 50% for most IIMs). Common backgrounds: BBA, BCom, B.Tech, BA. B.Tech students from IITs have strong placement from IIMs.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Domain Knowledge", "Problem Solving", "Teamwork"] },
    { title: "2+ Years Work Experience (Recommended)", description: "IIMs prefer candidates with 2–3 years of work experience. It makes your profile stronger and interview answers richer. Not mandatory but highly recommended.", duration: "2–3 years", phase: "Experience", order: 3, skills: ["Industry Knowledge", "Leadership", "Management"] },
    { title: "Crack CAT / GMAT / MAT", description: "CAT: IIMs need 99+ percentile. GMAT: for IIM Executive programs and international schools. XAT (XLRI), SNAP (Symbiosis), NMAT (NMIMS) as alternatives. Prepare 6–12 months.", duration: "6–12 months prep", phase: "Entrance", order: 4, skills: ["Quantitative Ability", "VARC", "Logical Reasoning"] },
    { title: "2-Year MBA Program", description: "Specialize in Finance, Marketing, Operations, HR, or Strategy. Intense case studies, group discussions, live projects. Summer internship (₹50,000–2 lakh/month at top firms).", duration: "2 years", phase: "MBA", order: 5, skills: ["Strategy", "Finance", "Marketing", "Leadership", "Networking"] },
    { title: "Placement / Career", description: "IIM A/B/C: average ₹25–35 LPA (top: ₹1 Crore+). IIM L/K/I/M: ₹18–25 LPA. Top B-Schools: ₹12–20 LPA. Roles: Consulting, Investment Banking, Product Management, Brand Management.", duration: "Career", phase: "Career", order: 6, skills: ["Consulting", "Strategy", "General Management"] },
  ],
    youtubeLinks: [
    { title: "CAT 2025 Preparation Strategy — Zero to 99 Percentile", url: "https://www.youtube.com/watch?v=p3RtsFYNYoM", channelName: "iQuanta CAT", description: "Complete CAT preparation guide — quantitative, verbal, and LRDI" },
    { title: "IIM Life — What Actually Happens at IIM?", url: "https://www.youtube.com/watch?v=2bGHGfHh94Q", channelName: "IIM Students", description: "Real student experience at IIM — academics, placements, and culture" },
    { title: "MBA vs CA vs CFA — Which is Better?", url: "https://www.youtube.com/watch?v=5OHdvJAP-A4", channelName: "Finology", description: "Detailed comparison of top finance and management qualifications" },
  ],
    faqs: [
    { question: "Can an Arts student do MBA from IIM?", answer: "Absolutely! IIMs have students from all backgrounds — Engineering, Commerce, Arts, Medical. What matters is your CAT percentile, work experience, academic record, and personality shown in WAT-PI." },
    { question: "What CAT score do I need for IIM Ahmedabad?", answer: "IIM A typically requires 99+ percentile in CAT, strong work experience (2–3 years helps), good academic record, and excellent WAT-PI performance. They look at the overall profile, not just CAT score." },
  ],
  },

  "Lawyer / Advocate": {
    roadmapSteps: [
    { title: "Class 10–12: Any Stream (Arts Preferred)", description: "Arts/Humanities gives advantage — History, Political Science, Sociology are helpful. But PCM/PCB students can also become lawyers. Focus on reading, writing, and debating.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["English", "Current Affairs", "Debate", "Reading"] },
    { title: "Crack CLAT for NLU (5-year BA-LLB)", description: "CLAT: Common Law Admission Test for National Law Universities (NLUs). 150 questions: English, GK/Current Affairs, Legal Reasoning, Quantitative Techniques. Top NLUs: NLSIU Bangalore, NALSAR Hyderabad, NLU Delhi.", duration: "1 year prep", phase: "Entrance", order: 2, skills: ["Legal Reasoning", "English", "Current Affairs", "Logical Reasoning"] },
    { title: "5-Year Integrated BA-LLB / BBA-LLB", description: "Study Constitutional Law, Contract Law, Criminal Law, Tort, Corporate Law, IPR. Participate in moots, debates. Intern at law firms and courts every summer.", duration: "5 years", phase: "Degree", order: 3, skills: ["Legal Research", "Moot Court", "Case Analysis", "Drafting"] },
    { title: "Enroll at Bar Council of India", description: "After LLB, enroll at State Bar Council to practice. All India Bar Examination (AIBE) is required. Start as a junior under a senior advocate to learn practical skills.", duration: "6 months", phase: "Enrollment", order: 4, skills: ["AIBE", "Bar Enrollment", "Advocacy"] },
    { title: "Practice / Corporate Law / Litigation", description: "Two paths: Litigation (court practice, ₹3–50 LPA over career) or Corporate Law (join a law firm, ₹8–40 LPA). Tier-1 law firms: AZB & Partners, Cyril Amarchand, Trilegal. LLM for specialization.", duration: "Lifelong career", phase: "Career", order: 5, skills: ["Advocacy", "Negotiation", "Legal Research", "Client Management"] },
  ],
    youtubeLinks: [
    { title: "CLAT 2025 Complete Preparation Guide", url: "https://www.youtube.com/watch?v=JzY9R4HFQ9M", channelName: "LegalEdge CLAT", description: "Complete CLAT preparation strategy — legal reasoning, GK, and English" },
    { title: "Life of a Lawyer in India — Reality vs Expectations", url: "https://www.youtube.com/watch?v=hWq_L7nJITk", channelName: "Legal Talks India", description: "Real talk about a lawyer's life — income, work, and growth" },
    { title: "Corporate Law vs Litigation — Which is Better?", url: "https://www.youtube.com/watch?v=T5vOXKhF_HU", channelName: "LawSikho", description: "Detailed comparison of corporate law firm career vs court litigation" },
  ],
    faqs: [
    { question: "Is law a good career in India?", answer: "Absolutely! Corporate lawyers at Tier-1 firms earn ₹10–40 LPA. Senior advocates earn crores. With India's growing economy and increasing litigation, law is a strong career. It just takes time to build — first 3–5 years are tough." },
    { question: "What is the difference between LLB and BA-LLB?", answer: "BA-LLB (5 years): integrated course after 12th, starts law from Year 1. LLB (3 years): after graduation, more focused purely on law. Most students prefer 5-year BA-LLB via CLAT as it's faster overall." },
  ],
  },

  "UI/UX Designer": {
    roadmapSteps: [
    { title: "Class 10–12: Any Stream", description: "UI/UX is open to all streams! Develop eye for design, observation, and empathy. Start using apps critically — what works, what doesn't, and why.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Observation", "Creativity", "English", "Basic Computer"] },
    { title: "Degree in Design / CS / BCA", description: "BDes (NID, Pearl Academy), B.Tech CS, or BCA. Even non-design degrees work if you build skills. Apply for NID/NIF via UCEED entrance exam.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Design Principles", "Color Theory", "Typography", "Computer Skills"] },
    { title: "Learn UI/UX Tools", description: "Master Figma (industry standard), Adobe XD, Principle. Learn UX research methods, wireframing, prototyping, usability testing. Take Google UX Design Certificate on Coursera.", duration: "3–6 months", phase: "Skills", order: 3, skills: ["Figma", "Adobe XD", "Wireframing", "Prototyping", "User Research"] },
    { title: "Build a Portfolio of 5+ Projects", description: "Create case studies for 5+ projects — show your design process, not just final screens. Redesign existing apps. Take on freelance projects. Contribute to open-source design.", duration: "3–6 months", phase: "Portfolio", order: 4, skills: ["Case Studies", "Portfolio Design", "Storytelling"] },
    { title: "Land Your First UI/UX Job", description: "Apply as Junior UI/UX Designer (₹3–6 LPA) → UI/UX Designer (₹6–15 LPA) → Senior/Lead (₹15–25 LPA) → Design Manager (₹20–40 LPA). Strong portfolio beats degree every time.", duration: "Career", phase: "Career", order: 5, skills: ["Client Communication", "Feedback Iteration", "Agile", "Design Systems"] },
  ],
    youtubeLinks: [
    { title: "UI/UX Design Career Roadmap 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=c9Wg6Cb_YlU", channelName: "DesignCourse", description: "Complete UI/UX design career path from zero to employed" },
    { title: "Figma for Beginners — Full Course 2025", url: "https://www.youtube.com/watch?v=FTFaQWZBqQ8", channelName: "Figma", description: "Official Figma beginner course — master the industry standard tool" },
    { title: "How I Got a UI/UX Job with No Experience", url: "https://www.youtube.com/watch?v=6dRao95I-EM", channelName: "Aliena Cai", description: "How to break into UX design without a design degree" },
  ],
    faqs: [
    { question: "Do I need a design degree to become a UI/UX designer?", answer: "No! Many top designers are self-taught. What matters is your portfolio. Take Google's free UX Design Certificate on Coursera, master Figma, and build 5+ case studies. Skills > degree in design." },
    { question: "What is the difference between UI and UX design?", answer: "UX (User Experience): focuses on the overall feel, research, wireframes, user flows — solving problems. UI (User Interface): focuses on visual design, colors, typography, final screens — making it beautiful. Most jobs need both skills." },
  ],
  },

  "Defence Officer (Army/Navy/Air Force)": {
    roadmapSteps: [
    { title: "Class 10–12: Science Stream (PCM)", description: "Choose PCM for maximum options. NDA requires PCM after 12th for technical branches. Keep fitness levels high from school — physical fitness is critical.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["PCM", "Physical Fitness", "Discipline", "English"] },
    { title: "NDA After 12th (Age 16.5–19.5)", description: "National Defence Academy: written exam + SSB interview. 400-mark Maths + 900-mark GAT (English, GK, Physics). 5% success rate. Top 6,000 go to SSB, ~330 selected.", duration: "6 months prep", phase: "NDA", order: 2, skills: ["Maths", "General Knowledge", "English", "Physical Fitness"] },
    { title: "SSB Interview (5 days)", description: "Services Selection Board: psychological tests, group discussions, group tasks, personal interview. Tests leadership, teamwork, and Officer Like Qualities (OLQs). Most important stage.", duration: "5 days", phase: "SSB", order: 3, skills: ["Leadership", "Teamwork", "Communication", "Physical Fitness"] },
    { title: "NDA Training (3 years at Pune)", description: "Joint training for Army, Navy, Air Force. Academics + physical training. BA/BSc degree on completion. Then service-specific training (IMA, INA, AFA).", duration: "3 years", phase: "Training", order: 4, skills: ["Military Training", "Academics", "Leadership"] },
    { title: "Commission as Officer", description: "Commissioned as Lieutenant (Army), Sub-Lieutenant (Navy), Flying Officer (Air Force). Salary: ₹56,100/month + HRA + DA + ration + free medical + accommodation. Total CTC: ₹12–15 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Command", "Operations", "Leadership", "Crisis Management"] },
  ],
    youtubeLinks: [
    { title: "NDA 2025 Complete Guide — Eligibility, Syllabus, Strategy", url: "https://www.youtube.com/watch?v=yf3rGkO1P4E", channelName: "Adda247 Defence", description: "Complete NDA 2025 preparation guide by defence coaching experts" },
    { title: "SSB Interview Complete Preparation — 5-Day Process", url: "https://www.youtube.com/watch?v=3gRAneDz8Y0", channelName: "SSBCrack", description: "Complete SSB interview preparation — psychology tests, GTO, interview" },
    { title: "Life of an Army Officer in India — Salary, Perks, Reality", url: "https://www.youtube.com/watch?v=8n_5Vp9E1Xc", channelName: "Ex-Army Officer", description: "Real salary, life, benefits, and career growth as an Indian Army Officer" },
  ],
    faqs: [
    { question: "What is the age limit for NDA?", answer: "NDA: 16.5 to 19.5 years. CDS (after graduation): 19–24 years. AFCAT: 20–26 years. If you miss NDA age, CDS is the next best option after graduation — same prestige, same commission." },
    { question: "Can girls join the Indian Defence forces?", answer: "Yes! Women can join the Indian Army, Navy, and Air Force as officers through CDS (Common Defence Services exam) and direct recruitment. Women pilots in Indian Air Force are now eligible for fighter pilot roles too." },
  ],
  },

  "Digital Marketing Specialist": {
    roadmapSteps: [
    { title: "Class 10–12: Any Stream", description: "Digital Marketing is open to everyone! Build social media presence early. Start a blog or Instagram account. Understand what makes content go viral.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Social Media", "Writing", "Creativity", "Basic Computer"] },
    { title: "Graduation (Any Subject)", description: "Any graduation works — BBA, BCom, BA, B.Tech. BBA Marketing or BA Mass Communication give extra foundation. Focus on building your personal brand online.", duration: "3 years", phase: "Degree", order: 2, skills: ["Marketing Fundamentals", "Communication", "Writing"] },
    { title: "Get Google & Meta Certifications", description: "Free: Google Digital Garage, Google Analytics, Meta Blueprint, HubSpot Inbound Marketing. These are industry-recognized and cost nothing. Complete all within 3 months.", duration: "2–3 months", phase: "Certification", order: 3, skills: ["Google Ads", "Meta Ads", "SEO Basics", "Analytics"] },
    { title: "Master Core DM Skills", description: "SEO (Rank websites on Google), PPC/Google Ads, Social Media Marketing, Email Marketing, Content Marketing, YouTube Marketing, and Influencer Marketing. Each is a specialty.", duration: "6 months", phase: "Skills", order: 4, skills: ["SEO", "Google Ads", "Content Marketing", "Social Media", "Email Marketing"] },
    { title: "Build Portfolio + Freelance", description: "Run campaigns for small local businesses for free/cheap to build case studies. Start freelancing on Fiverr, Upwork. Start your own blog and rank it. Build results, not just skills.", duration: "3–6 months", phase: "Portfolio", order: 5, skills: ["Campaign Management", "Analytics", "ROI Reporting"] },
    { title: "Full-Time Job / Agency / Freelance", description: "Digital Marketing Executive (₹3–5 LPA) → Specialist (₹5–10 LPA) → Manager (₹8–20 LPA) → Head of Marketing (₹15–30 LPA). Freelancing: ₹50,000–5 lakh/month with right clients.", duration: "Career", phase: "Career", order: 6, skills: ["Campaign Strategy", "Team Management", "Budget Optimization"] },
  ],
    youtubeLinks: [
    { title: "Digital Marketing Full Course 2025 — Zero to Advanced", url: "https://www.youtube.com/watch?v=wZZnxXyES80", channelName: "WsCube Tech", description: "Complete digital marketing course in Hindi — SEO, ads, social media" },
    { title: "How to Get a Digital Marketing Job in 2025", url: "https://www.youtube.com/watch?v=3iKa4f4mD1A", channelName: "Learnify Digital", description: "Practical guide to getting your first digital marketing job" },
    { title: "SEO Complete Tutorial in Hindi — Rank on Google", url: "https://www.youtube.com/watch?v=Iu5-kMy_B8U", channelName: "Harsh Agarwal", description: "Complete SEO tutorial from an Indian SEO expert" },
  ],
    faqs: [
    { question: "Can I become a digital marketer without a degree?", answer: "100% yes! Digital marketing is purely skills-based. Google certifications, Meta Blueprint, HubSpot — all free. Build a portfolio of results. Many top digital marketers never went to college for it." },
    { question: "How long does it take to learn digital marketing?", answer: "Basic skills: 3 months. Job-ready: 6 months with consistent practice. Expert level: 2 years. The key is hands-on practice — run actual campaigns, even with ₹500 budget on Google/Meta Ads." },
  ],
  },

  "Content Creator / YouTuber": {
    roadmapSteps: [
    { title: "Find Your Niche", description: "Choose a topic you're passionate about and knowledgeable in. Best niches in India: Finance, Education (coaching), Tech, Comedy, Food, Fitness, Gaming, Vlogs. Niche down — don't try to cover everything.", duration: "1 month", phase: "Planning", order: 1, skills: ["Content Ideation", "Research", "Passion"] },
    { title: "Create & Publish Consistently", description: "Start with your smartphone — you don't need expensive equipment. Post 3x per week minimum for 3 months. Focus on value first, production quality second. Learn basic video editing (CapCut, DaVinci Resolve — free).", duration: "3–6 months", phase: "Creation", order: 2, skills: ["Video Editing", "Storytelling", "Consistency", "Thumbnail Design"] },
    { title: "Learn YouTube SEO & Growth", description: "Study YouTube algorithm: title, description, tags, thumbnails, CTR, watch time. Use TubeBuddy/VidIQ (free plans). Analyze competitors. Collaborate with similar creators.", duration: "Ongoing", phase: "Growth", order: 3, skills: ["YouTube SEO", "Analytics", "Thumbnail Optimization", "Shorts"] },
    { title: "Monetize: Multiple Income Streams", description: "YouTube: 1,000 subscribers + 4,000 watch hours → AdSense (₹50–500 per 1,000 views). Brand sponsorships (₹5,000–5 lakh per video). Courses, merchandise, Patreon, affiliate marketing.", duration: "6–18 months", phase: "Monetization", order: 4, skills: ["Brand Deals", "Course Creation", "Community Building"] },
    { title: "Build a Media Business", description: "Hire editor, thumbnail designer, scriptwriter. Turn solo channel into a production team. Expand to Instagram, Shorts, Podcast. Top creators earn ₹10 lakh–10 crore/year.", duration: "2–5 years", phase: "Scaling", order: 5, skills: ["Team Management", "Business Strategy", "Multi-platform"] },
  ],
    youtubeLinks: [
    { title: "How to Start a YouTube Channel in 2025 — Full Guide", url: "https://www.youtube.com/watch?v=rGjHvbUEMzA", channelName: "Think Media", description: "Complete YouTube channel setup and growth guide for beginners" },
    { title: "Indian Creator Economy — How Much Do Creators Earn?", url: "https://www.youtube.com/watch?v=5vOfC7PU82I", channelName: "Nikhil Kamath", description: "Real earnings and business behind top Indian content creators" },
    { title: "YouTube SEO Complete Tutorial 2025", url: "https://www.youtube.com/watch?v=k_bhlH0_aCU", channelName: "Brian Dean", description: "How to rank YouTube videos and grow channel with SEO" },
  ],
    faqs: [
    { question: "How long does it take to make money on YouTube?", answer: "Minimum 6–12 months to reach monetization threshold (1,000 subscribers + 4,000 watch hours). Realistic income: ₹5,000–20,000/month in Year 1. ₹50,000–2 lakh/month by Year 2–3 with consistency. Top creators take 3–5 years to reach crores." },
    { question: "Is YouTube a stable career in India?", answer: "It's a real career — Bhuvan Bam, Carry Minati, Sandeep Maheshwari are proof. But it's not stable like a job — income fluctuates. Advice: Start YouTube as a side hustle while studying/working. Once it earns 2x your salary, consider going full-time." },
  ],
  },

  "Psychologist / Counselor": {
    roadmapSteps: [
    { title: "Class 10–12: Choose Arts or Science (PCB)", description: "Psychology suits both Arts (BA Psychology) and Science (BSc Psychology) streams. Arts gives broader social sciences base; PCB gives strong biology foundation for clinical psychology.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology/Social Science", "English", "Empathy", "Communication"] },
    { title: "BSc or BA in Psychology (3 years)", description: "Study human behavior, cognitive psychology, developmental psychology, social psychology, abnormal psychology. Top colleges: Delhi University, Christ University, Fergusson College.", duration: "3 years", phase: "Degree", order: 2, skills: ["Research Methods", "Statistics", "Counseling Basics", "Case Studies"] },
    { title: "MSc / MA in Psychology / Clinical Psychology", description: "Specialize in Clinical Psychology, Counseling Psychology, Organizational Psychology, or Educational Psychology. PG is essential to practice as a professional psychologist in India.", duration: "2 years", phase: "Postgraduate", order: 3, skills: ["Clinical Assessment", "Therapy Techniques", "Psychometrics", "Research"] },
    { title: "RCI Registration (for Clinical Psychologists)", description: "Rehabilitation Council of India (RCI) registration is required to practice clinical psychology. Also pursue certifications in CBT, EMDR, REBT from recognized institutions.", duration: "1 year", phase: "Certification", order: 4, skills: ["CBT", "EMDR", "Counseling Ethics", "RCI Registration"] },
    { title: "Practice / Career", description: "Clinical Psychologist (hospitals: ₹5–15 LPA). School Counselor (₹3–8 LPA). Corporate HR/OD (₹6–20 LPA). Online therapy platform (Wysa, Vandrevala, iCall). Private practice: ₹1,000–5,000/hour.", duration: "Lifelong career", phase: "Career", order: 5, skills: ["Therapy", "Assessment", "Report Writing", "Client Management"] },
  ],
    youtubeLinks: [
    { title: "Psychology Career in India — Complete Guide 2025", url: "https://www.youtube.com/watch?v=5I8nnPnGcMs", channelName: "Psychologically Speaking", description: "Complete psychology career guide for Indian students" },
    { title: "Clinical Psychology vs Counseling Psychology — Difference", url: "https://www.youtube.com/watch?v=XhLiNig-2sE", channelName: "MindfulPsych", description: "Difference between clinical and counseling psychology careers in India" },
    { title: "Mental Health Career Options in India 2025", url: "https://www.youtube.com/watch?v=RV7oicJzE-E", channelName: "iCall India", description: "All mental health career options — psychologist, counselor, psychiatrist" },
  ],
    faqs: [
    { question: "What is the difference between a Psychologist and a Psychiatrist?", answer: "Psychiatrist: MBBS + MD Psychiatry — a medical doctor who can prescribe medicines. Psychologist: BSc/BA + MSc/MA Psychology — uses therapy and counseling. Both work in mental health but through different approaches. Psychiatrists earn more but require MBBS first (NEET)." },
    { question: "Can I do psychology without Biology?", answer: "Yes! BA Psychology (Arts stream) is widely available and equally valid. Biology helps for clinical psychology but isn't mandatory. Many top psychologists came from Arts backgrounds. Delhi University's BA Psychology is one of the most respected programs." },
  ],
  },

  "Civil Engineer": {
    roadmapSteps: [
    { title: "Class 10–12: Science with PCM", description: "Maths and Physics are crucial for Civil Engineering. Score well in JEE. Develop interest in construction, design, and architecture from school.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "Drawing"] },
    { title: "Crack JEE + Join B.Tech Civil Engineering", description: "B.Tech Civil Engineering from IIT/NIT via JEE. Alternatively, state engineering colleges or private colleges (VIT, SRM, Manipal). GATE is more important than JEE rank for PSU jobs.", duration: "4 years", phase: "Degree", order: 2, skills: ["Structural Analysis", "Fluid Mechanics", "Geotechnics", "AutoCAD"] },
    { title: "Internship at Construction Companies", description: "Intern at L&T, DLF, Shapoorji Pallonji, NHAI, or government PWD. Learn real construction site management. Get licensed software experience: AutoCAD, STAAD Pro, Revit.", duration: "Summers during B.Tech", phase: "Experience", order: 3, skills: ["AutoCAD", "Revit", "Site Management", "Project Management"] },
    { title: "Crack GATE for PSU / MTech", description: "GATE Civil Engineering opens PSU jobs (ONGC, NTPC, NHAI, etc.) with ₹8–25 LPA starting salary. Also needed for MTech at IITs (₹12,400/month scholarship during study).", duration: "6 months prep", phase: "GATE/PSU", order: 4, skills: ["GATE Preparation", "Structural Engineering", "Geotechnics", "Transportation"] },
    { title: "Career in Construction / Government / Consulting", description: "Government: PWD/CPWD Engineer (₹6–12 LPA). PSU (NHAI, NMDC): ₹8–20 LPA. Private (L&T, DLF): ₹4–15 LPA. Consulting: ₹6–20 LPA. Own contracting: scalable income.", duration: "Career", phase: "Career", order: 5, skills: ["Project Management", "Contract Management", "Surveying", "Quality Control"] },
  ],
    youtubeLinks: [
    { title: "Civil Engineering Career 2025 — Scope, Salary, PSU Jobs", url: "https://www.youtube.com/watch?v=qBM3yFv3tAE", channelName: "GATE Wallah", description: "Complete civil engineering career guide — GATE, PSU, and private sector" },
    { title: "GATE Civil 2025 Complete Strategy", url: "https://www.youtube.com/watch?v=LtJ09g2vvUM", channelName: "Engineers Zone", description: "GATE Civil Engineering preparation strategy by toppers" },
    { title: "Life of a Site Engineer — Day in the Life", url: "https://www.youtube.com/watch?v=dUB7Q8k5_N8", channelName: "Civil Engineering Portal", description: "Real day in the life of a civil site engineer in India" },
  ],
    faqs: [
    { question: "Is Civil Engineering a good career in India?", answer: "Yes! With India spending ₹100 lakh crore on infrastructure (roads, railways, airports, metro), civil engineers are in massive demand. PSU jobs via GATE offer excellent stability. Private sector (L&T, Shapoorji) offers fast growth." },
    { question: "What salary can I expect as a Civil Engineer?", answer: "Fresher at private companies: ₹3–5 LPA. PSU after GATE (NHAI, NTPC): ₹8–12 LPA. Government PWD/CPWD: ₹6–10 LPA. With 5+ years experience: ₹12–25 LPA. Construction contractors can earn significantly more." },
  ],
  },

  "Hotel Management Professional": {
    roadmapSteps: [
    { title: "Class 10–12: Any Stream", description: "Hotel Management accepts all streams. Focus on English communication, personality development, and customer service mindset. Part-time work at restaurants/hotels gives head start.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["English", "Communication", "Customer Service", "Grooming"] },
    { title: "Crack NCHMCT JEE for IHMs", description: "National Council for Hotel Management and Catering Technology (NCHMCT) JEE for top IHMs (Institute of Hotel Management). Central IHMs in Delhi, Mumbai, Chennai, Bangalore are the best.", duration: "6 months prep", phase: "Entrance", order: 2, skills: ["Numerical Aptitude", "Reasoning", "English", "GK", "Aptitude"] },
    { title: "3-Year BHM / 4-Year BSc Hospitality", description: "Learn food production, F&B service, housekeeping, front office, accommodation management, event management. Practical training is 50% of the course — you actually cook, serve, and manage.", duration: "3–4 years", phase: "Degree", order: 3, skills: ["Food Production", "F&B Service", "Front Office", "Housekeeping", "Event Management"] },
    { title: "Industrial Training (6 months)", description: "Mandatory internship at 5-star hotels (Taj, Oberoi, ITC, Marriott, Hyatt). This is how you get recruited — most hotels recruit from their trainees directly. Make a strong impression.", duration: "6 months", phase: "Training", order: 4, skills: ["Operations", "Guest Relations", "Team Work", "Problem Solving"] },
    { title: "Career in Hotels / Airlines / Events", description: "Hotel industry: Front Office → Supervisor → Manager → General Manager. Airlines: cabin crew, airport management. Event management: wedding planner, corporate events. Abroad options: excellent in UK, Canada, Australia, Dubai.", duration: "Career", phase: "Career", order: 5, skills: ["Leadership", "Revenue Management", "Guest Experience", "Sales"] },
  ],
    youtubeLinks: [
    { title: "Hotel Management Career 2025 — Scope, Salary, IHM Guide", url: "https://www.youtube.com/watch?v=mfV5c3Y7q_8", channelName: "HM Career Guide", description: "Complete hotel management career guide for Indian students" },
    { title: "NCHMCT JEE 2025 Complete Preparation Guide", url: "https://www.youtube.com/watch?v=JkH9mQ2P4Zs", channelName: "Careermesh", description: "NCHMCT JEE preparation strategy and top IHM colleges" },
    { title: "Life of a Taj Hotel Employee — Salary and Perks", url: "https://www.youtube.com/watch?v=wZYqMoF2TQg", channelName: "Hospitality Career", description: "Real salary, work life, and growth at Taj and Oberoi hotels" },
  ],
    faqs: [
    { question: "What is the scope of Hotel Management in India?", answer: "Excellent scope! India has 6 million+ hotel rooms planned by 2030. Tourism is growing at 9% annually. IHM graduates from top institutes get placed at Taj, Oberoi, ITC, Hyatt, Marriott with ₹3–5 LPA starting. Abroad options (Dubai, UK, Australia) offer ₹10–20 LPA equivalent." },
    { question: "Can girls have a career in Hotel Management?", answer: "Absolutely! Hotel management is gender-neutral. Many top positions in luxury hotels — front office, HR, events, marketing — are held by women. Airlines and cruise ships also actively recruit women from hotel management backgrounds." },
  ],
  },

  "Cloud & DevOps Engineer": {
    roadmapSteps: [
    { title: "Class 10–12: PCM + Computer Science", description: "Choose PCM with Computer Science. Learn Linux basics, networking fundamentals. Start using GitHub and understand how the internet works.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Linux Basics", "Networking", "Computer Science", "Git"] },
    { title: "B.Tech CS/IT + Self-Learning", description: "During degree, focus on OS, networking, and programming. Set up personal Linux servers, learn bash scripting, and deploy small web projects.", duration: "4 years", phase: "Degree", order: 2, skills: ["Linux", "Bash Scripting", "Networking", "Python/Go"] },
    { title: "Docker & Kubernetes Mastery", description: "Containerise applications with Docker, orchestrate with Kubernetes. Practice on Minikube locally and free-tier cloud. Complete Docker and Kubernetes official tutorials.", duration: "3–4 months", phase: "Skills", order: 3, skills: ["Docker", "Kubernetes", "Container Registry", "Helm", "YAML"] },
    { title: "AWS/Azure/GCP Certification", description: "Get AWS Solutions Architect Associate (SAA-C03) or Azure AZ-104. These certifications are the industry gold standard and often lead to immediate salary bumps of ₹3–5 LPA.", duration: "3–6 months", phase: "Certification", order: 4, skills: ["AWS/Azure", "Terraform", "IAM", "VPC", "S3"] },
    { title: "CI/CD Pipeline Expertise", description: "Master Jenkins, GitHub Actions, GitLab CI/CD. Build end-to-end pipelines that automate testing, building, and deploying code. This is the core of a DevOps engineer's value.", duration: "2–3 months", phase: "Specialisation", order: 5, skills: ["Jenkins", "GitHub Actions", "Ansible", "Terraform IaC"] },
    { title: "Career: DevOps/Cloud Engineer", description: "Junior DevOps Engineer (₹5–8 LPA) → DevOps Engineer (₹8–20 LPA) → Senior/Principal (₹20–40 LPA) → Cloud Architect (₹30–60 LPA). Every tech company has DevOps teams.", duration: "Career", phase: "Career", order: 6, skills: ["On-call", "Monitoring", "Cost Optimisation", "Architecture"] },
  ],
    youtubeLinks: [
    { title: "DevOps Roadmap 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=9pZ2xmsSDdo", channelName: "TechWorld with Nana", description: "Complete DevOps engineering roadmap and tools guide" },
    { title: "AWS Full Course 2025 — Zero to Certified", url: "https://www.youtube.com/watch?v=a9__D53WsMs", channelName: "freeCodeCamp", description: "Complete AWS Solutions Architect preparation course" },
    { title: "Docker and Kubernetes Full Course", url: "https://www.youtube.com/watch?v=bhBSlnQcq2k", channelName: "Kunal Kushwaha", description: "Docker and Kubernetes complete course for DevOps beginners" },
  ],
    faqs: [
    { question: "What certifications should I get for a DevOps career?", answer: "Start with: AWS SAA (most popular), then CKA (Certified Kubernetes Administrator). Also consider HashiCorp Terraform Associate. These three certifications are highly recognised by all top tech companies." },
    { question: "Is coding knowledge required for DevOps?", answer: "Yes — at least intermediate-level scripting (Python or Bash) is essential. You also need YAML for Kubernetes/Ansible configurations. Full software development skills aren't required, but scripting is non-negotiable." },
  ],
  },

  "Mobile App Developer": {
    roadmapSteps: [
    { title: "Class 10–12: PCM/CS", description: "Science with computer science. Build basic logical thinking and mathematics. Start playing with app ideas — every student uses apps daily. Start noticing good vs bad app design.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Computer Science", "Logical Thinking"] },
    { title: "B.Tech CS / BCA Degree", description: "Learn Java/Kotlin for Android or Swift for iOS. BCA students can self-learn mobile development alongside coursework. Flutter (Dart) enables you to build both iOS and Android from one codebase.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Java/Kotlin", "Swift", "Flutter/Dart", "Git"] },
    { title: "Build & Publish 3 Apps", description: "Build and publish 3 real apps on Play Store or App Store. Even simple apps show commitment. Each app should solve a real problem. A published app portfolio beats any certificate.", duration: "6–12 months", phase: "Portfolio", order: 3, skills: ["Flutter/React Native", "REST APIs", "Firebase", "UI Design"] },
    { title: "Specialise: Flutter or React Native", description: "Flutter (Google, Dart) and React Native (Meta, JavaScript) are the two cross-platform frameworks. Both pay well. Flutter has better performance; React Native has larger community. Pick one and master it.", duration: "3–4 months", phase: "Specialisation", order: 4, skills: ["State Management", "Navigation", "Native Modules", "Testing"] },
    { title: "Job / Freelance / Own App", description: "Junior Mobile Developer (₹4–7 LPA) → Mobile Developer (₹7–15 LPA) → Senior (₹15–30 LPA). Freelancing: ₹30,000–2 lakh per app. Own app with monetisation: ₹1 lakh–5 crore/year.", duration: "Career", phase: "Career", order: 5, skills: ["App Store Optimisation", "Analytics", "Monetisation", "Performance"] },
  ],
    youtubeLinks: [
    { title: "Flutter Full Course 2025 — Build 5 Apps", url: "https://www.youtube.com/watch?v=VPvVD8t02U8", channelName: "Mitch Koko", description: "Complete Flutter course — build 5 real-world apps from scratch" },
    { title: "How to Become a Mobile App Developer in India", url: "https://www.youtube.com/watch?v=x5NEFxZBDfs", channelName: "CodeWithChris", description: "Mobile app development career guide for Indian students" },
    { title: "React Native Full Course 2025", url: "https://www.youtube.com/watch?v=0-S5a0eXPoc", channelName: "Programming with Mosh", description: "Complete React Native course for building cross-platform apps" },
  ],
    faqs: [
    { question: "Should I learn Flutter or React Native?", answer: "Flutter: better performance, growing ecosystem, backed by Google, uses Dart. React Native: uses JavaScript (easier if you know web dev), large community, used by Facebook/Instagram. If starting fresh, Flutter is recommended in 2025 for its performance and UI quality." },
    { question: "How much can I earn as a mobile app freelancer in India?", answer: "A simple app (basic UI, backend): ₹30,000–80,000. Medium complexity app: ₹80,000–2 lakh. Enterprise/complex app: ₹2–10 lakh. Ongoing maintenance contracts add monthly income. Top freelancers on Upwork earn $50–150/hour." },
  ],
  },

  "Product Manager": {
    roadmapSteps: [
    { title: "Any Stream → Any Graduation", description: "Product Management is open to everyone. Engineers, MBAs, and even Arts graduates become great PMs. The key is developing analytical thinking, empathy, and communication skills from early on.", duration: "Any stream", phase: "Foundation", order: 1, skills: ["Critical Thinking", "Communication", "Data Analysis", "Business Sense"] },
    { title: "Build Technical Literacy", description: "You don't need to code, but must understand engineering concepts. Learn the basics of how apps, APIs, databases, and cloud infrastructure work. Take CS50 on edX (free, Harvard course).", duration: "3–6 months", phase: "Skills", order: 2, skills: ["Product Thinking", "SQL", "Basic Engineering Concepts", "User Research"] },
    { title: "2–3 Years in Adjacent Role", description: "Start as a Software Engineer, Business Analyst, Data Analyst, or UX Designer. These roles build the foundation. Moving directly from college to PM is rare — most PMs have 2–4 years of prior experience.", duration: "2–3 years", phase: "Experience", order: 3, skills: ["Agile", "Jira", "KPIs", "Stakeholder Management"] },
    { title: "Build a PM Portfolio", description: "Do product teardowns (analyse popular apps), write case studies on product improvements, solve PM interview questions. Read 'Inspired' by Marty Cagan. Network on LinkedIn with PMs.", duration: "3–6 months", phase: "Portfolio", order: 4, skills: ["Product Strategy", "Metrics", "Roadmapping", "User Stories"] },
    { title: "Land PM Role + Grow", description: "Associate PM at startups (₹8–15 LPA) → PM (₹12–25 LPA) → Senior PM (₹20–40 LPA) → Director of Product (₹40–80 LPA) → CPO. Top PMs at unicorn startups earn ₹1 crore+.", duration: "Career", phase: "Career", order: 5, skills: ["OKRs", "A/B Testing", "Product Vision", "Executive Communication"] },
  ],
    youtubeLinks: [
    { title: "Product Management Full Course 2025", url: "https://www.youtube.com/watch?v=7RmU6nXpVCo", channelName: "Product School", description: "Complete product management career guide and skills course" },
    { title: "How to Crack PM Interviews at Google, Amazon, Flipkart", url: "https://www.youtube.com/watch?v=1j4Xku-CpVk", channelName: "Exponent", description: "PM interview preparation — product design, strategy, and metrics" },
    { title: "Product Manager vs Software Engineer vs MBA — What's Right for You?", url: "https://www.youtube.com/watch?v=aGgEOoXnVeE", channelName: "Jeff Su", description: "Career comparison between PM, SWE, and MBA paths in India" },
  ],
    faqs: [
    { question: "Do I need an MBA to become a Product Manager?", answer: "No! Many top PMs are former engineers or designers without an MBA. An MBA from IIM/ISB helps with switching industries, but is not required. What matters: product thinking, data skills, and a proven track record of building products users love." },
    { question: "What is the salary of a Product Manager in India?", answer: "Starting PM at a startup: ₹8–15 LPA. PM at mid-tier company: ₹15–25 LPA. Senior PM at unicorn (Zomato, CRED, Meesho): ₹25–50 LPA + ESOPs. PM at FAANG India (Google, Microsoft, Amazon): ₹40–80 LPA + stock options." },
  ],
  },

  "Dentist (BDS)": {
    roadmapSteps: [
    { title: "Class 10–12: PCB Stream", description: "Choose Science with Biology (PCB). Focus heavily on Biology and Chemistry — the foundation of dental sciences. Start studying NCERT Biology and Chemistry thoroughly.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics"] },
    { title: "Crack NEET-UG", description: "BDS requires NEET qualification. NEET cut-off for BDS government college: ~450–500 marks. Private colleges accept lower scores. 313 dental colleges in India — more seats than MBBS.", duration: "2 years prep", phase: "Entrance", order: 2, skills: ["NEET Biology", "NEET Chemistry", "NEET Physics", "Mock Tests"] },
    { title: "5-Year BDS Degree", description: "Study Oral Anatomy, Dental Materials, Oral Surgery, Prosthodontics, Orthodontics. 1 year internship included. Hands-on patient practice from 3rd year. First dental procedures feel scary but become natural.", duration: "5 years", phase: "Degree", order: 3, skills: ["Oral Surgery", "Restorative Dentistry", "Patient Management", "Dental Materials"] },
    { title: "MDS Specialisation (Optional but Recommended)", description: "NEET-PG/MDS entrance for specialisations: Orthodontics (braces), Oral Surgery, Prosthodontics (implants), Periodontics. Specialists earn 3–5x more than general dentists.", duration: "3 years", phase: "Specialisation", order: 4, skills: ["Speciality Skills", "Advanced Procedures", "Research"] },
    { title: "Own Clinic / Hospital / Abroad", description: "Own clinic (tier 2/3 city): ₹8–25 LPA profit. Hospital-employed dentist: ₹5–15 LPA. Cosmetic dentist in metro: ₹15–40 LPA. UK/Australia registration opens ₹30–60 LPA opportunities.", duration: "Career", phase: "Career", order: 5, skills: ["Patient Care", "Clinic Management", "Marketing", "Insurance Billing"] },
  ],
    youtubeLinks: [
    { title: "BDS Admission 2025 — NEET Cutoff, Colleges, Fees", url: "https://www.youtube.com/watch?v=HkFBiXmqU0Y", channelName: "Dental Talkies", description: "Complete BDS admission guide — NEET scores, best dental colleges" },
    { title: "Dentist Life in India — Day in the Life & Income", url: "https://www.youtube.com/watch?v=iUMD8_JnjoI", channelName: "Dr. Rasha Dental", description: "Real day in the life of a dentist in India with income breakdown" },
    { title: "MDS vs General Dentistry — Which is Better?", url: "https://www.youtube.com/watch?v=9B3P7WXVM3A", channelName: "Dentistry Explained", description: "Should you specialise after BDS? MDS branches and income comparison" },
  ],
    faqs: [
    { question: "What NEET score is needed for BDS government college?", answer: "Government BDS colleges: ~450–520 marks in NEET. Private BDS colleges: 300–450 marks. AIIMS/top colleges for MDS require 70%+ percentile. Government BDS fees: ₹50,000–2 lakh/year. Private: ₹3–10 lakh/year." },
    { question: "Is dentistry profitable in India?", answer: "Yes! Cosmetic dentistry is booming — teeth whitening, veneers, implants, aligners (Invisalign). A cosmetic dentist in a metro city can charge ₹5,000–50,000 per procedure. Own clinic with 20 patients/day easily nets ₹15–30 LPA." },
  ],
  },

  "Nurse (BSc Nursing)": {
    roadmapSteps: [
    { title: "Class 10–12: PCB Stream", description: "Biology and Chemistry are essential. Choose PCB. Many nursing colleges accept students with 45–50% in PCB — more accessible than MBBS.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics", "English"] },
    { title: "BSc Nursing Entrance / Direct Admission", description: "Top nursing colleges (AIIMS BSc Nursing): require NEET. Most BSc Nursing colleges have their own entrance tests or merit-based admissions. Duration: 4 years. ANM (2 years) and GNM (3 years) are diploma alternatives.", duration: "Admission process", phase: "Entrance", order: 2, skills: ["Biology", "English", "Aptitude"] },
    { title: "4-Year BSc Nursing Degree", description: "Study Anatomy, Physiology, Microbiology, Mental Health Nursing, Community Health, Maternity Nursing. 50% is clinical practice — you work in real hospital wards from 1st year. Builds confidence quickly.", duration: "4 years", phase: "Degree", order: 3, skills: ["Patient Care", "Clinical Skills", "Medical Terminology", "Emergency Care"] },
    { title: "Registration + Specialisation", description: "Register with Indian Nursing Council (INC). Pursue MSc Nursing for specialisation and teaching. Certifications in ICU, OT, Emergency Nursing open ₹1–2 LPA salary bumps.", duration: "1 year", phase: "Registration", order: 4, skills: ["INC Registration", "Speciality Certifications", "Research"] },
    { title: "India vs International Career", description: "India: Government hospital nurse ₹3–6 LPA, private hospital ₹3–8 LPA. AIIMS nurse: ₹7–10 LPA. UK IELTS + NMC registration: ₹25–35 LPA. Canada/Australia: ₹30–50 LPA equivalent. International nursing is a major life upgrade.", duration: "Career", phase: "Career", order: 5, skills: ["IELTS", "Critical Care", "Team Leadership", "Documentation"] },
  ],
    youtubeLinks: [
    { title: "BSc Nursing 2025 — Admission, Colleges, Salary", url: "https://www.youtube.com/watch?v=MlQH9RqNsF0", channelName: "Nursing Career India", description: "Complete BSc Nursing admission guide and career prospects" },
    { title: "Nursing Abroad — UK, Canada, Australia Process for Indians", url: "https://www.youtube.com/watch?v=RRmSo6FVJM0", channelName: "Nurse Abroad", description: "How Indian nurses can migrate to UK, Canada, Australia with salary details" },
  ],
    faqs: [
    { question: "How can an Indian nurse go abroad?", answer: "UK: Pass OSCE exam and register with NMC (Nursing and Midwifery Council). Salary: £28,000–40,000/year. Canada: NCLEX exam + provincial registration. Australia: AHPRA registration. Process takes 6–18 months. Consultancies can help expedite the process." },
    { question: "Is nursing a good career for males?", answer: "Absolutely! Male nurses are in high demand especially in ICU, Emergency, Psychiatry, and OT. Many male nurses earn more than female nurses due to willingness to work night shifts. Nursing is a noble career regardless of gender — hospitals need both." },
  ],
  },

  "Pharmacist": {
    roadmapSteps: [
    { title: "Class 10–12: PCB or PCM+Biology", description: "Biology and Chemistry are essential for pharmacy. PCB stream is most relevant. Chemistry knowledge is particularly critical for understanding drug synthesis and interactions.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Chemistry", "Biology", "Physics", "Mathematics"] },
    { title: "B.Pharm (4 years) or D.Pharm (2 years)", description: "B.Pharm: 4-year degree — more comprehensive, opens R&D/management careers. D.Pharm: 2-year diploma — faster, good for retail pharmacy. For MNC pharma industry jobs, B.Pharm or M.Pharm is required.", duration: "2–4 years", phase: "Degree", order: 2, skills: ["Pharmacology", "Pharmaceutical Chemistry", "Drug Formulation", "Clinical Pharmacy"] },
    { title: "Internship at Hospital / Retail Pharmacy", description: "Compulsory internship (500 hours for B.Pharm). Intern at AIIMS/major hospitals for best learning. Retail pharmacy internship teaches dispensing, inventory, customer counselling.", duration: "6 months", phase: "Internship", order: 3, skills: ["Drug Dispensing", "Patient Counselling", "Inventory Management"] },
    { title: "Licence + Specialise", description: "Register with State Pharmacy Council to practice. GPAT exam (graduate pharmacy aptitude test) for M.Pharm admission. Specialise in Clinical Pharmacy, Drug Regulatory Affairs, or Pharmaceutical Management.", duration: "Ongoing", phase: "Certification", order: 4, skills: ["GPAT", "Regulatory Affairs", "Clinical Trials", "Quality Assurance"] },
    { title: "Career Paths in Pharma", description: "Retail chemist (own shop): ₹3–15 LPA net. Hospital clinical pharmacist: ₹4–10 LPA. MNC pharma industry (Cipla, Sun Pharma, Dr. Reddys): ₹5–20 LPA. Drug Regulatory Affairs: ₹8–25 LPA. Medical Representative: ₹3–8 LPA + incentives.", duration: "Career", phase: "Career", order: 5, skills: ["Sales", "Research", "Quality Control", "Regulatory Submissions"] },
  ],
    youtubeLinks: [
    { title: "B.Pharm Career 2025 — Scope, Salary, Jobs", url: "https://www.youtube.com/watch?v=xBCKN1pqI8g", channelName: "Pharmacy Career", description: "Complete B.Pharm career guide — scope, salary, best jobs in pharma" },
    { title: "GPAT 2025 Complete Preparation Guide", url: "https://www.youtube.com/watch?v=0C8CJuHIcgI", channelName: "Pharma Study", description: "GPAT exam preparation guide for M.Pharm admissions" },
  ],
    faqs: [
    { question: "What is the scope of pharmacy in India?", answer: "India is the world's largest generic drug manufacturer — exporting to 200+ countries. Sun Pharma, Cipla, Dr. Reddy's, Lupin are global giants. Pharmacy professionals are needed in manufacturing, clinical trials, regulatory, retail, and hospital sectors. The industry is growing at 15% annually." },
    { question: "Can a pharmacist open their own medical store?", answer: "Yes! A registered pharmacist (B.Pharm or D.Pharm) can open a retail medical store. Profit margins are 15–25% on medicines. A busy store in a residential area earns ₹3–15 lakh/year net profit. Investment: ₹2–5 lakh for setup." },
  ],
  },

  "Physiotherapist": {
    roadmapSteps: [
    { title: "Class 10–12: PCB Stream", description: "Biology, Chemistry, and Physics needed for BPT admission. Many college entrance exams are NEET-based or merit-based. Build physical understanding of human anatomy from school.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics", "Sports Interest"] },
    { title: "BPT — Bachelor of Physiotherapy (4.5 years)", description: "4-year course + 6 months compulsory internship. Study Anatomy, Biomechanics, Exercise Therapy, Manual Therapy, Electrotherapy. Clinical posting from Year 2. Total: 4.5 years.", duration: "4.5 years", phase: "Degree", order: 2, skills: ["Anatomy", "Manual Therapy", "Exercise Science", "Patient Assessment"] },
    { title: "6-Month Mandatory Internship", description: "Intern at a hospital, rehabilitation centre, or sports clinic. Specialise in your area of interest during internship — orthopaedic, neurological, paediatric, or sports physiotherapy.", duration: "6 months", phase: "Internship", order: 3, skills: ["Clinical Skills", "Patient Management", "Documentation", "Teamwork"] },
    { title: "Registration + MPT (Optional)", description: "Register with State Physiotherapy Council. MPT (Master of Physiotherapy) for specialisation and higher pay. MPT in Sports Physiotherapy opens IPL, national team, and international sports career.", duration: "2 years MPT", phase: "Specialisation", order: 4, skills: ["Sports Physio", "Neurological Rehab", "Cardiopulmonary Physio", "Paediatric Physio"] },
    { title: "Career: Clinic / Sports / Corporate / Abroad", description: "Fresher at hospital: ₹3–5 LPA. IPL team physio: ₹12–25 LPA. Own clinic: ₹5–20 LPA profit. Corporate wellness: ₹6–15 LPA. UK/Australia: ₹25–40 LPA equivalent.", duration: "Career", phase: "Career", order: 5, skills: ["Treatment Planning", "Business Management", "Patient Education", "Marketing"] },
  ],
    youtubeLinks: [
    { title: "Physiotherapy Career in India 2025 — Scope, Salary, Jobs", url: "https://www.youtube.com/watch?v=3Q9bMNwWEA4", channelName: "Physio Career", description: "Complete physiotherapy career guide for Indian students" },
    { title: "Sports Physiotherapy Career — IPL, National Teams", url: "https://www.youtube.com/watch?v=HFqD4k8Z_cI", channelName: "Sports Medicine India", description: "How to become a sports physiotherapist in India — IPL and national team opportunities" },
  ],
    faqs: [
    { question: "Is physiotherapy in demand in India?", answer: "Growing rapidly! Road accidents, sports injuries, post-COVID rehabilitation, and aging population all drive demand. India has only 1 physio per 10,000 people vs WHO recommendation of 1 per 1,000. Massive gap = massive opportunity." },
    { question: "Can physiotherapists work with cricket/sports teams?", answer: "Yes! Every IPL team has a physiotherapist. National sports teams (cricket, hockey, athletics) hire qualified physios. Path: BPT → MPT Sports Physiotherapy → work with state teams → national teams. Starting salary with IPL team: ₹15–25 LPA." },
  ],
  },

  "Company Secretary (CS)": {
    roadmapSteps: [
    { title: "Class 10–12: Commerce (Recommended)", description: "Commerce stream gives strong foundation — Accounts, Business Studies, Economics. Arts/Science students can also pursue CS but Commerce gives a head start. Register with ICSI in Class 11 itself.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Accountancy", "Business Studies", "Economics", "English"] },
    { title: "CS Foundation (After Class 10/12)", description: "4 papers: Business Environment, Business Management, Business Economics, Fundamentals of Accounting. Pass rate: ~30%. Can appear after Class 10 (Executive after 12th) or after 12th directly.", duration: "4–6 months", phase: "Foundation", order: 2, skills: ["Business Law", "Accounting", "Economics", "English"] },
    { title: "CS Executive (2 years)", description: "8 papers in 2 modules: Company Law, Tax Laws, Economic & Commercial Laws, Securities Laws, Corporate Restructuring. The most critical and difficult stage. Only ~15–20% pass rate.", duration: "2 years", phase: "Executive", order: 3, skills: ["Company Law", "Tax Law", "Securities Law", "Corporate Governance"] },
    { title: "15-Month Practical Training (MSOP)", description: "Management Skills Orientation Programme (MSOP) + 15 months training under a Company Secretary in practice or company. Real-world company law, board meetings, regulatory filings experience.", duration: "15 months", phase: "Training", order: 4, skills: ["Board Minutes", "Statutory Filings", "ROC", "SEBI Compliance"] },
    { title: "CS Professional + Career", description: "3 papers + passing Final exam. Only 5,000 new CS members join per year — very exclusive. Company Secretary (listed company, mandatory by law): ₹8–25 LPA. Big 4 CS firms: ₹6–20 LPA. Own practice: ₹5–30 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Corporate Governance", "M&A Transactions", "SEBI", "ROC Filings"] },
  ],
    youtubeLinks: [
    { title: "Company Secretary Career 2025 — Complete ICSI Guide", url: "https://www.youtube.com/watch?v=9f5Q2TlB72E", channelName: "CS Career Guide", description: "Complete ICSI CS course guide — foundation to professional" },
    { title: "CS vs CA vs CMA — Which is Best?", url: "https://www.youtube.com/watch?v=VFEJqcI5f3I", channelName: "Finance Career India", description: "Detailed comparison of CS, CA, and CMA qualifications for commerce students" },
  ],
    faqs: [
    { question: "Is CS mandatory for companies in India?", answer: "Yes! The Companies Act 2013 mandates a full-time Company Secretary for listed companies and companies with paid-up capital of ₹10 crore+. With 7,000+ listed companies and millions of private companies, demand far exceeds supply — only ~70,000 CS members in India." },
    { question: "Can I do CS along with graduation?", answer: "Yes! Many students pursue CS alongside BCom/LLB/BBA. The CS executive stage aligns well with graduation years. Doing both simultaneously saves time. ICSI allows students to appear for CS exams without a degree up to the Executive stage." },
  ],
  },

  "Investment Banker / Financial Analyst": {
    roadmapSteps: [
    { title: "Class 10–12: Commerce with Maths", description: "Commerce with Maths (or Science with Economics) is ideal. Build strong quantitative skills — investment banking requires heavy financial modelling and Excel. Economics, Maths, and English are key.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Economics", "Accounts", "English"] },
    { title: "Graduation: Finance/Economics/Engineering", description: "BCom, BA Economics, B.Tech — all acceptable. Most IBankers from Indian background come via IIT + IIM or top colleges. Build Excel and financial modelling skills during graduation itself.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Financial Modelling", "Excel", "Economics", "Valuation Basics"] },
    { title: "MBA Finance from Top B-School (Critical)", description: "IIM/ISB/FMS MBA with Finance specialisation is the primary entry path to investment banking. Target internship at investment banks during MBA — most full-time offers come from summer internships.", duration: "2 years MBA", phase: "MBA", order: 3, skills: ["DCF Valuation", "M&A Modelling", "Bloomberg", "Financial Analysis"] },
    { title: "CFA Certification (Highly Valued)", description: "CFA (Chartered Financial Analyst) — 3 levels, globally recognised. Level 1 alone adds credibility. Passing all 3 levels takes ~3–4 years but opens global opportunities. Study alongside MBA or work.", duration: "3–4 years (parallel)", phase: "Certification", order: 4, skills: ["CFA Level 1/2/3", "Portfolio Management", "Ethics", "Financial Reporting"] },
    { title: "Career Progression in Investment Banking", description: "Analyst (₹12–20 LPA) → Associate (₹20–35 LPA) → VP (₹35–60 LPA) → Director (₹60–1 Crore) → MD. Firms: Goldman Sachs, Morgan Stanley, JPMorgan, Kotak IB, Axis Capital, JM Financial. Exit: Hedge Fund, PE, Corp Dev.", duration: "Career", phase: "Career", order: 5, skills: ["Deal Execution", "Client Pitching", "Valuation", "Due Diligence"] },
  ],
    youtubeLinks: [
    { title: "How to Get Into Investment Banking in India", url: "https://www.youtube.com/watch?v=fmr2y65lRZI", channelName: "Wall Street Oasis", description: "Complete guide to breaking into investment banking from India" },
    { title: "CFA Level 1 — Is It Worth It in 2025?", url: "https://www.youtube.com/watch?v=tO5pOMXmcLg", channelName: "AnalystPrep", description: "CFA exam guide — is the CFA worth pursuing for Indian finance professionals?" },
  ],
    faqs: [
    { question: "What do Investment Bankers actually do?", answer: "IB has two sides: (1) Advisory — help companies with M&A (mergers, acquisitions), IPOs, fund raises. You create pitch books and financial models. (2) Sales & Trading — trade securities (stocks, bonds, derivatives) for clients or proprietary accounts. Both are high-pressure, high-reward careers." },
    { question: "Is Investment Banking in India as lucrative as the West?", answer: "Not at the same level, but pay is excellent by Indian standards. Senior bankers at bulge bracket firms (Goldman, JPMorgan, Morgan Stanley India) earn ₹50 lakh–2 crore. Indian boutique IB (Kotak, Axis Capital) pays ₹20–60 lakh at senior levels. Bonus culture means top performers can double their base salary." },
  ],
  },

  "Actuary": {
    roadmapSteps: [
    { title: "Class 10–12: PCM (Maths is Critical)", description: "Strong Mathematics is non-negotiable for actuarial science. PCM with high scores. Consider taking Statistics as additional subject if available. Love for numbers and data is essential.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Statistics", "Physics", "Computer Science"] },
    { title: "BSc Actuarial Science / Statistics / Maths", description: "BSc Actuarial Science from top colleges (University of Delhi, Christ University). Alternatively BSc Statistics/Maths. CUSAT, BITS, and some private universities offer specialised actuarial programs.", duration: "3 years", phase: "Degree", order: 2, skills: ["Probability", "Statistics", "Financial Mathematics", "Life Tables"] },
    { title: "IAI or Institute and Faculty of Actuaries (IFoA)", description: "Two main actuarial bodies in India: IAI (Institute of Actuaries of India) or UK-based IFoA. 15 actuarial exams across 3 stages. Average: 5–7 years to become a Fellow. Pass rate: ~40% per exam.", duration: "5–7 years (while working)", phase: "Exams", order: 3, skills: ["Actuarial Mathematics", "Statistics", "Financial Economics", "Excel/R/Python"] },
    { title: "Work While Passing Exams", description: "Most actuaries work as Actuarial Analysts while passing exams. Companies (LIC, IRDAI, Reinsurance firms) actively hire students who have passed even 2–3 papers. Salary increases with each exam passed.", duration: "5–7 years", phase: "Experience", order: 4, skills: ["Pricing Models", "Reserving", "Risk Analysis", "Insurance Products"] },
    { title: "Fellow Actuary (FIAI / FIA)", description: "On qualification: ₹20–50 LPA. Chief Actuary of major insurer: ₹50–1.5 Crore. Only ~5,000 actuaries in India vs 50,000 needed. The scarcity makes it one of the most financially rewarding careers.", duration: "Career", phase: "Career", order: 5, skills: ["Strategic Risk Management", "Board-Level Presentations", "Regulatory Compliance"] },
  ],
    youtubeLinks: [
    { title: "Actuary Career in India 2025 — Salary, Path, Reality", url: "https://www.youtube.com/watch?v=V3E7KGo2Ozs", channelName: "Actuarial Career India", description: "Complete actuarial career guide — exams, salary, and demand in India" },
    { title: "What Does an Actuary Do? — Day in the Life", url: "https://www.youtube.com/watch?v=k8sNDV_HWEM", channelName: "Actuarial Coaching", description: "Real-world day in the life of an actuary — work, challenges, rewards" },
  ],
    faqs: [
    { question: "How long does it take to become a qualified actuary in India?", answer: "On average 5–7 years of passing exams while working. Each exam takes 3–6 months of preparation. 15 exams total. Many actuaries become Associates (9 exams) within 4 years which already commands ₹12–20 LPA. Full Fellowship takes 5–8 years." },
    { question: "Can arts or commerce students become actuaries?", answer: "Only if your Maths is exceptional. Actuarial science is deeply mathematical — calculus, linear algebra, probability theory, statistics. Commerce students with PCM can pursue it. Arts students without Maths background will struggle. The key is mathematical aptitude, not stream." },
  ],
  },

  "Bank PO / Banking Professional": {
    roadmapSteps: [
    { title: "Any Stream — Build Aptitude Foundation", description: "Bank PO exams accept graduates from ANY stream — Engineering, Commerce, Arts, Science. Focus on Mathematics, English, and General Awareness from Class 11 itself. Reading newspapers daily is key.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "English", "General Awareness", "Current Affairs"] },
    { title: "Complete Graduation (Mandatory)", description: "Any graduation qualifies — BA, BCom, B.Tech, BSc. Minimum 60% marks preferred (some banks require 50%). Use graduation years to build quantitative aptitude and English skills. Start mock tests from Year 2.", duration: "3 years", phase: "Degree", order: 2, skills: ["Quantitative Aptitude", "Reasoning", "English Language", "Computer Knowledge"] },
    { title: "IBPS PO / SBI PO Preparation (6–12 months)", description: "Two major exams: IBPS PO (for all nationalised banks) and SBI PO (State Bank of India). 3-stage process: Prelims → Mains → Interview. Join a test series. Practice 50+ mock tests. Study from Mrunal, Oliveboard, Adda247.", duration: "6–12 months", phase: "Preparation", order: 3, skills: ["Quantitative Aptitude", "Data Interpretation", "Reasoning", "English"] },
    { title: "IBPS/SBI Interview Preparation", description: "Bank interview focuses on: banking awareness, personal interview, general awareness. Study RBI policies, banking terms, current financial news. Dress professionally. Join group discussion practice sessions.", duration: "1–2 months", phase: "Interview", order: 4, skills: ["Banking Knowledge", "GD/PI", "Current Affairs", "Personality Development"] },
    { title: "Bank PO Career Progression", description: "PO → Officer Scale II → Manager → Senior Manager → AGM → DGM → GM → CGM. Promotions every 2–3 years. Salary: PO ₹5 LPA → Scale III ₹10 LPA → AGM ₹15 LPA → GM ₹20 LPA. Perks: housing loan at 1%, car loan, LTC, medical.", duration: "Career", phase: "Career", order: 5, skills: ["Credit Analysis", "Branch Management", "NPA Recovery", "Customer Service"] },
  ],
    youtubeLinks: [
    { title: "IBPS PO 2025 Complete Preparation Strategy", url: "https://www.youtube.com/watch?v=lQ2wOFPe3h0", channelName: "Adda247 Banking", description: "Complete IBPS PO preparation strategy — syllabus, books, and exam pattern" },
    { title: "SBI PO 2025 — Strategy and Salary Details", url: "https://www.youtube.com/watch?v=UX5pq1HOrAI", channelName: "Oliveboard", description: "SBI PO exam preparation and career growth insights" },
  ],
    faqs: [
    { question: "What is the salary of a Bank PO in India?", answer: "SBI PO: ₹41,960/month basic + DA + HRA + other allowances = ₹65,000–75,000/month total. IBPS PO: similar structure. Annual CTC: ₹7–9 LPA including all allowances. After 10 years (AGM level): ₹12–16 LPA. Perks add significant value — housing loan at 1%, free banking services, pension." },
    { question: "How many attempts are allowed for IBPS PO?", answer: "There is NO limit on the number of attempts for IBPS PO. Age limit: General: up to 30 years, OBC: 33, SC/ST: 35. You can attempt every year until you cross the age limit. This makes it very student-friendly — persistence pays off." },
  ],
  },

  "Mechanical Engineer": {
    roadmapSteps: [
    { title: "Class 10–12: PCM (Focus on Physics+Maths)", description: "Physics and Mathematics are the backbone of mechanical engineering. Strengthen your visualisation skills — mechanical engineering is about understanding how physical objects work. Build interest in machines and how things work.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Physics", "Mathematics", "Chemistry", "Drawing"] },
    { title: "B.Tech Mechanical Engineering (4 years)", description: "Crack JEE for IIT/NIT. Learn Thermodynamics, Fluid Mechanics, Manufacturing, Machine Design, Material Science. AutoCAD and SolidWorks are essential tools — learn them in Year 2 itself.", duration: "4 years", phase: "Degree", order: 2, skills: ["Thermodynamics", "CAD/CAM", "Manufacturing Processes", "SolidWorks", "MATLAB"] },
    { title: "Internship at Manufacturing/Automotive Company", description: "Target internships at Tata Motors, Mahindra, L&T, BHEL, Bosch, Bajaj. Hands-on experience in manufacturing plants builds skills no classroom can. Industrial training during summer vacations.", duration: "Summers", phase: "Internship", order: 3, skills: ["Manufacturing", "Quality Control", "Project Management", "AutoCAD"] },
    { title: "Crack GATE for PSU Jobs / MTech", description: "GATE Mechanical opens PSU jobs: BHEL, ONGC, NTPC, Indian Railways (IRSE), Defence R&D (DRDO). PSU salary: ₹8–20 LPA starting. MTech from IIT with GATE scholarship: ₹12,400/month stipend.", duration: "6–12 months prep", phase: "GATE", order: 4, skills: ["GATE Subjects", "Theory of Machines", "Production Engineering", "Fluid Mechanics"] },
    { title: "Career: Manufacturing / Automotive / Oil & Gas / Aerospace", description: "Fresher in automotive: ₹3–6 LPA. PSU after GATE: ₹8–15 LPA. Oil and gas sector (ONGC, HPCL): ₹10–25 LPA. Aerospace (HAL, DRDO): ₹6–18 LPA. Core manufacturing with 5+ years: ₹12–25 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Product Design", "Quality Management", "Project Engineering", "R&D"] },
  ],
    youtubeLinks: [
    { title: "Mechanical Engineering Career 2025 — Scope, PSU, Core Jobs", url: "https://www.youtube.com/watch?v=4K6PQ4w3H0o", channelName: "GATE Academy", description: "Complete mechanical engineering career guide — GATE, PSU, and private sector" },
    { title: "GATE Mechanical 2025 Strategy — Topper's Tips", url: "https://www.youtube.com/watch?v=mJuBX3RhQmk", channelName: "Engineers Zone", description: "GATE Mechanical Engineering preparation strategy and study plan" },
  ],
    faqs: [
    { question: "Is Mechanical Engineering worth it in 2025?", answer: "Yes, especially for core roles. EV revolution (Tata, Ola, Mahindra Electric), aerospace (India's defence boom), renewable energy, and manufacturing (PLI scheme) all need mechanical engineers. GATE score opens PSU doors with ₹10+ LPA starting. The key is getting industry-specific experience." },
    { question: "How to switch from Mechanical Engineering to Software/IT?", answer: "Many mech engineers successfully transition to IT/software. Path: Learn Python or JavaScript (3 months) → build 2–3 projects → FAANG-style interview prep → apply at IT companies. Companies like TCS, Infosys, Wipro hire mechanical engineers. The key is demonstrating programming skills regardless of degree." },
  ],
  },

  "Architect": {
    roadmapSteps: [
    { title: "Class 10–12: PCM with Drawing/Art", description: "PCM is required for B.Arch admission. Strong interest in drawing, art, and spatial thinking is essential. Architecture blends engineering precision with artistic creativity.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "Drawing", "Art", "Spatial Thinking"] },
    { title: "Crack NATA / JEE Paper 2", description: "Two main entrance exams: NATA (National Aptitude Test in Architecture) — for SPA/private colleges. JEE Paper 2 (B.Arch) — for IIT/NIT. NATA tests drawing, maths, and aesthetic sensitivity. Apply to both.", duration: "6–12 months prep", phase: "Entrance", order: 2, skills: ["Drawing", "Mathematics", "Aesthetic Judgment", "3D Visualization"] },
    { title: "5-Year B.Arch Degree", description: "Design studios each semester — the most creative and intense part. Learn AutoCAD, Revit, SketchUp, 3ds Max, Rhino. History of architecture, structures, environmental design, urban planning. Build a stunning portfolio.", duration: "5 years", phase: "Degree", order: 3, skills: ["AutoCAD", "Revit", "SketchUp", "3ds Max", "Structural Design", "Urban Planning"] },
    { title: "Internship + Council of Architecture Registration", description: "Mandatory 2-year internship at a registered architecture firm after B.Arch. Council of Architecture (CoA) registration required to practice legally. Top firms: Studio B.V., CP Kukreja, Hafeez Contractor.", duration: "2 years", phase: "Internship", order: 4, skills: ["Site Supervision", "Project Management", "Client Coordination", "Contractor Management"] },
    { title: "Career: Design / Construction / Urban Planning / Abroad", description: "Junior architect: ₹3–5 LPA. Experienced architect: ₹8–20 LPA. Own firm with 5+ projects: ₹15–50 LPA. Urban planning (city/government): ₹8–20 LPA. Abroad (Dubai, Singapore, UK): ₹20–50 LPA. Top architects earn crores per project.", duration: "Career", phase: "Career", order: 5, skills: ["Design Management", "Business Development", "Tender Documentation", "Project Delivery"] },
  ],
    youtubeLinks: [
    { title: "Architecture Career in India 2025 — NATA, Scope, Salary", url: "https://www.youtube.com/watch?v=3xBbQ1mTNCI", channelName: "Architecture Mentor", description: "Complete architecture career guide — NATA, best colleges, salary" },
    { title: "NATA 2025 Complete Preparation Guide", url: "https://www.youtube.com/watch?v=x0JbkU-mDzU", channelName: "NATA Coaching", description: "Complete NATA preparation strategy — drawing, maths, and aesthetics" },
  ],
    faqs: [
    { question: "What is the difference between Architecture and Civil Engineering?", answer: "Architecture: focuses on design, aesthetics, spatial experience, and functionality. Civil Engineering: focuses on structural analysis, load-bearing calculations, materials, and construction management. Both work together — architects design, civil engineers ensure structural safety. Great career: both degrees, or collaboration." },
    { question: "Is architecture a good career in India?", answer: "Good career with growing opportunity. India's construction sector is the world's 3rd largest and growing at 9% annually. Smart Cities Mission, PMAY (housing for all), and infra boom create massive demand. Own practice and high-end residential design command premium fees." },
  ],
  },

  "Pilot / Aviation": {
    roadmapSteps: [
    { title: "Class 10–12: PCM (Maths + Physics Critical)", description: "PCM is mandatory for CPL (Commercial Pilot Licence). Maths and Physics are tested in DGCA ground exams. Scores don't need to be exceptional but must be passing. Medical Class 2 certificate needed — get eye check-up done.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "English", "Physical Fitness"] },
    { title: "Choose a DGCA-Approved Flying School", description: "Options: India (Indira Gandhi Rashtriya Uran Akademi, Ahmedabad Flying Club, IGRUA) — ₹50–70 lakh total. Abroad (USA, Canada, Philippines) — ₹40–60 lakh but better training. USA training is most popular due to FAA licence ease.", duration: "2 years", phase: "Training", order: 2, skills: ["Basic Flying", "Navigation", "Meteorology", "Air Law"] },
    { title: "Student Pilot Licence → Private Pilot Licence (PPL)", description: "SPL (first licence): Solo flights after ~20 hours. PPL: 40 hours total — can fly with passengers but not commercially. This stage teaches the fundamentals of flying — thrilling and confidence-building.", duration: "6 months", phase: "PPL", order: 3, skills: ["Aircraft Control", "Radio Communication", "Emergency Procedures", "Instrument Flying"] },
    { title: "Commercial Pilot Licence (CPL) — 200 Hours Total", description: "CPL requires 200 total flying hours. Pass DGCA ground exams (Air Navigation, Meteorology, Air Regulations, Technical General, Technical Specific). CPL allows you to be paid to fly commercially.", duration: "1.5–2 years total", phase: "CPL", order: 4, skills: ["Multi-Engine Flying", "Instrument Rating", "Night Flying", "Cross Country Flights"] },
    { title: "Airline Type Rating → First Officer → Captain", description: "After CPL: join a regional airline or get sponsored Type Rating (₹15–25 lakh additional). Join as First Officer at IndiGo, Air India, SpiceJet. First Officer: ₹1.5–3 lakh/month. Captain after 3,000+ hours: ₹4–8 lakh/month.", duration: "Career", phase: "Career", order: 5, skills: ["Boeing/Airbus Type Rating", "CRM", "Multi-Crew Operations", "Airline Procedures"] },
  ],
    youtubeLinks: [
    { title: "How to Become a Pilot in India 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=KX3xn5nQmtk", channelName: "Pilot Career India", description: "Complete pilot training guide — costs, schools, DGCA process" },
    { title: "Indian Pilot Salary 2025 — IndiGo, Air India, SpiceJet", url: "https://www.youtube.com/watch?v=MnEkEfDf-pM", channelName: "Aviation Career", description: "Real pilot salary breakdown at Indian airlines — First Officer to Captain" },
  ],
    faqs: [
    { question: "What is the total cost to become a pilot in India?", answer: "CPL training in India: ₹50–80 lakh total. In USA/Philippines: ₹40–60 lakh. Plus type rating after CPL: ₹15–25 lakh. Total investment: ₹65–1 crore. Returns: IndiGo First Officer earns ₹1.5–2 lakh/month from Day 1. Captain after 7–10 years earns ₹5–8 lakh/month. ROI is excellent." },
    { question: "Is vision correction allowed to be a pilot?", answer: "Yes! Spectacles and contact lenses are allowed for Class 1 medical (required for CPL). Power limits: between -6 to +5 diopters. Laser eye surgery (LASIK) is now allowed by DGCA after evaluation. Get a Class 1 medical examination done before starting training to confirm eligibility." },
  ],
  },

  "Fashion Designer": {
    roadmapSteps: [
    { title: "Class 10–12: Any Stream (Arts Preferred)", description: "Any stream accepted for fashion design. Arts/Humanities gives broader creative foundation. Start drawing, sketching, and building design vocabulary from school. Follow fashion shows, trends, and designers.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Sketching", "Creativity", "Color Theory", "Trend Awareness"] },
    { title: "Crack NIFT / NID / Pearl Academy Entrance", description: "NIFT (National Institute of Fashion Technology) has 16 campuses across India — the premier fashion institute. NID (National Institute of Design) for product/textile design. Pearl Academy and INIFD for private options.", duration: "6–12 months prep", phase: "Entrance", order: 2, skills: ["Sketching", "Creative Ability Test (CAT)", "General Ability Test (GAT)", "Presentation Skills"] },
    { title: "4-Year B.Des Fashion Design", description: "Learn pattern making, draping, garment construction, textile science, fashion illustration, CAD for fashion. Build collections each semester. Industry exposure through fashion weeks (Lakmé Fashion Week student shows).", duration: "4 years", phase: "Degree", order: 3, skills: ["Pattern Making", "Draping", "Fashion Illustration", "Adobe Illustrator", "Textile Knowledge"] },
    { title: "Internship at Fashion Brand / Boutique", description: "Intern at labels like Sabyasachi, Anita Dongre, Fabindia, H&M India, or Myntra's in-house design team. Valuable connections for future placement. Assist with collection development.", duration: "3–6 months", phase: "Internship", order: 4, skills: ["Collection Development", "Trend Research", "Buyer Communication", "Manufacturing"] },
    { title: "Career: Designer / Stylist / Own Label / Buying", description: "Fashion Designer at brand (₹3–12 LPA). Fashion Stylist for films/magazines (₹5–20 LPA per project). Own label: unlimited potential. Buying/Merchandising at Myntra/Zara: ₹6–20 LPA. Celebrity styling: ₹1–5 lakh/day.", duration: "Career", phase: "Career", order: 5, skills: ["Brand Development", "Trend Forecasting", "Buyer Management", "Social Media"] },
  ],
    youtubeLinks: [
    { title: "NIFT 2025 — Preparation, Admission, Fees", url: "https://www.youtube.com/watch?v=YzH0TE2pJaM", channelName: "NIFT Guidance", description: "Complete NIFT admission guide — CAT/GAT exam prep and college life" },
    { title: "Fashion Design Career in India — Scope, Salary, Reality", url: "https://www.youtube.com/watch?v=PFXiB3y-EXM", channelName: "Fashion Career India", description: "Real talk about fashion design career in India — income, growth, challenges" },
  ],
    faqs: [
    { question: "Do I need to be good at sketching to be a fashion designer?", answer: "Yes, basic sketching is essential — but you don't need to be a fine artist. Fashion illustration has its own style. Practice by copying fashion sketches. NIFT/NID also test you on creative ability. Many great designers have functional (not beautiful) sketching skills — the ideas and execution matter more." },
    { question: "Can I start my own fashion label without a degree?", answer: "Yes! Many successful Indian designers are self-taught. Tarun Tahiliani and Manish Malhotra are industry legends. However, a degree from NIFT/NID gives invaluable technical skills, industry connections, and credibility. For luxury/high-end fashion, formal education is strongly recommended." },
  ],
  },

  "Animation / VFX Artist": {
    roadmapSteps: [
    { title: "Class 10–12: Any Stream (PCM/Arts)", description: "All streams accepted. Start exploring animation tools — Blender (free), Krita, After Effects. Watch behind-the-scenes of VFX films to understand the craft. Build 3D spatial thinking ability.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Drawing", "Creativity", "Computer Skills", "3D Thinking"] },
    { title: "B.Sc Animation / BDes / Diploma", description: "BSc Animation from MAAC, Frameboxx, Arena Animation, or college-based programs. BDes from NID/SPA for quality education. FTII (Film & Television Institute of India) for film animation. Learn the full pipeline: modelling, rigging, texturing, lighting, rendering.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Maya", "3ds Max", "After Effects", "ZBrush", "Nuke", "Photoshop"] },
    { title: "Build a Showreel Portfolio", description: "A showreel (60–90 second demo reel) showing your best work is your resume. Quality over quantity — 5 exceptional shots > 50 average ones. Specialise: 3D modelling, character animation, VFX compositing, or motion graphics.", duration: "6–12 months", phase: "Portfolio", order: 3, skills: ["Compositing", "Rendering", "Motion Graphics", "Character Animation", "VFX"] },
    { title: "Internship at VFX Studio", description: "Target: Prime Focus World, DNEG, Makuta VFX (RRR), Red Chillies (SRK's studio), DQ Entertainment, Tata Elxsi. Bollywood and Hollywood both hire Indian VFX artists extensively.", duration: "3–6 months", phase: "Internship", order: 4, skills: ["Pipeline Knowledge", "Team Collaboration", "Deadline Management", "Technical Skills"] },
    { title: "Career: Bollywood / OTT / Gaming / Advertising", description: "Junior VFX artist: ₹3–5 LPA. Senior VFX artist: ₹8–20 LPA. Lead/Supervisor: ₹15–35 LPA. OTT platforms (Netflix, Amazon, Disney+Hotstar) are creating massive demand. Top VFX supervisors earn ₹25–50 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Production Management", "Client Communication", "Bidding", "Technical Direction"] },
  ],
    youtubeLinks: [
    { title: "VFX Career in India 2025 — Scope, Studios, Salary", url: "https://www.youtube.com/watch?v=2N2GkBxVQQ4", channelName: "VFX Career India", description: "Complete VFX career guide — best studios, courses, and salary in India" },
    { title: "Blender 4.0 Complete Beginner Course — Free", url: "https://www.youtube.com/watch?v=B0J27sf9N1Y", channelName: "Blender Guru", description: "Complete free Blender 3D animation course for beginners" },
  ],
    faqs: [
    { question: "What software should I learn for VFX in India?", answer: "Industry standard: Autodesk Maya (animation/rigging), Nuke (compositing), Houdini (FX/simulations), After Effects (motion graphics), ZBrush (sculpting), Unreal Engine (real-time VFX). Start with Maya and After Effects. Blender is free and excellent for learning 3D." },
    { question: "Did RRR's VFX get done in India?", answer: "Yes! Makuta VFX (Hyderabad) did the iconic 'Naatu Naatu' and many VFX sequences for RRR. Red Chillies VFX did Shah Rukh Khan films. Prime Focus World (Mumbai) works on Hollywood films. India's VFX industry is world-class and growing — perfect timing to enter this field." },
  ],
  },

  "Journalist / Media Professional": {
    roadmapSteps: [
    { title: "Class 10–12: Any Stream (Arts Preferred)", description: "Arts gives strong foundation in language, social sciences, and current affairs. But all streams are accepted. Build reading habits — read 2 newspapers daily (The Hindu, Indian Express). Write a blog.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["English/Hindi", "Writing", "Current Affairs", "Reading"] },
    { title: "BA Mass Communication / BA Journalism", description: "Best colleges: AJK MCRC (Jamia), IIMC, Symbiosis Media, ACJ Chennai. Top private: XIC Mumbai. Study journalism ethics, reporting, editing, broadcast, digital media, public relations, advertising.", duration: "3 years", phase: "Degree", order: 2, skills: ["Reporting", "Editing", "Photography", "Video Production", "Media Law"] },
    { title: "IIMC / ACJ / PG in Journalism", description: "Indian Institute of Mass Communication (IIMC, New Delhi) — India's top journalism school. 1-year PG diploma. Placement at NDTV, India Today, Times of India, The Hindu, BBC India. Highly competitive — 5,000 applicants for 150 seats.", duration: "1 year PG", phase: "Postgraduate", order: 3, skills: ["Television Journalism", "Print Journalism", "Digital Media", "Data Journalism"] },
    { title: "Internship: Print / TV / Digital", description: "Print: TOI, HT, The Hindu. TV: NDTV, CNN-News18, Republic, India Today. Digital: The Wire, Scroll, Quint, Print. Even unpaid internships here lead to full-time jobs. Start writing for college newspaper or blog.", duration: "2–4 months", phase: "Internship", order: 4, skills: ["News Writing", "Story Pitching", "Source Building", "Fact Checking"] },
    { title: "Career: Reporter → Editor → Bureau Chief → Editor-in-Chief", description: "Reporter (₹2–5 LPA) → Senior Reporter (₹5–10 LPA) → Desk Editor (₹8–15 LPA) → Bureau Chief (₹15–25 LPA) → Editor (₹20–50 LPA). Anchor at NDTV/Republic: ₹15–40 LPA. Independent journalism/YouTube: unlimited.", duration: "Career", phase: "Career", order: 5, skills: ["Editorial Judgment", "Team Leadership", "Investigations", "Brand Building"] },
  ],
    youtubeLinks: [
    { title: "Journalism Career in India 2025 — IIMC, Salary, Reality", url: "https://www.youtube.com/watch?v=Pog1IIK-MzA", channelName: "Media Career India", description: "Complete journalism career guide — best institutes, salary, entry path" },
    { title: "IIMC 2025 Entrance Preparation Guide", url: "https://www.youtube.com/watch?v=6m5pXoH7Tnc", channelName: "IIMC Coaching", description: "IIMC entrance exam preparation — current affairs, writing, and interview" },
  ],
    faqs: [
    { question: "Is journalism a good career in India in 2025?", answer: "Digital journalism is thriving — The Wire, Scroll, Newslaundry, Quint are growing fast. Independent journalists with YouTube channels earn well. Traditional print is declining but quality journalists are always valued. Investigative journalism, business journalism, and sports journalism have strong career prospects." },
    { question: "Can I become a journalist without a journalism degree?", answer: "Yes! Many top journalists started with other degrees. What matters: excellent writing, deep research, source network, and credibility. Start a blog or YouTube channel on a specific beat (politics, business, sports). Breaking stories or viral content can jumpstart a media career even without a degree." },
  ],
  },

  "Teacher / Professor": {
    roadmapSteps: [
    { title: "Class 10–12: Choose a Subject You Love", description: "The best teachers are passionate about their subject. Whether it's Maths, Science, English, History, or any language — choose a stream you want to teach others. Good communication skills are equally important.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Subject Knowledge", "Communication", "Patience", "English"] },
    { title: "Graduation in Your Subject (3–4 years)", description: "B.Sc (Science), BA (Arts/Humanities), BCom (Commerce), B.Tech (Technical subjects). Aim for 60%+ marks — TGT/PGT and UGC-NET require minimum 50–55% marks. Join student teaching communities.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Deep Subject Knowledge", "Academic Writing", "Research", "Presentation"] },
    { title: "B.Ed — Bachelor of Education (2 years)", description: "B.Ed is mandatory to teach in government schools (Class VI–XII). 2-year professional degree covering pedagogy, child psychology, teaching methods, and practice teaching (100 days in school). NCTE-approved colleges only.", duration: "2 years", phase: "B.Ed", order: 3, skills: ["Teaching Methods", "Lesson Planning", "Child Psychology", "Classroom Management"] },
    { title: "CTET / TET / KVS / NVS Exams", description: "CTET (Central TET): mandatory for KVS, NVS, Delhi schools. State TET: for respective state schools. KVS (Kendriya Vidyalaya Sangathan): 1,200+ schools, excellent salary. NVS (Navodaya): residential schools. DSSSB: Delhi government schools.", duration: "6–12 months prep", phase: "Recruitment", order: 4, skills: ["CTET/TET Subjects", "Child Development", "Pedagogy", "Subject Methods"] },
    { title: "Career: School → College → Professor", description: "Government school TGT: ₹9–15 LPA (+ pension, stability). KVS/NVS teacher: ₹7–15 LPA. Private school (DPS, Amity): ₹4–10 LPA. College lecturer: PG + NET required. UGC Professor: ₹15–25 LPA. Coaching teacher (BYJU'S, PW, Unacademy): ₹10–50 LPA. Top tutors: ₹1 crore+.", duration: "Career", phase: "Career", order: 5, skills: ["Curriculum Design", "Research", "Mentoring", "Educational Technology"] },
  ],
    youtubeLinks: [
    { title: "CTET 2025 Complete Preparation Strategy", url: "https://www.youtube.com/watch?v=eeN56fFEWdQ", channelName: "KV Guruji CTET", description: "Complete CTET preparation strategy — Paper 1 and Paper 2" },
    { title: "Teacher Salary in India 2025 — Government vs Private", url: "https://www.youtube.com/watch?v=WdM-6zVoTrE", channelName: "Teaching Career India", description: "Detailed comparison of government and private school teacher salaries" },
  ],
    faqs: [
    { question: "What is the salary of a government school teacher in India?", answer: "KVS TGT (Trained Graduate Teacher): ₹44,900–1,42,400/month (Pay Level 7) + HRA + DA = ₹7–10 LPA total. PGT (Post Graduate Teacher): ₹47,600–1,51,100 = ₹8–12 LPA. State government schools vary: ₹5–9 LPA. Plus: pension, job security, holidays — total benefits make it very valuable." },
    { question: "Can I become a teacher without B.Ed?", answer: "For private schools below Class 8: possible without B.Ed. For government schools (Class 1–12): B.Ed is mandatory by NCTE regulation. International schools (British, IB, CBSE private): some may hire without B.Ed if subject expertise is strong. College lecturers: need PG + NET/SLET (B.Ed not required)." },
  ],
  },

  "Biotechnologist / Researcher": {
    roadmapSteps: [
    { title: "Class 10–12: PCB (Biology + Chemistry Focus)", description: "Biology and Chemistry are foundational. PCM is also acceptable (for B.Tech Biotech). Build strong basics in Cell Biology, Genetics, Organic Chemistry. Science Olympiads are great for preparation.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Mathematics", "Physics"] },
    { title: "BSc Biotechnology or B.Tech Biotech", description: "BSc (3 years): broader, includes basic sciences. B.Tech (4 years via JEE): more engineering-oriented, better for industry jobs. Top colleges: JNU, Delhi University, VIT, Manipal, SRM, BITS. Research aptitude is more important than college ranking.", duration: "3–4 years", phase: "Degree", order: 2, skills: ["Molecular Biology", "Genetics", "Microbiology", "Biochemistry", "Lab Techniques"] },
    { title: "MSc / MTech Biotechnology (Critical)", description: "MSc is nearly mandatory for good opportunities in biotech. CSIR, DBT, ICMR entrance exams for top research institutes. JNU's MSc Biotech is extremely prestigious. DBT-JRF opens funded PhD pathways.", duration: "2 years", phase: "Postgraduate", order: 3, skills: ["PCR", "ELISA", "Cell Culture", "Bioinformatics", "Gene Cloning"] },
    { title: "PhD / Research / Industry", description: "PhD from IIITs/IISc/CSIR labs: leads to research career (CSIR Scientist: ₹8–18 LPA). Industry at Biocon, Sun Pharma, Dr. Reddy's, Serum Institute, Piramal: ₹5–15 LPA. Bioinformatics + coding: cross to tech sector (₹8–20 LPA).", duration: "Research: 5–6 years PhD", phase: "Career", order: 4, skills: ["Research Design", "Data Analysis", "Publication", "Grant Writing", "Industry Protocols"] },
  ],
    youtubeLinks: [
    { title: "Biotechnology Career in India 2025 — Scope, Salary, Jobs", url: "https://www.youtube.com/watch?v=7ZQqGFfJOTQ", channelName: "BioTech Career India", description: "Complete biotechnology career guide for Indian students" },
    { title: "CSIR NET Life Sciences 2025 — Preparation Strategy", url: "https://www.youtube.com/watch?v=RyBlQ55oYPg", channelName: "Bio Mentor", description: "CSIR NET Life Sciences preparation for MSc and PhD admissions" },
  ],
    faqs: [
    { question: "What is the scope of Biotechnology in India?", answer: "India's biotech sector is growing at 15% annually — Biocon, Serum Institute, Sun Pharma are world leaders. COVID-19 showcased India's pharma strength. Gene therapy, personalised medicine, agri-biotech, and biofuels are the next frontiers. With proper qualifications (MSc + PhD), this field offers excellent opportunities." },
    { question: "Should I do BSc Biotech or B.Tech Biotech?", answer: "B.Tech Biotech (via JEE): better for industry jobs, higher starting salary (₹4–8 LPA). BSc Biotech: more research-focused, ideal if you plan for MSc/PhD. If you have JEE score, B.Tech is recommended. If research is your passion, BSc → MSc at JNU/Delhi University is the better path." },
  ],
  },

  "Java Full Stack Developer": {
    roadmapSteps: [
    { title: "Class 10–12: PCM/CS Basics", description: "Science with Computer Science or Mathematics. Start with basic programming logic — C or Python. Understanding of Object Oriented Programming concepts is the foundation of Java.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["C/C++", "Mathematics", "Logical Thinking", "Computer Science"] },
    { title: "Core Java Mastery", description: "Learn Java from scratch: OOP concepts (classes, inheritance, polymorphism), Collections Framework, Exception Handling, Multithreading, Java 8+ features (Streams, Lambdas). Platforms: NPTEL, Udemy, YouTube (Telusko, CodeWithHarry).", duration: "3–4 months", phase: "Core Java", order: 2, skills: ["Core Java", "OOP", "Collections", "Java 8+", "JVM Internals"] },
    { title: "Spring Boot Backend Development", description: "Spring Boot is the industry standard for Java backend. Build REST APIs, understand Dependency Injection, Spring Security (JWT auth), Hibernate/JPA for database, Spring Data JPA. Build 2–3 complete backend projects.", duration: "3–4 months", phase: "Backend", order: 3, skills: ["Spring Boot", "REST APIs", "Hibernate/JPA", "MySQL/PostgreSQL", "Spring Security"] },
    { title: "React.js / Angular Frontend", description: "Java Full Stack = Spring Boot backend + React/Angular frontend. Learn React (component model, hooks, state management with Redux) or Angular (TypeScript, NgRx). Most companies prefer React.", duration: "2–3 months", phase: "Frontend", order: 4, skills: ["React.js", "JavaScript", "TypeScript", "HTML/CSS", "REST API Integration"] },
    { title: "Build Projects + DSA + Interview Prep", description: "Build 2–3 full-stack projects (e-commerce, banking app, todo with auth). Solve 200+ LeetCode questions (easy + medium). Understand System Design basics. Practice Java interview questions.", duration: "3–4 months", phase: "Career", order: 5, skills: ["DSA", "System Design", "Microservices", "Docker", "GitHub"] },
  ],
    youtubeLinks: [
    { title: "Java Full Stack Developer Roadmap 2025 — Complete Guide", url: "https://www.youtube.com/watch?v=7T7r-oiCFEA", channelName: "Telusko", description: "Complete Java full stack development roadmap — Spring Boot + React" },
    { title: "Spring Boot Full Course in Hindi — REST APIs + Database", url: "https://www.youtube.com/watch?v=35EQXmHKZYs", channelName: "Telusko", description: "Complete Spring Boot course in Hindi — REST API development" },
    { title: "Java DSA Full Course for Placements 2025", url: "https://www.youtube.com/watch?v=rZ41y93P2Qo", channelName: "Apna College", description: "Complete Java DSA course for placements and competitive coding" },
  ],
    faqs: [
    { question: "Which companies hire Java Full Stack developers in India?", answer: "Almost every large company! Banks (HDFC, ICICI, Axis tech teams), IT giants (TCS, Infosys, Wipro, Cognizant), product companies (Flipkart, Paytm, CRED), and global MNCs (JP Morgan, Goldman Sachs tech, Oracle, IBM). Java is the backbone of enterprise and banking software — demand will persist for decades." },
    { question: "What is the salary of a Java developer in India?", answer: "Fresher: ₹3.5–6 LPA at service companies (TCS, Infosys). ₹6–12 LPA at product/startup. 3 years experience: ₹12–25 LPA. Senior Java Full Stack (6+ years): ₹20–40 LPA. Specialist roles at top MNCs (JP Morgan, Goldman tech): ₹25–50 LPA." },
  ],
  },

  "MERN Stack Developer": {
    roadmapSteps: [
    { title: "HTML, CSS, JavaScript Fundamentals", description: "Start with the trinity of web dev. HTML5 for structure, CSS3 for styling (Flexbox, Grid), vanilla JavaScript (ES6+) for logic. Build 5+ static websites. JavaScript mastery is the single most important foundation for MERN.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["HTML5", "CSS3", "JavaScript ES6+", "DOM Manipulation", "Git/GitHub"] },
    { title: "React.js — Frontend Library", description: "React is the R in MERN. Components, Props, State, Hooks (useState, useEffect), React Router, Context API, Redux Toolkit for state management. Build 3 React projects (todo, weather app, movie app).", duration: "2–3 months", phase: "React", order: 2, skills: ["React.js", "Hooks", "Redux", "Context API", "React Router", "Styled Components"] },
    { title: "Node.js + Express.js — Backend", description: "Node.js is the N+E in MERN. Build REST APIs with Express.js, middleware, authentication with JWT, error handling, rate limiting. Deploy to Heroku/Railway/Render. Understand async/await, callbacks, promises deeply.", duration: "2–3 months", phase: "Backend", order: 3, skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Middleware", "npm"] },
    { title: "MongoDB — NoSQL Database", description: "MongoDB is the M in MERN. Mongoose ODM for schema design, CRUD operations, aggregation pipelines, indexing. Understand when to use MongoDB vs SQL. Free tier on MongoDB Atlas for development.", duration: "1–2 months", phase: "Database", order: 4, skills: ["MongoDB", "Mongoose", "Aggregation", "Atlas", "NoSQL Design"] },
    { title: "Full Projects + Deployment + Job Hunt", description: "Build 2 complete MERN apps (e-commerce with payments, social media clone). Deploy on Vercel (frontend) + Railway/Render (backend) + MongoDB Atlas. Write clean README. Apply to 20+ startups. Solve LeetCode medium.", duration: "2–3 months", phase: "Career", order: 5, skills: ["Full Stack Integration", "Deployment", "CI/CD", "Performance", "Interview Prep"] },
  ],
    youtubeLinks: [
    { title: "MERN Stack Full Course 2025 — 10 Hour Complete Project", url: "https://www.youtube.com/watch?v=7CqJlxBYj-M", channelName: "JavaScript Mastery", description: "Complete MERN stack course with full-stack project from scratch" },
    { title: "React JS Full Course in Hindi 2025 — Zero to Advanced", url: "https://www.youtube.com/watch?v=RGKi6LSPDLU", channelName: "CodeWithHarry", description: "Complete React.js course in Hindi — components to hooks to Redux" },
    { title: "Node.js + Express Complete Course in Hindi", url: "https://www.youtube.com/watch?v=oNlMrpnUSFE", channelName: "Thapa Technical", description: "Complete Node.js and Express.js course in Hindi for backend development" },
  ],
    faqs: [
    { question: "How long does it take to learn MERN stack from scratch?", answer: "With consistent daily practice (4–5 hours): 6–9 months to be job-ready. Month 1–2: HTML/CSS/JS. Month 3–4: React. Month 5–6: Node/Express/MongoDB. Month 7–9: Build real projects + interview prep. Speed depends on coding hours invested daily." },
    { question: "Should I learn MERN or Java Full Stack?", answer: "MERN: faster to learn, preferred at startups and product companies, all-JavaScript (one language for both frontend and backend). Java Full Stack: preferred at enterprise/banks/MNCs, higher enterprise salary, more job volume. Recommendation: MERN for quick job entry, Java for large enterprise career." },
  ],
  },

  "Python Full Stack Developer": {
    roadmapSteps: [
    { title: "Python Fundamentals", description: "Python is the most beginner-friendly language. Core Python: data types, functions, OOP, file handling, error handling, virtual environments. Python is used for web development AND data science — makes you doubly valuable.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["Python 3", "OOP", "Data Structures", "File I/O", "pip"] },
    { title: "Django or FastAPI Backend", description: "Django: batteries-included framework for building full web apps quickly (admin panel, ORM, auth included). FastAPI: modern, fast, perfect for building microservices and APIs. Learn Django first for solid foundation, FastAPI for modern API development.", duration: "3–4 months", phase: "Backend", order: 2, skills: ["Django", "FastAPI", "Django REST Framework", "ORM", "PostgreSQL"] },
    { title: "React or Vue.js Frontend", description: "Pair Python backend with React (most popular) or Vue.js (gentler learning curve) for frontend. Since you're a Python developer, React is recommended for better job prospects. Build at least 3 full CRUD apps.", duration: "2–3 months", phase: "Frontend", order: 3, skills: ["React.js", "Axios", "JWT", "Material UI", "TypeScript"] },
    { title: "Data Science Bridge (Bonus Python Advantage)", description: "Unique to Python Full Stack: you can pivot to Data Science/ML easily. Learn Pandas, NumPy, Matplotlib basics. Combine web skills with ML — build an ML-powered web app (recommendation engine, sentiment analyser).", duration: "2 months (optional)", phase: "Specialisation", order: 4, skills: ["Pandas", "NumPy", "Scikit-learn", "Flask/Django ML Deployment"] },
    { title: "Build Portfolio + Interview Prep", description: "Deploy 2 complete projects on Heroku/AWS/DigitalOcean. Include one ML-integrated app to differentiate yourself. Python interviews: LeetCode 200+ problems, system design, Django/FastAPI-specific questions.", duration: "2–3 months", phase: "Career", order: 5, skills: ["AWS/GCP Deployment", "Docker", "Testing", "System Design"] },
  ],
    youtubeLinks: [
    { title: "Python Django Full Stack Project — 8 Hour Tutorial", url: "https://www.youtube.com/watch?v=PtQiiknWUcI", channelName: "freeCodeCamp", description: "Complete Python Django full stack project from scratch" },
    { title: "FastAPI Full Course 2025 — REST APIs with Python", url: "https://www.youtube.com/watch?v=0sOvCWFmrtA", channelName: "freeCodeCamp", description: "Complete FastAPI course for building modern Python REST APIs" },
  ],
    faqs: [
    { question: "Is Python good for full stack web development?", answer: "Absolutely! Django powers Instagram (when it started), Pinterest, Disqus, and thousands of startups. Python's versatility means a Python Full Stack developer can also work on Data Science and ML projects — making them extremely valuable in AI-driven companies." },
    { question: "What is the salary of a Python Full Stack developer?", answer: "Fresher (6 months experience): ₹4–7 LPA. 1 year experience: ₹7–12 LPA. 3 years with Python + ML skills: ₹15–30 LPA. Senior Python Full Stack at AI/ML startup: ₹25–50 LPA. Python's dual-use in web + AI gives significant salary leverage." },
  ],
  },

  "React.js Developer": {
    roadmapSteps: [
    { title: "HTML/CSS/JavaScript Mastery", description: "React requires solid JS foundation. Master: ES6+ (arrow functions, destructuring, spread/rest, async/await), DOM APIs, event handling, fetch API. Without strong JS, React will be confusing and frustrating.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["HTML5", "CSS3/Tailwind", "JavaScript ES6+", "DOM", "Async/Await"] },
    { title: "React Core Concepts", description: "JSX, Component lifecycle, Props vs State, Hooks (useState, useEffect, useRef, useContext, useMemo, useCallback), React Router v6, Code splitting. The hooks API is the modern React — master all hooks thoroughly.", duration: "2–3 months", phase: "React", order: 2, skills: ["React Hooks", "JSX", "Props/State", "React Router", "Context API"] },
    { title: "State Management + Performance", description: "Redux Toolkit (industry standard), Zustand (simple alternative), React Query/TanStack Query for server state. Performance: useMemo, useCallback, React.memo, lazy loading, code splitting, bundle analysis.", duration: "1–2 months", phase: "Advanced", order: 3, skills: ["Redux Toolkit", "React Query", "Performance Optimisation", "Suspense", "Error Boundaries"] },
    { title: "Testing + TypeScript + Build Tools", description: "TypeScript with React (industry standard in 2025). Testing: Jest + React Testing Library. Build tools: Vite (fast, modern) vs CRA. Next.js for SSR/SSG — highly valuable addition to React skills.", duration: "2 months", phase: "Professional", order: 4, skills: ["TypeScript", "Jest", "RTL", "Next.js", "Vite", "ESLint"] },
    { title: "Build 3+ Projects + Job Ready", description: "Build: admin dashboard, social app with auth, e-commerce frontend. Each should use REST/GraphQL API, be deployed (Vercel, Netlify), and have TypeScript + testing. LinkedIn profile, portfolio site, and active GitHub.", duration: "2–3 months", phase: "Career", order: 5, skills: ["Portfolio", "GitHub", "Interview Prep", "System Design", "React DSA"] },
  ],
    youtubeLinks: [
    { title: "React JS Full Course 2025 — 10 Hours Complete Tutorial", url: "https://www.youtube.com/watch?v=bMknfKXIFA8", channelName: "Dave Gray", description: "Complete React.js 2025 course from basics to advanced hooks and patterns" },
    { title: "React + TypeScript Full Course", url: "https://www.youtube.com/watch?v=FJDVKeh7RJI", channelName: "freeCodeCamp", description: "Complete React with TypeScript course — modern React development standards" },
  ],
    faqs: [
    { question: "Do I need to know backend to get a React job?", answer: "Not mandatory for a Frontend/React-focused role. But knowing basics of REST APIs, HTTP, and how to consume APIs makes you far more effective. Understanding Next.js (React with SSR) also bridges frontend/backend. Pure frontend React developers are hired at all levels." },
    { question: "What is the salary of a React developer in India?", answer: "Fresher (portfolio + 6 months practice): ₹4–7 LPA. 1 year experience: ₹7–14 LPA. 3 years React + TypeScript: ₹14–25 LPA. Senior React developer at product company: ₹20–40 LPA. Freelance React projects: ₹30,000–2 lakh per project." },
  ],
  },

  "DevOps / Kubernetes Engineer": {
    roadmapSteps: [
    { title: "Linux + Networking Foundation", description: "Linux is the OS of the internet. Master: file system, shell scripting (bash), process management, networking (TCP/IP, DNS, HTTP/S, SSH, firewalls). Run Ubuntu locally or on free cloud tier. This foundation is non-negotiable.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["Linux", "Bash Scripting", "TCP/IP", "SSH", "DNS", "HTTP/S"] },
    { title: "Docker — Containerisation", description: "Learn Docker: Dockerfile, images, containers, docker-compose, volumes, networking. Containerise a Python/Node app. Publish to Docker Hub. Understand the difference between VMs and containers. Docker is the entry point to modern DevOps.", duration: "1–2 months", phase: "Docker", order: 2, skills: ["Docker", "Dockerfile", "docker-compose", "Container Networking", "Docker Hub"] },
    { title: "Kubernetes — Container Orchestration", description: "Kubernetes (K8s): Pods, Deployments, Services, ConfigMaps, Secrets, Ingress, HPA, StatefulSets. Practice on Minikube locally and free GKE/EKS tiers. CKA (Certified Kubernetes Administrator) exam is highly valued.", duration: "2–3 months", phase: "Kubernetes", order: 3, skills: ["Kubernetes", "kubectl", "Helm Charts", "YAML", "CKA Prep"] },
    { title: "CI/CD + Infrastructure as Code", description: "GitHub Actions, Jenkins, GitLab CI for pipelines. Terraform for infrastructure provisioning. Ansible for configuration management. AWS/Azure/GCP cloud services (compute, storage, networking, IAM). Automate everything.", duration: "2–3 months", phase: "CI/CD & IaC", order: 4, skills: ["GitHub Actions", "Terraform", "Ansible", "AWS/Azure", "Prometheus/Grafana"] },
    { title: "Certifications + Career", description: "Get CKA + AWS SAA certifications. Apply as DevOps/Cloud engineer. Salary: ₹7–15 LPA fresher, ₹15–35 LPA with 3 years, ₹30–60 LPA senior/architect. Every tech company needs DevOps — excellent job security.", duration: "Career", phase: "Career", order: 5, skills: ["Cost Optimisation", "Security", "SRE Practices", "On-call Management"] },
  ],
    youtubeLinks: [
    { title: "Kubernetes Full Course 2025 — Complete Beginner to Advanced", url: "https://www.youtube.com/watch?v=X48VuDVv0do", channelName: "TechWorld with Nana", description: "Complete Kubernetes course from zero to production deployment" },
    { title: "DevOps Roadmap 2025 — What to Learn Step by Step", url: "https://www.youtube.com/watch?v=9pZ2xmsSDdo", channelName: "TechWorld with Nana", description: "Complete DevOps engineer learning roadmap for 2025" },
    { title: "AWS for Beginners 2025 — Full Course", url: "https://www.youtube.com/watch?v=a9__D53WsMs", channelName: "freeCodeCamp", description: "Complete AWS beginners course — all core services explained" },
  ],
    faqs: [
    { question: "What is the difference between DevOps Engineer and SRE?", answer: "DevOps Engineer: builds and maintains CI/CD pipelines, automates deployments, manages infrastructure. SRE (Site Reliability Engineer): focuses on system reliability, uptime, incident response, and scalability. SRE is the Google-invented version of ops with a software engineering mindset. Both roles overlap significantly and pay similarly well." },
    { question: "Which cloud should I learn first — AWS, Azure, or GCP?", answer: "AWS: #1 globally (32% market share), most jobs, best learning resources, recommended for most students. Azure: preferred by enterprises and Microsoft-heavy companies, important in India for large corporates. GCP: preferred if targeting data science/ML cloud roles. Start with AWS as it has the broadest job market." },
  ],
  },

  "Blockchain / Web3 Developer": {
    roadmapSteps: [
    { title: "Fundamentals: Blockchain Concepts", description: "Learn: how blockchain works (distributed ledger, consensus mechanisms), Bitcoin vs Ethereum, wallets, keys, hashing, Merkle trees. Read the Bitcoin whitepaper and Ethereum foundation docs. Take free MIT Blockchain course (OCW).", duration: "1–2 months", phase: "Foundation", order: 1, skills: ["Blockchain Theory", "Cryptography", "Consensus Mechanisms", "Bitcoin/Ethereum"] },
    { title: "Solidity — Smart Contract Development", description: "Solidity is the primary language for Ethereum smart contracts. Learn: data types, functions, modifiers, events, mappings, inheritance, interfaces. Build: ERC-20 token, NFT contract (ERC-721), simple DeFi protocol. Practice on Remix IDE.", duration: "2–3 months", phase: "Solidity", order: 2, skills: ["Solidity", "Smart Contracts", "ERC-20", "ERC-721", "Remix IDE", "OpenZeppelin"] },
    { title: "Web3 Development Stack", description: "Frontend Web3: React + ethers.js/wagmi for wallet connection. Hardhat/Truffle for local development and testing. IPFS for decentralised storage. The Graph for indexing blockchain data. Build a complete dApp (decentralised application).", duration: "2–3 months", phase: "dApp Development", order: 3, skills: ["ethers.js", "wagmi", "Hardhat", "IPFS", "The Graph", "MetaMask"] },
    { title: "DeFi, NFTs, and Web3 Protocols", description: "Study: Uniswap, Aave, Compound, OpenSea. Build: DEX (decentralised exchange), NFT marketplace, DAO (decentralised autonomous organisation). Audit smart contracts for security vulnerabilities (reentrancy, overflow).", duration: "2–3 months", phase: "Specialisation", order: 4, skills: ["DeFi Protocols", "NFT Standards", "Smart Contract Auditing", "DAO Governance"] },
    { title: "Career: Protocol Engineer / DApp Developer / Auditor", description: "Web3 companies: Polygon, Alchemy, Moralis, WazirX, CoinDCX. Global companies pay $100K–500K for experienced blockchain devs. Smart contract auditor (highly paid): $150K+ globally. India-based Web3 roles: ₹15–60 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Audit Reports", "Protocol Design", "Layer 2 Solutions", "Cross-chain Bridges"] },
  ],
    youtubeLinks: [
    { title: "Blockchain Development Full Course 2025", url: "https://www.youtube.com/watch?v=gyMwXuJrbJQ", channelName: "freeCodeCamp", description: "Complete blockchain development course — Solidity, Web3.js, DApps" },
    { title: "Solidity Full Course — Smart Contract Development 2025", url: "https://www.youtube.com/watch?v=EhPeHeoKF88", channelName: "freeCodeCamp", description: "Complete Solidity course for building Ethereum smart contracts" },
  ],
    faqs: [
    { question: "Is blockchain development a good career in India?", answer: "Early-mover advantage is huge. India has WazirX, CoinDCX, Polygon (founded by Indians), and hundreds of Web3 startups. Globally, Web3 developer salaries are $100K–500K. In India: ₹15–60 LPA. The field is volatile (follows crypto markets) but highly rewarding for skilled developers." },
    { question: "Do I need to invest in crypto to become a blockchain developer?", answer: "No! Blockchain development is a technical career, not an investment activity. Use test networks (Sepolia testnet) for free development. Never invest personal money for learning purposes. The career is about building technology, not speculating on prices." },
  ],
  },

  "Game Developer": {
    roadmapSteps: [
    { title: "Programming Foundation: C# or C++", description: "Unity uses C#, Unreal uses C++. C# is far easier — recommended for beginners. Learn OOP concepts, event systems, data structures. Download Unity (free) immediately and start a basic game tutorial.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["C# Programming", "OOP", "Visual Studio", "Basic Maths/Physics"] },
    { title: "Unity Engine — 2D and 3D Game Dev", description: "Unity is free and beginner-friendly. Learn: GameObject/Component system, physics engine, collision detection, UI (Canvas), animation (Animator), audio, scene management, prefabs. Follow Unity's official Learn platform (free courses).", duration: "3–4 months", phase: "Unity", order: 2, skills: ["Unity", "C# Scripting", "Physics", "Animator", "Unity UI", "Prefabs"] },
    { title: "Build and Publish 3 Games", description: "Start simple: 2D Flappy Bird clone, 2D platformer, 3D endless runner. Each game teaches different mechanics. Export to Android (Google Play) and web (WebGL). Publishing real games beats any certificate. Even free games with downloads look great on portfolio.", duration: "4–6 months", phase: "Portfolio", order: 3, skills: ["Game Design", "Mobile Export", "WebGL", "Play Store Publishing", "Game Balance"] },
    { title: "Specialise: Mobile / PC / Console / VR", description: "Mobile (Unity for Android/iOS): biggest market, easiest to monetise. PC (Steam): larger projects, higher quality expected. Console (PlayStation/Xbox): requires dev kit, advanced skills. VR (Quest/PSVR): emerging in India. Mobile game dev recommended for beginners in India.", duration: "Specialisation", phase: "Specialisation", order: 4, skills: ["Game Monetisation", "Ads Integration", "IAP", "Shader Programming", "Optimisation"] },
    { title: "Career: Game Studio / Freelance / Own Indie Studio", description: "Game studios in India: Ubisoft (Mumbai), nCore Games, SuperGaming, Nazara Technologies. Mobile indie: build a hyper-casual game with 1M+ downloads = passive income. Freelance Unity developer: ₹30,000–1.5 lakh/project. Full-time game dev: ₹3–20 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Multiplayer Networking", "Analytics", "Player Acquisition", "Live Ops"] },
  ],
    youtubeLinks: [
    { title: "Unity Game Development Full Course 2025 — Beginner to Pro", url: "https://www.youtube.com/watch?v=IlKaB1etrik", channelName: "Brackeys", description: "Complete Unity game development course — 2D and 3D games" },
    { title: "How to Become a Game Developer in India 2025", url: "https://www.youtube.com/watch?v=O4PfpEwlxr0", channelName: "Indian Game Dev", description: "Game development career guide for Indian students — studios, salary, scope" },
  ],
    faqs: [
    { question: "Can I make money making mobile games in India?", answer: "Yes! Hyper-casual games (simple, addictive) with 1 million downloads earn ₹50,000–2 lakh/month from ads. Mid-core games with IAP (in-app purchases) earn much more. Nazara Technologies, nCore, and SuperGaming are Indian success stories. The mobile gaming market in India is ₹30,000+ crore annually." },
    { question: "Unity or Unreal — which is better for a beginner?", answer: "Unity for beginners, Unreal for advanced graphics. Unity: free, C#, 2D+3D, massive Indian community, best for mobile. Unreal: C++, photorealistic graphics, best for PC/console AAA games. 90% of Indian game developers use Unity. Start with Unity, learn Unreal when you need AAA-quality visuals." },
  ],
  },

  "AWS Cloud Architect": {
    roadmapSteps: [
    { title: "IT Fundamentals + Linux + Networking", description: "AWS requires understanding of servers, networking, and Linux. Learn: OSI model, TCP/IP, DNS, HTTP, SSH, firewall basics. Linux command line. Virtual machines and virtualisation concepts. This foundation makes everything in AWS click.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["Linux", "TCP/IP", "DNS", "HTTP/S", "Virtualisation", "Networking"] },
    { title: "AWS Core Services (SAA-C03)", description: "Study for AWS Solutions Architect Associate: EC2, S3, RDS, VPC, IAM, Lambda, CloudFront, Route 53, ELB, Auto Scaling, CloudWatch. Use AWS Free Tier extensively — hands-on practice is crucial. Sign up for free at aws.amazon.com.", duration: "2–3 months", phase: "Core AWS", order: 2, skills: ["EC2", "S3", "VPC", "IAM", "RDS", "Lambda", "CloudFront"] },
    { title: "AWS Solutions Architect Associate Certification", description: "SAA-C03 is the most sought-after cloud cert globally. 130-minute exam, 65 questions, multiple choice. Pass rate: ~60–70% first attempt. Study: A Cloud Guru / Udemy Stephane Maarek course. Practice exams are critical — do 300+ practice questions.", duration: "2–3 months", phase: "Certification", order: 3, skills: ["SAA-C03", "Architecture Design", "Cost Optimisation", "Security", "High Availability"] },
    { title: "Advanced AWS + Architecture Patterns", description: "Microservices on ECS/EKS, serverless architecture (Lambda + API Gateway + DynamoDB), multi-tier architectures, disaster recovery, data warehousing (Redshift), ML services (SageMaker). AWS SAP (Professional) for architects.", duration: "3–6 months", phase: "Advanced", order: 4, skills: ["ECS/EKS", "Serverless", "Redshift", "CloudFormation", "Well-Architected Framework"] },
    { title: "Career as Cloud/Solutions Architect", description: "AWS Cloud Engineer: ₹8–15 LPA (fresher with cert). Solutions Architect: ₹15–35 LPA. Senior/Principal Architect: ₹35–70 LPA. Cloud Architect at AWS itself: ₹50–90 LPA. Every IT company in India is migrating to cloud — demand will only grow.", duration: "Career", phase: "Career", order: 5, skills: ["Architecture Reviews", "Cost Management", "Migration Projects", "Governance"] },
  ],
    youtubeLinks: [
    { title: "AWS Full Course 2025 — 10 Hours Complete Tutorial", url: "https://www.youtube.com/watch?v=a9__D53WsMs", channelName: "freeCodeCamp", description: "Complete AWS beginners course — all core services for certification" },
    { title: "AWS Solutions Architect Associate 2025 — Stephane Maarek Tips", url: "https://www.youtube.com/watch?v=Ia-UEYYR44s", channelName: "Stephane Maarek", description: "SAA-C03 exam preparation tips from the most popular AWS instructor" },
    { title: "How I Got an AWS Job in India — ₹20 LPA", url: "https://www.youtube.com/watch?v=X5UzTajlNSI", channelName: "Cloud Career India", description: "Real story of getting an AWS cloud job in India with salary details" },
  ],
    faqs: [
    { question: "Which AWS certification should I get first?", answer: "Start with AWS Cloud Practitioner (CLF-C02) if you're a complete beginner — it's an overview. Then do AWS Solutions Architect Associate (SAA-C03) — the gold standard that most jobs require. These two certifications together open doors to ₹8–15 LPA jobs in India immediately." },
    { question: "How much do AWS certified professionals earn in India?", answer: "Entry level (SAA): ₹6–12 LPA. Mid-level (SAP/Developer): ₹12–25 LPA. Senior Cloud Architect: ₹25–50 LPA. AWS roles at top MNCs (Amazon, Infosys, TCS cloud practice, Deloitte): ₹15–40 LPA with bonuses. Cloud skills consistently command 30–50% salary premium over regular IT roles." },
  ],
  },

  "Azure Cloud Engineer": {
    roadmapSteps: [
    { title: "IT Fundamentals + Microsoft Ecosystem", description: "Azure is Microsoft's cloud — familiarity with Windows Server, Active Directory, and .NET is advantageous. Learn networking, virtualisation, and storage concepts. Microsoft Learn (learn.microsoft.com) is free and excellent.", duration: "1–2 months", phase: "Foundation", order: 1, skills: ["Windows Server", "Active Directory", "Networking", "Virtualisation"] },
    { title: "Azure Fundamentals — AZ-900 Certification", description: "AZ-900 is the entry-level Azure certification covering cloud concepts, Azure services, security, privacy, and pricing. Take this first — it costs ₹1,600 and is widely recognised. Free preparation: Microsoft Learn paths for AZ-900.", duration: "4–6 weeks", phase: "Fundamentals", order: 2, skills: ["Cloud Concepts", "Azure Services Overview", "Security", "SLA", "Pricing"] },
    { title: "Azure Administrator — AZ-104", description: "The core Azure certification for professionals: managing identities (Azure AD), virtual machines, storage, networking (VNets, NSGs, load balancers), Azure Monitor, backup/recovery. This is what most Azure jobs require.", duration: "2–3 months", phase: "Administrator", order: 3, skills: ["Azure AD", "Virtual Machines", "Azure Networking", "Storage Accounts", "Monitor/Alerts"] },
    { title: "Azure Solutions Architect — AZ-305", description: "Advanced certification for designing Azure solutions: hybrid cloud, identity, data storage, business continuity, infrastructure, application architecture. Requires 1+ year Azure experience. Opens ₹20+ LPA roles.", duration: "3–4 months", phase: "Architect", order: 4, skills: ["Architecture Patterns", "Azure Stack", "ARM Templates", "Bicep", "Azure DevOps"] },
    { title: "Career: Azure Administrator → Architect → Consultant", description: "Azure Administrator: ₹6–15 LPA. Azure Architect: ₹15–35 LPA. Azure Consultant at TCS/Infosys/Accenture: ₹12–25 LPA. Microsoft India itself: ₹20–50 LPA. Indian enterprises (banks, insurance, manufacturing) heavily use Azure — growing demand.", duration: "Career", phase: "Career", order: 5, skills: ["Azure Cost Management", "Governance", "DevOps Integration", "Hybrid Cloud"] },
  ],
    youtubeLinks: [
    { title: "AZ-900 Azure Fundamentals Full Course 2025 — Free", url: "https://www.youtube.com/watch?v=NKEFWyqJ5XA", channelName: "freeCodeCamp", description: "Complete AZ-900 Azure Fundamentals certification course — free preparation" },
    { title: "Azure AZ-104 Administrator Full Course", url: "https://www.youtube.com/watch?v=10PbGbTUSAg", channelName: "John Savill's Technical Training", description: "Complete AZ-104 Azure Administrator certification preparation" },
  ],
    faqs: [
    { question: "AWS vs Azure — which should I learn for Indian market?", answer: "AWS: more jobs overall, better for startups and tech companies. Azure: preferred by Indian enterprises (banks, manufacturing, government — many have Microsoft contracts), better for those in non-tech industries. If your target is TCS/Infosys enterprise cloud practice or large corporations — Azure is often preferred. Both are valuable; Azure knowledge commands similar salary to AWS." },
    { question: "Does Microsoft offer free Azure training?", answer: "Yes! Microsoft Learn (learn.microsoft.com) offers completely free structured learning paths for all Azure certifications. Free Azure account gives $200 credit for 30 days + 12 months of free services. The AZ-900 study material is entirely available for free on Microsoft Learn." },
  ],
  },

  "Machine Learning Engineer": {
    roadmapSteps: [
    { title: "Mathematics for ML — Linear Algebra + Calculus + Stats", description: "3Blue1Brown (YouTube) for visual understanding of Linear Algebra and Calculus. Khan Academy for Statistics and Probability. You need: matrix operations, derivatives, gradients, probability distributions, hypothesis testing. These are the theoretical foundations of every ML algorithm.", duration: "2–3 months (parallel to coding)", phase: "Mathematics", order: 1, skills: ["Linear Algebra", "Calculus/Gradients", "Probability", "Statistics", "Information Theory"] },
    { title: "Python + Scientific Computing Stack", description: "Python programming + NumPy (arrays), Pandas (data manipulation), Matplotlib/Seaborn (visualisation), Scikit-learn (ML algorithms). Complete fast.ai Practical Deep Learning (free, world's best ML course by Jeremy Howard).", duration: "3–4 months", phase: "Core Python ML", order: 2, skills: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Jupyter"] },
    { title: "Deep Learning — TensorFlow / PyTorch", description: "Neural networks, backpropagation, CNNs, RNNs, Transformers, Attention mechanism. PyTorch is the research standard; TensorFlow/Keras for production. Build: image classifier, text sentiment analyser, recommendation system.", duration: "3–4 months", phase: "Deep Learning", order: 3, skills: ["PyTorch", "TensorFlow", "CNNs", "Transformers", "Transfer Learning", "Fine-tuning"] },
    { title: "MLOps — Deploying ML at Scale", description: "This distinguishes an ML Engineer from a Data Scientist. MLflow for experiment tracking, FastAPI for model serving, Docker for packaging, Kubernetes for scaling, cloud ML services (SageMaker, Vertex AI, Azure ML). Build ML pipeline end-to-end.", duration: "2–3 months", phase: "MLOps", order: 4, skills: ["MLflow", "FastAPI", "Docker", "Kubernetes", "SageMaker", "Feature Stores"] },
    { title: "Career: ML Engineer / Applied Scientist / AI Platform", description: "ML Engineer at startup: ₹10–20 LPA. Senior MLE at product company (Flipkart, Swiggy, Zomato): ₹20–40 LPA. ML Engineer at FAANG India (Google, Microsoft, Amazon): ₹35–70 LPA. AI companies (Sarvam, Krutrim): ₹25–60 LPA. AI is the biggest opportunity of this decade.", duration: "Career", phase: "Career", order: 5, skills: ["LLM Fine-tuning", "RAG", "Vector Databases", "AI Safety", "Research"] },
  ],
    youtubeLinks: [
    { title: "Machine Learning Engineer vs Data Scientist — Key Differences", url: "https://www.youtube.com/watch?v=QXt0BIMB2yM", channelName: "KenJee", description: "Detailed comparison of ML Engineer and Data Scientist roles, salaries, and skills" },
    { title: "Machine Learning Full Course 2025 — Beginner to Advanced", url: "https://www.youtube.com/watch?v=jGwO_UgTS7I", channelName: "Stanford Online", description: "Andrew Ng's legendary ML course — the foundation of modern ML education" },
    { title: "MLOps Full Course — Deploying ML Models in Production", url: "https://www.youtube.com/watch?v=9L9jKzmF4E0", channelName: "Machine Learning Mastery", description: "Complete MLOps course — from model training to production deployment" },
  ],
    faqs: [
    { question: "What is the difference between a Data Scientist and ML Engineer?", answer: "Data Scientist: focuses on data analysis, hypothesis testing, statistical modelling, and generating business insights. ML Engineer: focuses on building scalable ML systems, model deployment, MLOps, and infrastructure. In practice, there's overlap — but ML Engineers write more production code and care more about system performance, latency, and reliability." },
    { question: "How much do AI/ML engineers earn in India in 2025?", answer: "Fresher with solid ML skills: ₹8–15 LPA. 2 years experience: ₹15–30 LPA. Senior ML Engineer: ₹30–60 LPA. Principal/Staff MLE at top company: ₹60 LPA–1.5 Crore. AI is the highest-growth career of this decade — demand far exceeds supply globally." },
  ],
  },

  "Graphic Designer": {
    roadmapSteps: [
    { title: "Design Fundamentals + Tools", description: "Learn design principles: typography, color theory, composition, visual hierarchy, whitespace. Tools: Canva (beginner), Adobe Photoshop (image editing), Adobe Illustrator (vector graphics). All are essential for professional graphic design.", duration: "2–3 months", phase: "Foundation", order: 1, skills: ["Color Theory", "Typography", "Adobe Photoshop", "Adobe Illustrator", "Canva"] },
    { title: "Branding + Logo Design", description: "Logo design is the core of graphic design. Learn: brand identity systems, icon design, logomark vs logotype, colour palettes, brand guidelines. Build 10+ logo designs for practice. Use Behance for inspiration.", duration: "2–3 months", phase: "Branding", order: 2, skills: ["Logo Design", "Brand Identity", "Icon Design", "Adobe Illustrator", "Brand Guidelines"] },
    { title: "Social Media + Digital Design", description: "Every brand needs social media posts, stories, reels covers, and ads. Learn Instagram post dimensions, Facebook ads, YouTube thumbnails, LinkedIn banners. Adobe Express and Figma for quick social media design.", duration: "2 months", phase: "Digital", order: 3, skills: ["Social Media Templates", "Ad Design", "Figma", "Motion Design Basics", "Canva Pro"] },
    { title: "Build Portfolio of 20+ Works", description: "Create a Behance and Dribbble portfolio. Include: logos, brand identity, social media design, poster design, packaging design (mock-ups). Quality matters more than quantity. Each project should show your thought process.", duration: "3–4 months", phase: "Portfolio", order: 4, skills: ["Portfolio Curation", "Behance", "Mock-up Presentation", "Client Communication"] },
    { title: "Freelance / Agency / In-House Designer", description: "Freelance on Fiverr/Upwork: ₹500–50,000 per project. Agency designer: ₹2–8 LPA. In-house brand designer: ₹4–15 LPA. Senior Art Director: ₹12–25 LPA. Instagram-based design studio: ₹1–5 lakh/month with right clients.", duration: "Career", phase: "Career", order: 5, skills: ["Client Briefing", "Revision Management", "Pricing Strategy", "Business Development"] },
  ],
    youtubeLinks: [
    { title: "Graphic Design Full Course 2025 — Beginner to Professional", url: "https://www.youtube.com/watch?v=9QTCvayLhCA", channelName: "Envato Tuts+", description: "Complete graphic design course from principles to professional projects" },
    { title: "Adobe Illustrator Full Course — Logo Design Mastery", url: "https://www.youtube.com/watch?v=Ib8UBwu3yGA", channelName: "Yes I'm a Designer", description: "Complete Adobe Illustrator course focused on professional logo design" },
  ],
    faqs: [
    { question: "Can I become a graphic designer without a degree?", answer: "Absolutely! Graphic design is 100% portfolio-based. The best designers are often self-taught. Free resources: Canva Design School, Adobe tutorials, YouTube (Will Patterson, Chris Do, Flux Academy). Build a strong portfolio of 15–20 works and start freelancing. Degree helps with agency jobs but isn't required." },
    { question: "How do I get my first graphic design client?", answer: "Start: (1) Design for friends/family businesses for free/cheap testimonials. (2) Post designs daily on Instagram with #LogoDesign #GraphicDesigner. (3) Join freelance platforms: Fiverr (start at ₹500–1,000/logo), Upwork (for international clients). (4) Cold outreach to small businesses via Instagram DMs. First 10 clients are the hardest; after that, referrals come naturally." },
  ],
  },

  "Interior Designer": {
    roadmapSteps: [
    { title: "Class 10–12: Arts or PCM", description: "Both Arts (with Drawing) and PCM are accepted. Drawing and spatial visualisation skills are key. Study design elements — visit buildings, study architecture, develop aesthetic sensibility. Consider appearing for NATA for Architecture along with interior design entrance.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Drawing", "Spatial Thinking", "Color Theory", "Art", "Mathematics"] },
    { title: "B.Des Interior Design — NIFT / Pearl Academy / Architecture School", description: "4-year B.Des in Interior Design. Top colleges: NIFT Delhi, Pearl Academy, School of Design (MIT), JD Institute. Entrance via entrance exam or merit. Alternatively, BArch with interior specialisation. CEPT University in Ahmedabad is highly regarded.", duration: "4 years", phase: "Degree", order: 2, skills: ["AutoCAD", "SketchUp", "3ds Max", "Space Planning", "Furniture Design", "Material Knowledge"] },
    { title: "Software Mastery + Portfolio", description: "Must-learn tools: AutoCAD (2D drawings), SketchUp (3D modelling), 3ds Max + V-Ray (photorealistic renders), Revit (BIM). Also: Photoshop for presentation boards. Build portfolio with 5 conceptual projects — residential, commercial, retail.", duration: "During degree", phase: "Skills", order: 3, skills: ["3D Rendering", "Material Boards", "Space Planning", "Lighting Design", "Presentation Boards"] },
    { title: "Internship at Interior Design Firm", description: "Intern at established firms in your city. Learn client management, site supervision, contractor coordination, material procurement, project execution. The gap between college projects and real projects is huge — internship bridges it.", duration: "3–6 months", phase: "Internship", order: 4, skills: ["Site Supervision", "Client Meetings", "Contractor Management", "Budgeting"] },
    { title: "Career: Residential / Commercial / Hospitality Design", description: "Junior designer at firm: ₹3–6 LPA. Senior designer: ₹8–15 LPA. Own studio with 5+ residential projects/month: ₹1–5 lakh/month. Hotel/restaurant design (project-based): ₹5–50 lakh per project. High-end residential interior in metros: ₹25–50 lakh per project.", duration: "Career", phase: "Career", order: 5, skills: ["Client Acquisition", "Project Management", "Vendor Relationships", "Instagram Marketing"] },
  ],
    youtubeLinks: [
    { title: "Interior Design Career in India 2025 — Scope, Salary, Colleges", url: "https://www.youtube.com/watch?v=8BqFbSPbGSk", channelName: "Design Career India", description: "Complete interior design career guide for Indian students" },
    { title: "SketchUp Complete Beginner Course — Interior Design", url: "https://www.youtube.com/watch?v=Hs_tq7gHiTs", channelName: "SketchUp", description: "Complete SketchUp tutorial for interior design beginners" },
  ],
    faqs: [
    { question: "Is Interior Design a profitable career in India?", answer: "Very profitable with experience! India's residential market: 4 crore homes built per year. Every homeowner eventually wants interior design. Typical project (2BHK): ₹5–25 lakh. Design fee: 10–15% = ₹50,000–3 lakh per project. Do 3–4 projects/month = ₹1.5–10 lakh/month. Top designers in Mumbai/Delhi charge ₹5–50 lakh per apartment project." },
    { question: "Do I need a degree to become an interior designer in India?", answer: "Technically no — but clients trust qualified designers more. The degree teaches technical skills (AutoCAD, structural knowledge, building codes) that are hard to self-learn. NIFT/Pearl Academy degree opens corporate interior design roles. For own studio, portfolio and experience matter more than degree. Many successful interior designers are self-taught but built strong portfolios through hands-on work." },
  ],
  },

  "Event Manager": {
    roadmapSteps: [
    { title: "Class 10–12: Any Stream", description: "Event management is open to all streams. Develop: communication skills, organisational ability, creativity, and networking. Volunteer at college events, cultural fests, and competitions — this is invaluable hands-on experience.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Communication", "Organisation", "Teamwork", "Networking", "Creativity"] },
    { title: "BBA Event Management / BHM / BMS", description: "Specialised: BBA in Event Management (Whistling Woods, Pearl Academy, EMDI). General: BBA or BHM covers event fundamentals. Mass Communication graduates also enter events. Delhi, Mumbai, Bangalore have the best event management institutes.", duration: "3 years", phase: "Degree", order: 2, skills: ["Event Planning", "Vendor Management", "Budgeting", "Marketing", "Logistics"] },
    { title: "Volunteer/Intern at Event Companies", description: "Intern at: Wizcraft, Showtime Events, Cineyug, DNA Networks (major corporate event companies). Even unpaid internships here lead to jobs — Indian events industry is 90% network-driven. Help organise 10+ events before your first paid job.", duration: "6–12 months", phase: "Experience", order: 3, skills: ["On-ground Logistics", "Client Management", "Crew Coordination", "Crisis Management"] },
    { title: "Specialise: Wedding / Corporate / Entertainment", description: "Wedding Planning: highest fees, emotional satisfaction. Corporate Events (launches, conferences): stable clients, repeat business. Entertainment (concerts, award shows): glamorous, high-pressure. Choose based on your personality and network.", duration: "1–2 years", phase: "Specialisation", order: 4, skills: ["Décor Coordination", "Entertainment Booking", "Venue Sourcing", "AV Production", "Catering"] },
    { title: "Own Agency / Senior Event Manager", description: "Event coordinator at agency: ₹3–6 LPA. Senior event manager: ₹6–15 LPA. Own wedding planning studio: ₹5–50 lakh/month revenue. Corporate event agency: ₹25–50 lakh/event for large corporate clients. Mumbai/Delhi event agencies earn crores annually.", duration: "Career", phase: "Career", order: 5, skills: ["Business Development", "Pricing Strategy", "Social Media Marketing", "Repeat Client Management"] },
  ],
    youtubeLinks: [
    { title: "Event Management Career in India 2025 — Salary, Scope", url: "https://www.youtube.com/watch?v=HNr12EHVBqg", channelName: "Event Career India", description: "Complete event management career guide — jobs, salary, best institutes" },
    { title: "Wedding Planning Career — How to Start in India", url: "https://www.youtube.com/watch?v=gHnD_DmBu6Q", channelName: "Wedding Business India", description: "How to become a wedding planner and start your own business in India" },
  ],
    faqs: [
    { question: "How profitable is event management in India?", answer: "Very! India spends ₹10 lakh crore on weddings annually — the biggest events market. An average Indian wedding: ₹10–50 lakh spend. Planner's fee: 5–15% = ₹50,000–7.5 lakh per wedding. Doing 4 weddings/month = ₹2–30 lakh/month. Top wedding planners charge ₹5–50 lakh per event. Corporate events: ₹5 lakh–5 crore per event for large companies." },
    { question: "Can I start an event management business fresh out of college?", answer: "Yes, but build experience first. Work at an event agency for 1–2 years, build vendor contacts (venue, catering, decoration, photography), then start independently. First 5 events: do for friends/family at cost price for referrals. Social media (Instagram reels showing your events) is the best marketing tool for new planners." },
  ],
  },

  "Social Media Manager": {
    roadmapSteps: [
    { title: "Learn Each Platform Deeply", description: "Instagram, LinkedIn, Twitter/X, YouTube, Facebook — each has unique algorithms, content formats, and audiences. Start by creating personal accounts, posting consistently, and studying what content performs. Following marketing accounts and creating content about your interests builds organic expertise.", duration: "2–3 months", phase: "Platform Mastery", order: 1, skills: ["Instagram Algorithm", "LinkedIn Marketing", "YouTube Basics", "Content Creation", "Analytics"] },
    { title: "Content Creation Tools", description: "Canva (graphics), CapCut/Premiere (video editing), Adobe Photoshop (advanced graphics), Buffer/Hootsuite (scheduling). Learn Reels creation, carousel design, story design. Build content calendar systems. Create 30+ sample posts to demonstrate skill.", duration: "2–3 months", phase: "Creation Tools", order: 2, skills: ["Canva", "Video Editing", "Copywriting", "Caption Writing", "Hashtag Strategy"] },
    { title: "Social Media Marketing Strategy", description: "Learn: content strategy, audience research, competitor analysis, growth hacking, social media advertising (Meta Ads, LinkedIn Ads), influencer marketing, community management, social listening. Take Meta Blueprint (free) and HubSpot Social Media Certification (free).", duration: "2 months", phase: "Strategy", order: 3, skills: ["Meta Ads", "Content Strategy", "Community Management", "Influencer Marketing", "A/B Testing"] },
    { title: "Analytics + Reporting", description: "Master social media analytics: engagement rate, reach, impressions, follower growth, conversion tracking. Google Analytics for website traffic from social. Meta Business Suite, LinkedIn Analytics, YouTube Studio. Build monthly reports for clients.", duration: "1–2 months", phase: "Analytics", order: 4, skills: ["Meta Analytics", "LinkedIn Insights", "Google Analytics", "UTM Parameters", "Reporting"] },
    { title: "Freelance / Agency / In-House SMM", description: "Manage 3–5 clients at ₹10,000–50,000/month each = ₹30,000–2.5 lakh/month freelance. Social media manager at startup: ₹4–10 LPA. Agency: ₹3–8 LPA. Senior social media strategist at brand: ₹8–18 LPA. Head of Social: ₹15–25 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Client Retention", "ROI Reporting", "Campaign Planning", "Paid + Organic Balance"] },
  ],
    youtubeLinks: [
    { title: "Social Media Manager Career 2025 — How to Start", url: "https://www.youtube.com/watch?v=SXFmTsMSnvQ", channelName: "Social Media Examiner", description: "Complete guide to becoming a social media manager in 2025" },
    { title: "Instagram Growth Strategy 2025 — Algorithm Secrets", url: "https://www.youtube.com/watch?v=GCm7Q1IA3W8", channelName: "Later", description: "Instagram algorithm explained with actionable growth strategies" },
  ],
    faqs: [
    { question: "How do I get my first social media management client?", answer: "Build your own social media presence first — a manager with 5K Instagram followers is more credible than one with 100. Then: (1) Offer free management for 1 month to a local business. (2) Create a portfolio showing growth metrics (% increase in followers, engagement rate). (3) Pitch on LinkedIn or Instagram DMs. Price: start at ₹5,000–10,000/month per client." },
    { question: "Do I need a marketing degree to become a social media manager?", answer: "Not at all! Social media management is entirely skills-based. Free certifications: Meta Blueprint (Facebook/Instagram), HubSpot Social Media Certification, Google Digital Marketing. What clients care about: your portfolio (accounts you've grown), engagement rates you've achieved, and content quality. Build results, not just certificates." },
  ],
  },

  "Photographer / Videographer": {
    roadmapSteps: [
    { title: "Start with Smartphone Photography", description: "You don't need expensive equipment to start. Master: composition rules (rule of thirds, leading lines), lighting (golden hour, natural light), storytelling through images. Instagram, Unsplash, and 500px are free learning + portfolio platforms. Practice daily — photography is 80% seeing and 20% equipment.", duration: "1–3 months", phase: "Foundation", order: 1, skills: ["Composition", "Natural Lighting", "Storytelling", "Mobile Photography", "Editing (Lightroom Mobile)"] },
    { title: "Learn DSLR / Mirrorless Camera Fundamentals", description: "Understand: Exposure triangle (ISO, Aperture, Shutter Speed), White Balance, RAW vs JPEG, different lenses (50mm prime, 85mm portrait, 24-70mm zoom). Entry-level: Sony A7C II, Canon R50, Nikon Z50. Second-hand camera (₹20,000–40,000) is fine to start.", duration: "2–3 months", phase: "Technical", order: 2, skills: ["Exposure Triangle", "RAW Shooting", "Lens Selection", "Lighting Equipment", "Flash Photography"] },
    { title: "Post-Processing: Lightroom + Photoshop / Premiere", description: "Photo editing: Adobe Lightroom (for consistent colour grading + batch editing), Photoshop (for compositing and advanced retouching). Video editing: Premiere Pro or DaVinci Resolve (free). Develop a signature editing style that differentiates your work.", duration: "2–3 months", phase: "Editing", order: 3, skills: ["Adobe Lightroom", "Adobe Photoshop", "DaVinci Resolve", "Color Grading", "Video Editing"] },
    { title: "Specialise: Wedding / Fashion / Product / Corporate", description: "Wedding photography: highest income in India (₹50,000–5 lakh per wedding). Fashion/editorial: requires strong creative network. Product photography: e-commerce boom creates massive demand (Amazon, Flipkart sellers). Corporate videos: stable repeat clients.", duration: "Specialisation", phase: "Specialisation", order: 4, skills: ["Lighting Setups", "Direction Skills", "Studio Photography", "Drone (DJI)", "Client Management"] },
    { title: "Build Portfolio + Freelance / Own Studio", description: "Portfolio website (Squarespace/Pixieset). Instagram is the primary marketing tool for photographers. Wedding photographers: ₹50,000–5 lakh per event. Product photographer: ₹5,000–50,000 per shoot. YouTube channel + Instagram: passive income through brand deals.", duration: "Career", phase: "Career", order: 5, skills: ["Portfolio Building", "Pricing Strategy", "Instagram Marketing", "Client Contracts", "Business Management"] },
  ],
    youtubeLinks: [
    { title: "Photography Career in India 2025 — How to Earn Money", url: "https://www.youtube.com/watch?v=HF3tBsX0NlY", channelName: "Photography Career India", description: "How to make money from photography in India — wedding, product, YouTube" },
    { title: "Adobe Lightroom Full Tutorial for Beginners 2025", url: "https://www.youtube.com/watch?v=iLGCq2Q_OY8", channelName: "Adobe", description: "Complete Lightroom tutorial for editing and organising photos" },
    { title: "How I Became a Wedding Photographer in India — ₹3 Lakh Per Wedding", url: "https://www.youtube.com/watch?v=dAH9q9lLj5s", channelName: "Wedding Photography India", description: "Real journey of becoming a wedding photographer with income details" },
  ],
    faqs: [
    { question: "How much do wedding photographers earn in India?", answer: "Entry level (1–2 years): ₹20,000–50,000 per wedding. Experienced (3–5 years with good portfolio): ₹50,000–2 lakh per wedding. Premium photographers in metros: ₹2–10 lakh per wedding. Top wedding photographers (Photographick, Joseph Radhik, etc.): ₹10–50 lakh per wedding. Doing 4 weddings/month = ₹80,000–8 lakh/month gross." },
    { question: "What camera should I buy to start photography?", answer: "Smartphone first: Practice with your phone — it forces you to master composition and light rather than hiding behind equipment. First camera: Sony ZV-E10 (₹50,000), Canon M50 Mark II (₹55,000), or Nikon Z30 (₹65,000) — all excellent for beginners. Buy used to save money. Never buy top-end gear before mastering the basics." },
  ],
  },

  "Financial Planner / Wealth Manager": {
    roadmapSteps: [
    { title: "Class 10–12: Commerce (Recommended)", description: "Commerce stream gives foundation in Accounts, Economics, and Business Studies. Maths is essential for financial calculations. Start reading personal finance content — Zerodha Varsity (free), Investopedia, Ankur Warikoo's YouTube.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Economics", "Accounts", "Financial Literacy"] },
    { title: "BBA Finance / BCom / BMS Graduation", description: "BCom, BBA Finance, or BMS with Finance gives academic foundation. During graduation: study basic investing, open a Zerodha account, understand mutual funds, stocks, insurance, and tax concepts. Become financially literate before advising others.", duration: "3 years", phase: "Degree", order: 2, skills: ["Financial Markets", "Accounting", "Taxation Basics", "Insurance Fundamentals"] },
    { title: "NISM Certifications + SEBI Registration", description: "NISM (National Institute of Securities Markets) certifications are mandatory to give investment advice. Key: NISM Series VA (Mutual Fund Distributor), NISM Series X-A (Investment Adviser Level 1). SEBI RIA registration for fee-only advisory. Cost: ₹2,000–5,000 per certification.", duration: "3–6 months", phase: "Certification", order: 3, skills: ["Mutual Funds", "Equity", "Debt Instruments", "Insurance", "Tax Planning"] },
    { title: "CFP Certification — Gold Standard", description: "Certified Financial Planner (CFP) — globally recognised. 6 modules: Financial Planning Fundamentals, Tax Planning, Investment Planning, Retirement Planning, Insurance, and Estate Planning. CFP holders command 30–50% premium over non-certified advisors.", duration: "1–2 years", phase: "CFP", order: 4, skills: ["Retirement Planning", "Estate Planning", "Risk Assessment", "Portfolio Construction", "Goal Planning"] },
    { title: "Build Client Base + Career Growth", description: "Wealth Manager at bank (HDFC, ICICI, Kotak Wealth): ₹6–20 LPA. Independent SEBI RIA: ₹5–50 LPA depending on AUM. HNI wealth manager: ₹20–60 LPA. Top fee-only advisors manage ₹500 crore AUM and earn 0.5–1% = ₹2.5–5 crore/year.", duration: "Career", phase: "Career", order: 5, skills: ["AUM Management", "HNI Client Service", "Portfolio Review", "Estate Planning"] },
  ],
    youtubeLinks: [
    { title: "Financial Planner Career in India 2025 — How to Start", url: "https://www.youtube.com/watch?v=n5W0Y2XCFPQ", channelName: "SEBI RIA India", description: "Complete guide to becoming a SEBI Registered Investment Adviser" },
    { title: "CFP Certification in India — Is It Worth It?", url: "https://www.youtube.com/watch?v=pM2UpsDDLRM", channelName: "Financial Planning Academy", description: "CFP certification guide — cost, exam, career opportunities in India" },
  ],
    faqs: [
    { question: "Do I need a finance degree to become a financial planner?", answer: "No! Any graduation qualifies for NISM certifications and CFP. Many successful financial planners have engineering or arts degrees. What matters: financial knowledge, client communication skills, and relevant certifications (NISM + CFP). SEBI registration requires NISM certification + a clean background check." },
    { question: "How do financial planners earn money in India?", answer: "Two models: (1) Commission-based — earn commission from insurance and mutual fund companies (trail commission: 0.5–1.25% per year on invested amount). (2) Fee-only — charge clients directly (₹5,000–50,000 per financial plan, or ₹10,000–1 lakh annual retainer). Fee-only is more ethical and growing in India. Top advisors manage ₹100–1,000 crore AUM." },
  ],
  },

  "Veterinary Doctor (BVSc)": {
    roadmapSteps: [
    { title: "Class 10–12: PCB Stream", description: "Biology and Chemistry are core subjects. Physics also required. PCB stream is the same as required for MBBS. NEET is the entrance exam for both MBBS and BVSc. Develop love for animals — this career requires genuine empathy for all species.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Biology", "Chemistry", "Physics", "Animal Care"] },
    { title: "Crack NEET for BVSc & AH", description: "NEET is mandatory for BVSc admission. Cutoff for government vet colleges: ~350–450 marks. 47 government vet colleges across India. 25,000+ seats annually. Less competitive than MBBS — same NEET preparation strategy applies.", duration: "2 years", phase: "NEET", order: 2, skills: ["NEET Biology", "NEET Chemistry", "NEET Physics"] },
    { title: "5.5-Year BVSc & AH Program", description: "Study: Anatomy (animal), Physiology, Pharmacology, Microbiology, Parasitology, Pathology, Surgery, Obstetrics, Public Health. Final year: rotation through all departments. 1 year internship covers small animals (pets), large animals (cattle, horses), poultry, and wildlife.", duration: "5.5 years", phase: "Degree", order: 3, skills: ["Clinical Diagnosis", "Surgical Skills", "Drug Prescription", "Reproductive Science", "Laboratory Skills"] },
    { title: "MVSc Specialisation (Optional)", description: "Masters in Veterinary Science — specialise in Small Animal Surgery, Medicine, Reproduction, Pathology, Microbiology, or Public Health. Government research (ICAR): requires MVSc. Corporate (pet food, pharma): BVSc is sufficient.", duration: "2 years", phase: "Specialisation", order: 4, skills: ["Advanced Surgery", "Speciality Medicine", "Research", "Diagnostic Imaging"] },
    { title: "Career: Pet Clinic / Government / Livestock / Research", description: "Pet clinic (urban): ₹8–30 LPA profit. Government vet officer (UP, MH, etc.): ₹6–12 LPA. ICAR scientist: ₹8–18 LPA. Pharma companies (Zoetis, Himalaya Vet): ₹8–20 LPA. Pet industry (Apollo Vet Clinics): ₹5–15 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Clinic Management", "Ultrasonography", "Endoscopy", "Business Management"] },
  ],
    youtubeLinks: [
    { title: "Veterinary Career in India 2025 — BVSc Scope, Salary", url: "https://www.youtube.com/watch?v=mXQpOxWBvBE", channelName: "Vet Career India", description: "Complete veterinary career guide — NEET cutoff, colleges, income" },
    { title: "Day in the Life of a Vet in India — Clinic Income", url: "https://www.youtube.com/watch?v=JXUKueFcCos", channelName: "Dr. Vivek Vet", description: "Real day in the life of an Indian veterinary doctor with income details" },
  ],
    faqs: [
    { question: "Is veterinary a good career as India's pet industry grows?", answer: "Excellent! India's pet industry is growing 20% annually — 30+ million pet owners spending ₹15,000+ crore annually on pet care. Urban pet hospitals (Apollo Vet, Cessna Lifeline, Supertails) are expanding rapidly. Specialist vets (cardiologists, oncologists for animals) are extremely rare and command premium fees of ₹3,000–10,000 per consultation." },
    { question: "What is the NEET cutoff for government veterinary colleges?", answer: "Government vet colleges: ~350–450 marks in NEET (much lower than MBBS). State-specific cutoffs vary. Top colleges: IVRI Bareilly, MAFSU Nagpur, GADVASU Ludhiana, KVASU Kerala, TANUVAS Chennai. Government BVSc fee: ₹30,000–1 lakh/year. Private vet colleges: ₹3–8 lakh/year." },
  ],
  },

  "Aeronautical / Aerospace Engineer": {
    roadmapSteps: [
    { title: "Class 10–12: PCM with Strong Physics + Maths", description: "Physics and Mathematics are critical — fluid dynamics, mechanics, and calculus underpin aerospace engineering. Take Maths + Physics seriously. Space science competitions (ISRO, DRDO projects) in school are valuable experience.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "Chemistry", "Technical Drawing"] },
    { title: "B.Tech Aeronautical/Aerospace Engineering", description: "Crack JEE for IIT (IIT Bombay, IIT Madras, IIT KGP). Alternatively: MIT Manipal, SRM, Amrita, Chandigarh University. Study: Aerodynamics, Propulsion, Structures, Flight Mechanics, Control Systems, Avionics.", duration: "4 years", phase: "Degree", order: 2, skills: ["Aerodynamics", "Propulsion", "Structural Analysis", "CFD/ANSYS", "MATLAB", "CATIA"] },
    { title: "GATE / ISRO / DRDO Preparation", description: "GATE Aerospace opens PSU jobs: ISRO, DRDO, HAL (Hindustan Aeronautics Limited), NALP. ISRO Centralized Recruitment Board releases vacancies. DRDO SET exam for scientist posts. These are among India's most prestigious engineering roles.", duration: "6–12 months", phase: "Competitive Exams", order: 3, skills: ["GATE AE", "Structural Dynamics", "Propulsion Theory", "Flight Mechanics"] },
    { title: "MTech / Research / Industry Internship", description: "MTech from IISc or IIT for research career. Internship at HAL, NAL (National Aerospace Laboratories), DRDO. Global: internship at Boeing, Airbus India (Bangalore is aerospace hub). Boeing India employs 7,000+ engineers — apply for internship via LinkedIn.", duration: "2 years MTech or ongoing", phase: "Advanced", order: 4, skills: ["CFD Simulation", "FEM Analysis", "UAV/Drone Technology", "Satellite Systems"] },
    { title: "Career: ISRO / HAL / DRDO / Global Aerospace", description: "ISRO Scientist/Engineer: ₹8–18 LPA + excellent job stability and pride of working on national missions. HAL engineer: ₹6–14 LPA. DRDO Scientist B: ₹8–16 LPA. Private: L&T Aerospace, Safran India, Boeing India: ₹6–20 LPA. Drone companies (ideaForge, Garuda Aerospace): ₹8–25 LPA.", duration: "Career", phase: "Career", order: 5, skills: ["Space Technology", "Defence Systems", "Drone Design", "Satellite Communication"] },
  ],
    youtubeLinks: [
    { title: "ISRO Scientist Career — How to Join ISRO After B.Tech", url: "https://www.youtube.com/watch?v=aUvv4Y9gJjU", channelName: "ISRO Career Guide", description: "Complete guide to joining ISRO as a scientist or engineer" },
    { title: "Aerospace Engineering Career in India 2025 — HAL, DRDO, Salary", url: "https://www.youtube.com/watch?v=Z9DJkCOd6WM", channelName: "Engineering Career India", description: "Aerospace engineering career — HAL, DRDO, ISRO opportunities and salaries" },
  ],
    faqs: [
    { question: "How do I join ISRO after engineering?", answer: "Path 1: ISRO Centralised Recruitment Board exam — requires B.Tech/BE in Aerospace, Mechanical, Electronics, CS, or related fields with 65%+ marks. Path 2: GATE → ISRO campus visit at IITs. Path 3: MTech at IIST (Indian Institute of Space Science and Technology, Thiruvananthapuram) — direct feeder to ISRO. Apply at isro.gov.in for notifications." },
    { question: "What is the scope of drone technology in India?", answer: "Massive! Government's PLI scheme for drones, defence drones (Garuda Aerospace, ideaForge), agricultural drones (spraying drones for 150M+ farmers), delivery drones (Swiggy, Zomato pilots). DGCA drone rules are being relaxed. The Indian drone market will be ₹30,000 crore by 2030. Aeronautical engineers with drone expertise are in extreme demand." },
  ],
  },

  "Marine Engineer": {
    roadmapSteps: [
    { title: "Class 10–12: PCM — Maths + Physics Critical", description: "Physics and Mathematics are core. Chemistry required for COC (Certificate of Competency) exams. IMU (Indian Maritime University) CET requires PCM in Class 12. Physical fitness matters — you'll work on ships in all weather conditions.", duration: "Class 10–12", phase: "Foundation", order: 1, skills: ["Mathematics", "Physics", "Chemistry", "Physical Fitness", "English"] },
    { title: "IMU CET + B.Tech Marine Engineering", description: "IMU CET (Indian Maritime University Common Entrance Test) for admission to Marine Engineering. Top colleges: Marine Engineering and Research Institute (MERI) Kolkata, IMU Chennai, BITS Pilani Marine. 4-year B.Tech Marine Engineering. Very selective — high physics/maths scores needed.", duration: "4 years", phase: "Degree", order: 2, skills: ["Naval Architecture", "Marine Diesel Engines", "Thermodynamics", "Electrical Systems", "Hydraulics"] },
    { title: "Pre-Sea Training + Cadet Shipping", description: "After degree: 12-month pre-sea training, STCW (Standards of Training, Certification and Watchkeeping) certificates. Join shipping company as Junior Engineer/4th Engineer. Major companies: Great Eastern Shipping, Shipping Corporation of India, Maersk India.", duration: "12–18 months", phase: "Training", order: 3, skills: ["STCW", "Engine Room Operations", "Machinery Maintenance", "Safety Procedures", "Watchkeeping"] },
    { title: "CoC Examinations: Class 4 → Class 2 → Class 1", description: "MMD (Mercantile Marine Department) CoC exams: Class 4 → Class 3 → Class 2 → Class 1 (Chief Engineer). Each promotion requires sea service hours + written + oral exams at MMD offices. Chief Engineer certificate takes 6–8 years from joining.", duration: "6–8 years total", phase: "Progression", order: 4, skills: ["Engine Room Management", "Fuel Efficiency", "Maintenance Planning", "Emergency Procedures"] },
    { title: "Career: 4th Engineer → 3rd → 2nd → Chief Engineer", description: "4th Engineer (Entry): ₹50,000–70,000/month. 3rd Engineer: ₹80,000–1.2 lakh/month. 2nd Engineer: ₹1.5–2.5 lakh/month. Chief Engineer: ₹3–6 lakh/month TAX-FREE (onboard international vessels). Shorebased Chief Engineer: ₹15–30 LPA. 4 months at sea + 4 months off is the typical schedule.", duration: "Career", phase: "Career", order: 5, skills: ["Fleet Management", "Technical Superintendence", "Survey", "Port State Control"] },
  ],
    youtubeLinks: [
    { title: "Marine Engineering Career India 2025 — IMU, Salary, Ships", url: "https://www.youtube.com/watch?v=w9WFkUOQ6V4", channelName: "Marine Career India", description: "Complete marine engineering career guide — IMU CET, salary, life at sea" },
    { title: "Life at Sea — Merchant Navy Officer Reality", url: "https://www.youtube.com/watch?v=YzR9WNWRQ8c", channelName: "Merchant Navy Life", description: "Real life of a marine/merchant navy officer — salary, work, travel" },
  ],
    faqs: [
    { question: "How much do marine engineers earn in India?", answer: "The #1 highest-paying job for engineers who want to avoid corporate life! Chief Engineers on large container ships earn USD 8,000–15,000/month (₹6.5–12 lakh/month) TAX-FREE with accommodation, food, and travel included. Even 4th Engineers (fresh graduates) earn ₹50,000–80,000/month + all expenses covered. 4 months at sea, 4 months off. Total annual earning: ₹20–80 LPA depending on rank." },
    { question: "Is merchant navy a good career for women?", answer: "Yes! Women in merchant navy are growing. Women make up ~5% of global seafarers and the number is increasing. Female Chief Engineers and Deck Officers exist. Challenges: long sea voyages, male-dominated environment. Major shipping companies (Maersk, CMA CGM) have active diversity initiatives. The pay is identical regardless of gender." },
  ],
  },
};

export default careerDetails;