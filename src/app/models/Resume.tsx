import { 
  Shield, 
  Code, 
  Cpu, 
  ShoppingCart, 
  LucideIcon 
} from "lucide-react";
// --- Types ---
export interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  icon: LucideIcon;
  points: string[];
  // We store specific color classes to ensure Tailwind scans them correctly
  colors: {
    timelineBg: string; // The circle background
    roleText: string;   // The role title color
    bulletIcon: string; // The chevron color
  };
}

export interface EducationItem {
  degree: string;
  school: string;
  date: string;
  borderColor: string; // e.g., "border-red-600"
}

// --- Data ---
export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: "Sherwin Williams",
    role: "Software Engineer, Contract",
    date: "May 2026 - Present",
    icon: Code,
    colors: { timelineBg: "bg-blue-600", roleText: "text-blue-600", bulletIcon: "text-blue-600" },
    points: [
      "Develop and maintain enterprise application features using Java Spring Boot, React.js, and Vue.js within an Agile team.",
      "Partner with product owners, sales leaders, and end users to turn business requirements into application enhancements and technical solutions.",
      "Support sales planning applications used by 10,000+ users, including sales representatives, store managers, and district leaders.",
      "Reduced application bug backlog items by 50% across multiple applications through defect investigation, prioritization, and resolution.",
      "Implemented SQL automation to identify and delete user personally identifiable information (PII), supporting data privacy processes.",
      "Maintain Python 3-based AWS Glue ETL scripts and workflows.",
      "Use Git and CI/CD pipelines to build, test, and release changes across environments, and maintain technical documentation and support procedures."
    ]
  },
  {
    company: "Lincoln Electric",
    role: "Application Security Analyst Co-op",
    date: "May 2025 - August 2025",
    icon: Shield,
    colors: { timelineBg: "bg-red-600", roleText: "text-red-600", bulletIcon: "text-red-600" },
    points: [
      "Integrated SAST and SCA into developer workflows, using Python 3 automation to improve security assessments and accelerate vulnerability remediation.",
      "Expanded Rapid7 InsightAppSec scanning candidates by 7.8x, increasing API scanning and OWASP Top 10 identification.",
      "Supported security scan automation using the Rapid7 API and Python.",
      "Drove adoption of secure-by-design practices across development teams in alignment with CISA security guidance.",
      "Participated in application and product threat modeling using STRIDE and DREAD to identify security risks and support mitigation.",
      "Coordinated TLS/SSL certificate remediation across 12 development teams, working primarily with DigiCert and Microsoft Azure."
    ]
  },
  {
    company: "Schaeffler Group",
    role: "Full Stack Software Engineering Co-op",
    date: "Jan 2024 - May 2024, Aug 2024 - Dec 2024",
    icon: Code,
    colors: { timelineBg: "bg-green-700", roleText: "text-green-700", bulletIcon: "text-green-700" },
    points: [
      "Developed and enhanced internal applications using Angular.js and C# .NET, collaborating with engineering teams on technical requirements and application design.",
      "Streamlined application deployment and DevOps processes using Microsoft Azure and Jenkins CI/CD pipelines."
    ]
  },
  {
    company: "Midmark Corporation",
    role: "Full Stack Software Engineering Co-op",
    date: "May 2023 - August 2023",
    icon: Cpu,
    colors: { timelineBg: "bg-cyan-600", roleText: "text-cyan-600", bulletIcon: "text-cyan-600" },
    points: [
      "Developed cloud platform application features using React.js and C# .NET.",
      "Used Microsoft Azure and Azure DevOps to support end-to-end application development and Jest testing.",
      "Collaborated within Agile/Scrum workflows to improve development coordination and delivery."
    ]
  },
  {
    company: "Midmark Corporation",
    role: "Application Security Co-op",
    date: "August 2022 - December 2022",
    icon: Shield,
    colors: { timelineBg: "bg-cyan-600", roleText: "text-cyan-600", bulletIcon: "text-cyan-600" },
    points: [
      "Implemented automated code scanning across four software development teams, expanding application security assessment coverage.",
      "Streamlined deployment of Veracode and Rapid7 security tools through Azure DevOps pipelines, integrating security scanning into development workflows."
    ]
  },
  {
    company: "Staples Corporation",
    role: "Sales and Technology Repair Associate",
    date: "May 2022 - August 2022",
    icon: ShoppingCart,
    colors: { timelineBg: "bg-red-600", roleText: "text-red-600", bulletIcon: "text-red-600" },
    points: [
      "Led technology sales, providing expert consultation to drive high customer satisfaction and revenue.",
      "Achieved the highest sales record of the year for the location in 2022.",
      "Diagnosed and repaired a wide variety of consumer electronics at the technical support desk."
    ]
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "Bachelor of Science in Cybersecurity",
    school: "University of Cincinnati",
    date: "August 2021 - May 2026",
    borderColor: "border-red-600"
  },
  {
    degree: "Bachelor of Science in Information Technology - Networking Systems",
    school: "University of Cincinnati",
    date: "August 2021 - May 2026",
    borderColor: "border-red-600"
  },
  {
    degree: "High School Diploma",
    school: "New Philadelphia High School",
    date: "August 2018 - May 2021",
    borderColor: "border-gray-800"
  }
];