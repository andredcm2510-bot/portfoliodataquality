import { LocalizedText } from "./projects";

export type CertificationCategoryId =
  | "data-analysis-management"
  | "database-management-sql"
  | "programming-software-dev"
  | "ai-productivity"
  | "cloud-technical-support"
  | "professional-skills";

export const CERTIFICATION_CATEGORY_ORDER: CertificationCategoryId[] = [
  "data-analysis-management",
  "database-management-sql",
  "programming-software-dev",
  "ai-productivity",
  "cloud-technical-support",
  "professional-skills",
];

export const CERTIFICATION_CATEGORIES: Record<CertificationCategoryId, LocalizedText> = {
  "data-analysis-management": {
    en: "Data Analysis & Management",
    es: "Análisis y Gestión de Datos",
  },
  "database-management-sql": {
    en: "Database Management & SQL",
    es: "Gestión de Bases de Datos y SQL",
  },
  "programming-software-dev": {
    en: "Programming & Software Development",
    es: "Programación y Desarrollo de Software",
  },
  "ai-productivity": {
    en: "Artificial Intelligence & Productivity",
    es: "Inteligencia Artificial y Productividad",
  },
  "cloud-technical-support": {
    en: "Cloud Computing & Technical Support",
    es: "Computación en la Nube y Soporte Técnico",
  },
  "professional-skills": {
    en: "Professional Skills",
    es: "Habilidades Profesionales",
  },
};

export interface CertificationItem {
  id: string;
  featured: boolean;
  title: LocalizedText;
  institution: LocalizedText;
  detail?: LocalizedText;
  issued: LocalizedText | null;
  duration?: LocalizedText;
  categoryId: CertificationCategoryId;
  credentialUrl?: string;
  certificateImage: string | null;
}

export const certifications: CertificationItem[] = [
  {
    id: "ibm-data-analysis-python",
    featured: true,
    title: { en: "Data Analysis Using Python", es: "Data Analysis Using Python" },
    institution: { en: "IBM", es: "IBM" },
    issued: { en: "September 9, 2025", es: "9 de septiembre de 2025" },
    categoryId: "data-analysis-management",
    credentialUrl: "https://www.credly.com/badges/97ba8f54-479f-4c97-bb68-e1f5fce1389c",
    certificateImage: null,
  },
  {
    id: "sena-advanced-spreadsheet-tools",
    featured: true,
    title: { en: "Advanced Spreadsheet Tools", es: "Herramientas Avanzadas de Hoja de Cálculo" },
    institution: { en: "SENA", es: "SENA" },
    issued: null,
    categoryId: "data-analysis-management",
    certificateImage: null,
  },
  {
    id: "codecademy-analyze-data-sql",
    featured: true,
    title: { en: "Analyze Data with SQL Skill Path", es: "Analyze Data with SQL Skill Path" },
    institution: { en: "Codecademy", es: "Codecademy" },
    issued: { en: "July 8, 2024", es: "8 de julio de 2024" },
    categoryId: "database-management-sql",
    credentialUrl: "https://www.codecademy.com/profiles/Howita25/certificates/5cafb2d937090210d7df3652",
    certificateImage: null,
  },
  {
    id: "meta-programming-in-python",
    featured: true,
    title: { en: "Programming in Python", es: "Programar en Python" },
    institution: { en: "Meta", es: "Meta" },
    detail: { en: "Platform: Coursera", es: "Plataforma: Coursera" },
    issued: { en: "August 2, 2024", es: "2 de agosto de 2024" },
    categoryId: "programming-software-dev",
    certificateImage: null,
  },
  {
    id: "talento-tech-basic-programming",
    featured: true,
    title: { en: "Basic Programming Bootcamp", es: "Programación Nivel Básico" },
    institution: {
      en: "Ministry of Information Technologies and Communications of Colombia & Universidad Tecnológica de Bolívar",
      es: "Ministerio de Tecnologías de la Información y las Comunicaciones de Colombia y Universidad Tecnológica de Bolívar",
    },
    detail: { en: "Program: Talento Tech", es: "Programa: Talento Tech" },
    issued: { en: "August 14, 2025", es: "14 de agosto de 2025" },
    duration: { en: "159 hours", es: "159 horas" },
    categoryId: "programming-software-dev",
    certificateImage: null,
  },
  {
    id: "meta-version-control",
    featured: false,
    title: { en: "Version Control", es: "Control de versiones" },
    institution: { en: "Meta", es: "Meta" },
    detail: { en: "Platform: Coursera", es: "Plataforma: Coursera" },
    issued: { en: "August 7, 2024", es: "7 de agosto de 2024" },
    categoryId: "programming-software-dev",
    certificateImage: null,
  },
  {
    id: "coursera-intro-backend",
    featured: false,
    title: { en: "Introduction to Back-End Development", es: "Introducción al desarrollo Back-end" },
    institution: { en: "Coursera", es: "Coursera" },
    issued: { en: "July 25, 2024", es: "25 de julio de 2024" },
    categoryId: "programming-software-dev",
    credentialUrl: "https://www.credly.com/badges/753bfa0a-4361-487a-8c9b-37a1dec2b0a3/public_url",
    certificateImage: null,
  },
  {
    id: "codecademy-ap-cs-java",
    featured: false,
    title: {
      en: "Study for the AP Computer Science A Exam (Java) Skill Path",
      es: "Study for the AP Computer Science A Exam (Java) Skill Path",
    },
    institution: { en: "Codecademy", es: "Codecademy" },
    issued: { en: "July 15, 2024", es: "15 de julio de 2024" },
    categoryId: "programming-software-dev",
    credentialUrl: "https://www.codecademy.com/profiles/Howita25/certificates/5fc508b822eca90012fb25eb",
    certificateImage: null,
  },
  {
    id: "santander-google-ai-productivity",
    featured: true,
    title: { en: "Google: Artificial Intelligence and Productivity", es: "Google: Inteligencia Artificial y Productividad" },
    institution: { en: "Santander Open Academy", es: "Santander Open Academy" },
    detail: { en: "Content provider: Google", es: "Proveedor de contenido: Google" },
    issued: { en: "July 18, 2024", es: "18 de julio de 2024" },
    duration: { en: "4 hours", es: "4 horas" },
    categoryId: "ai-productivity",
    certificateImage: null,
  },
  {
    id: "aws-cloud-support-associates",
    featured: false,
    title: {
      en: "Skills and Best Practices for Cloud Support Associates",
      es: "Skills and Best Practices for Cloud Support Associates",
    },
    institution: { en: "Amazon Web Services", es: "Amazon Web Services" },
    detail: { en: "Platform: Coursera", es: "Plataforma: Coursera" },
    issued: { en: "July 25, 2024", es: "25 de julio de 2024" },
    categoryId: "cloud-technical-support",
    certificateImage: null,
  },
  {
    id: "uci-problem-solving",
    featured: false,
    title: {
      en: "Effective Problem-Solving and Decision-Making",
      es: "Cómo resolver problemas y tomar decisiones con eficacia",
    },
    institution: { en: "University of California, Irvine", es: "University of California, Irvine" },
    detail: { en: "Platform: Coursera", es: "Plataforma: Coursera" },
    issued: { en: "July 25, 2024", es: "25 de julio de 2024" },
    categoryId: "professional-skills",
    certificateImage: null,
  },
];

export function getOrderedCertifications(includeAll: boolean): CertificationItem[] {
  const items = includeAll ? [...certifications] : certifications.filter((c) => c.featured);
  return items.sort((a, b) => {
    const categoryDiff =
      CERTIFICATION_CATEGORY_ORDER.indexOf(a.categoryId) -
      CERTIFICATION_CATEGORY_ORDER.indexOf(b.categoryId);
    if (categoryDiff !== 0) return categoryDiff;
    return Number(b.featured) - Number(a.featured);
  });
}