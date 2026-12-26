import { GraduationCap, BriefcaseBusiness } from "lucide-react";

export const attainments = [
  {
    id: 1,
    title: "Internship",
    establishment: "Creotec Philippines Inc.",
    role: "Application Development Intern",
    duration: "March – May 2024",
    description:
      "Helped build a mobile app for referees to record live scores at Drone Soccer competitions.",
    icon: BriefcaseBusiness,
  },  
  {
    id: 2,
    title: "Education",
    establishment: "Laguna State Polytechnic University",
    role: "BS in Computer Engineering",
    duration: "2020 – 2024",
    icon: GraduationCap,
  },
  {
    id: 3,
    role: "Associate Software Developer",
    establishment: "Thurston Software Solutions Inc.",
    duration: "March 2025 – February 2026",
    icon: BriefcaseBusiness,
  },  
  {
    id: 4,
    title: "Professional Experience",
    establishment: "Thurston Software Solutions Inc.",
    role: "Junior Software Developer",
    duration: "February 2026 – Present",
    promoted: true,
    description:
      "I track down production issues, deploy to IIS, and write the stored procedures behind SSRS reports.",
    icon: BriefcaseBusiness,
  },  
].reverse();

export const facts = [
  {
    label: "Currently",
    value: "Junior Software Developer at Thurston Software Solutions Inc.",
  },
  {
    label: "Focus",
    value: "Backend and full-stack development with .NET and SQL Server",
  },
  { label: "Education", value: "BS Computer Engineering, LSPU (2024)" },
  {
    label: "Certified",
    links: [
      {
        label: "Microsoft C#",
        href: "https://www.freecodecamp.org/certification/melvinot/foundational-c-sharp-with-microsoft",
      },
      {
        label: "Harvard CS50x",
        href: "https://certificates.cs50.io/cb206a28-2f28-479a-bd78-9aa3d66061e1.pdf?size=letter",
      },
      {
        label: "CS50 Web",
        href: "https://certificates.cs50.io/8f3c8f3e-4296-4c1d-b51e-87964a212c53.pdf?size=letter",
      },
    ],
  },
  { label: "Open to", value: "Junior and full-stack developer roles" },
];