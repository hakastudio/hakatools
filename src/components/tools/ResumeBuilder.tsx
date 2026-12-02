'use client';

import React, { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import {
  FileText,
  Download,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Copy,
  Check,
  Printer,
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Award,
  FolderGit2,
  Eye,
  Edit3,
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string;
}

interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  graduationDate: string;
  details: string;
}

interface ProjectItem {
  id: string;
  name: string;
  techStack: string;
  link: string;
  description: string;
}

interface ResumeData {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  links: string;
  summary: string;
  skills: string;
  certifications: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
}

type PaperFormat = 'a4' | 'letter';
type FontStyle = 'helvetica' | 'times';
type AccentMode = 'mono' | 'slate';

const STORAGE_KEY = 'hakatools_ats_resume_v1';

const DEFAULT_RESUME: ResumeData = {
  fullName: 'Jordan Alex Rivera',
  headline: 'Senior Full-Stack Software Engineer',
  email: 'jordan.rivera@example.com',
  phone: '+1 (415) 555-0184',
  location: 'San Francisco, CA',
  links: 'linkedin.com/in/jordanrivera | github.com/jordanrivera | jordanrivera.dev',
  summary:
    'Results-driven Full-Stack Software Engineer with 6+ years of experience architecting scalable TypeScript, React, Next.js, and Node.js applications. Proven track record reducing page load latency by 45%, leading cross-functional API migrations, and maintaining 99.95% production uptime across high-traffic SaaS platforms.',
  skills:
    'Languages & Frameworks: TypeScript, JavaScript (ES6+), React, Next.js, Node.js, Python, SQL\nInfrastructure & Tools: PostgreSQL, Redis, Docker, AWS (EC2, S3, CloudFront), GitHub Actions, Tailwind CSS\nPractices: REST & GraphQL APIs, CI/CD Automation, Automated Testing (Jest, Playwright), Agile/Scrum',
  certifications:
    'AWS Certified Solutions Architect - Associate (2025)\nMeta Front-End Developer Professional Certificate (2023)',
  experiences: [
    {
      id: 'exp-1',
      role: 'Senior Software Engineer',
      company: 'Apex Cloud Technologies',
      location: 'San Francisco, CA',
      startDate: 'Mar 2023',
      endDate: 'Present',
      bullets:
        'Architected and migrated core customer analytics dashboard from legacy SPA to Next.js App Router, improving Largest Contentful Paint (LCP) by 45%.\nDesigned PostgreSQL query optimizations and Redis caching layer supporting 120K+ daily active users with sub-90ms p95 API latency.\nMentored 4 mid-level engineers through code reviews, architecture specs, and automated end-to-end testing standards.',
    },
    {
      id: 'exp-2',
      role: 'Software Engineer',
      company: 'BrightPath Commerce',
      location: 'Austin, TX',
      startDate: 'Jul 2020',
      endDate: 'Feb 2023',
      bullets:
        'Built responsive checkout and multi-currency invoicing modules in React and TypeScript, contributing to a 14% lift in conversion rate.\nIntegrated Stripe webhooks and idempotent payment reconciliation pipelines processing $3.8M+ in monthly transaction volume.\nReduced CI pipeline duration from 18 minutes to 6 minutes by parallelizing unit and Playwright integration suites.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.S. in Computer Science',
      school: 'University of California, Davis',
      location: 'Davis, CA',
      graduationDate: 'May 2020',
      details: 'GPA: 3.82/4.0 | Relevant Coursework: Distributed Systems, Algorithms, Database Design',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'OpenMetrics CLI & Web Inspector',
      techStack: 'TypeScript, Node.js, WebAssembly',
      link: 'github.com/jordanrivera/openmetrics',
      description:
        'Open-source performance profiler with 1,400+ GitHub stars that parses JSON trace logs in-browser without uploading sensitive telemetry.',
    },
  ],
};

const EMPTY_RESUME: ResumeData = {
  fullName: '',
  headline: '',
  email: '',
  phone: '',
  location: '',
  links: '',
  summary: '',
  skills: '',
  certifications: '',
  experiences: [
    {
      id: 'exp-empty',
      role: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      bullets: '',
    },
  ],
  education: [
    {
      id: 'edu-empty',
      degree: '',
      school: '',
      location: '',
      graduationDate: '',
      details: '',
    },
  ],
  projects: [],
};

/** Normalize characters outside WinAnsi range so jsPDF standard fonts stay crisp and parseable. */
function sanitizePdfText(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[^\x20-\x7E\xA0-\xFF\n\u2022]/g, '');
}

function parseBulletLines(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-*\u2022]\s*/, '').trim())
    .filter(Boolean);
}

function moveItem<T>(arr: T[], index: number, delta: -1 | 1): T[] {
  const target = index + delta;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

export function ResumeBuilder() {
  const { showToast } = useToast();

  const [resume, setResume] = useState<ResumeData>(DEFAULT_RESUME);
  const [paperFormat, setPaperFormat] = useState<PaperFormat>('a4');
  const [fontStyle, setFontStyle] = useState<FontStyle>('helvetica');
  const [accentMode, setAccentMode] = useState<AccentMode>('mono');
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [copiedTxt, setCopiedTxt] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ResumeData>;
        if (parsed && typeof parsed === 'object' && 'fullName' in parsed) {
          setResume({ ...DEFAULT_RESUME, ...parsed });
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
    } catch {
      // Ignore storage write errors
    }
  }, [resume]);

  const updateField = <K extends keyof ResumeData>(field: K, value: ResumeData[K]) => {
    setResume((prev) => ({ ...prev, [field]: value }));
  };

  const updateExperience = (id: string, field: keyof ExperienceItem, value: string) => {
    setResume((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)),
    }));
  };

  const addExperience = () => {
    setResume((prev) => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        {
          id: `exp-${Date.now()}`,
          role: '',
          company: '',
          location: '',
          startDate: '',
          endDate: '',
          bullets: '',
        },
      ],
    }));
  };

  const removeExperience = (id: string) => {
    setResume((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  };

  const updateEducation = (id: string, field: keyof EducationItem, value: string) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)),
    }));
  };

  const addEducation = () => {
    setResume((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: `edu-${Date.now()}`,
          degree: '',
          school: '',
          location: '',
          graduationDate: '',
          details: '',
        },
      ],
    }));
  };

  const removeEducation = (id: string) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  const updateProject = (id: string, field: keyof ProjectItem, value: string) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  };

  const addProject = () => {
    setResume((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          name: '',
          techStack: '',
          link: '',
          description: '',
        },
      ],
    }));
  };

  const removeProject = (id: string) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const contactParts = [resume.email, resume.phone, resume.location, resume.links]
    .map((s) => s.trim())
    .filter(Boolean);

  const buildPlainText = (): string => {
    const out: string[] = [];
    if (resume.fullName.trim()) out.push(resume.fullName.trim().toUpperCase());
    if (resume.headline.trim()) out.push(resume.headline.trim());
    if (contactParts.length > 0) out.push(contactParts.join(' | '));
    out.push('');

    if (resume.summary.trim()) {
      out.push('PROFESSIONAL SUMMARY');
      out.push(resume.summary.trim());
      out.push('');
    }

    const validExp = resume.experiences.filter((e) => e.role.trim() || e.company.trim());
    if (validExp.length > 0) {
      out.push('WORK EXPERIENCE');
      validExp.forEach((exp) => {
        const dates = [exp.startDate, exp.endDate].filter(Boolean).join(' - ');
        out.push(`${exp.role || 'Role'} | ${exp.company || 'Company'}${exp.location ? `, ${exp.location}` : ''}${dates ? ` (${dates})` : ''}`);
        parseBulletLines(exp.bullets).forEach((b) => out.push(`- ${b}`));
        out.push('');
      });
    }

    const validProj = resume.projects.filter((p) => p.name.trim() || p.description.trim());
    if (validProj.length > 0) {
      out.push('PROJECTS');
      validProj.forEach((p) => {
        out.push(`${p.name}${p.techStack ? ` (${p.techStack})` : ''}${p.link ? ` - ${p.link}` : ''}`);
        if (p.description.trim()) out.push(`- ${p.description.trim()}`);
        out.push('');
      });
    }

    const validEdu = resume.education.filter((e) => e.degree.trim() || e.school.trim());
    if (validEdu.length > 0) {
      out.push('EDUCATION');
      validEdu.forEach((edu) => {
        out.push(`${edu.degree}${edu.school ? ` - ${edu.school}` : ''}${edu.location ? `, ${edu.location}` : ''}${edu.graduationDate ? ` (${edu.graduationDate})` : ''}`);
        if (edu.details.trim()) out.push(edu.details.trim());
      });
      out.push('');
    }

    if (resume.skills.trim()) {
      out.push('SKILLS');
      out.push(resume.skills.trim());
      out.push('');
    }

    if (resume.certifications.trim()) {
      out.push('CERTIFICATIONS');
      parseBulletLines(resume.certifications).forEach((c) => out.push(`- ${c}`));
    }

    return out.join('\n').trim();
  };

  const handleCopyPlainText = async () => {
    const txt = buildPlainText();
    await navigator.clipboard.writeText(txt);
    setCopiedTxt(true);
    showToast('Plain ATS text copied to clipboard!');
    setTimeout(() => setCopiedTxt(false), 2000);
  };

  const handleDownloadPdf = () => {
    if (!resume.fullName.trim()) {
      showToast('Please enter your full name before exporting PDF', 'error');
      return;
    }

    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: paperFormat,
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 15;
      const contentWidth = pageWidth - margin * 2;
      const accentRgb: [number, number, number] = accentMode === 'slate' ? [30, 58, 138] : [20, 20, 20];
      const darkText: [number, number, number] = [24, 24, 27];
      const mutedText: [number, number, number] = [82, 82, 91];

      let y = 16;

      const ensureSpace = (neededMm: number) => {
        if (y + neededMm > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }
      };

      const drawSectionHeading = (title: string) => {
        ensureSpace(12);
        y += 2;
        doc.setFont(fontStyle, 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(...accentRgb);
        doc.text(title, margin, y);
        y += 1.5;
        doc.setDrawColor(...accentRgb);
        doc.setLineWidth(0.35);
        doc.line(margin, y, pageWidth - margin, y);
        y += 4.5;
      };

      const writeWrapped = (text: string, x: number, maxW: number, fontSize: number, style: 'normal' | 'bold' | 'italic', color: [number, number, number], lineHeight = 4.5) => {
        doc.setFont(fontStyle, style);
        doc.setFontSize(fontSize);
        doc.setTextColor(...color);
        const lines = doc.splitTextToSize(sanitizePdfText(text), maxW) as string[];
        lines.forEach((line) => {
          ensureSpace(lineHeight + 1);
          doc.text(line, x, y);
          y += lineHeight;
        });
      };

      // Header: Full Name
      doc.setFont(fontStyle, 'bold');
      doc.setFontSize(18);
      doc.setTextColor(...accentRgb);
      doc.text(sanitizePdfText(resume.fullName.trim()), pageWidth / 2, y, { align: 'center' });
      y += 5.5;

      // Headline
      if (resume.headline.trim()) {
        doc.setFont(fontStyle, 'normal');
        doc.setFontSize(10.5);
        doc.setTextColor(...mutedText);
        doc.text(sanitizePdfText(resume.headline.trim()), pageWidth / 2, y, { align: 'center' });
        y += 4.8;
      }

      // Contact Line
      if (contactParts.length > 0) {
        doc.setFont(fontStyle, 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...mutedText);
        const contactLines = doc.splitTextToSize(sanitizePdfText(contactParts.join('  |  ')), contentWidth) as string[];
        contactLines.forEach((line) => {
          doc.text(line, pageWidth / 2, y, { align: 'center' });
          y += 4;
        });
      }

      y += 2;

      // Summary
      if (resume.summary.trim()) {
        drawSectionHeading('PROFESSIONAL SUMMARY');
        writeWrapped(resume.summary.trim(), margin, contentWidth, 9.5, 'normal', darkText, 4.4);
        y += 1.5;
      }

      // Work Experience
      const validExp = resume.experiences.filter((e) => e.role.trim() || e.company.trim());
      if (validExp.length > 0) {
        drawSectionHeading('WORK EXPERIENCE');
        validExp.forEach((exp) => {
          ensureSpace(14);
          const dates = sanitizePdfText([exp.startDate, exp.endDate].filter(Boolean).join(' - '));
          doc.setFont(fontStyle, 'bold');
          doc.setFontSize(10);
          doc.setTextColor(...darkText);
          doc.text(sanitizePdfText(exp.role || 'Role'), margin, y);

          if (dates) {
            doc.setFont(fontStyle, 'normal');
            doc.setFontSize(9.5);
            doc.setTextColor(...mutedText);
            doc.text(dates, pageWidth - margin, y, { align: 'right' });
          }
          y += 4.3;

          const companyLine = [exp.company, exp.location].filter(Boolean).join(' - ');
          if (companyLine) {
            doc.setFont(fontStyle, 'italic');
            doc.setFontSize(9.5);
            doc.setTextColor(...mutedText);
            doc.text(sanitizePdfText(companyLine), margin, y);
            y += 4.5;
          }

          const bullets = parseBulletLines(exp.bullets);
          bullets.forEach((bullet) => {
            doc.setFont(fontStyle, 'normal');
            doc.setFontSize(9.3);
            doc.setTextColor(...darkText);
            const wrapped = doc.splitTextToSize(sanitizePdfText(bullet), contentWidth - 5) as string[];
            wrapped.forEach((line, idx) => {
              ensureSpace(4.6);
              if (idx === 0) {
                doc.text('\u2022', margin + 1.2, y);
              }
              doc.text(line, margin + 5, y);
              y += 4.2;
            });
          });
          y += 2;
        });
      }

      // Projects
      const validProj = resume.projects.filter((p) => p.name.trim() || p.description.trim());
      if (validProj.length > 0) {
        drawSectionHeading('PROJECTS');
        validProj.forEach((proj) => {
          ensureSpace(11);
          doc.setFont(fontStyle, 'bold');
          doc.setFontSize(10);
          doc.setTextColor(...darkText);
          const heading = proj.techStack ? `${proj.name} (${proj.techStack})` : proj.name;
          doc.text(sanitizePdfText(heading), margin, y);
          if (proj.link.trim()) {
            doc.setFont(fontStyle, 'normal');
            doc.setFontSize(8.8);
            doc.setTextColor(...mutedText);
            doc.text(sanitizePdfText(proj.link.trim()), pageWidth - margin, y, { align: 'right' });
          }
          y += 4.3;
          if (proj.description.trim()) {
            writeWrapped(proj.description.trim(), margin + 2, contentWidth - 2, 9.3, 'normal', darkText, 4.2);
          }
          y += 1.5;
        });
      }

      // Education
      const validEdu = resume.education.filter((e) => e.degree.trim() || e.school.trim());
      if (validEdu.length > 0) {
        drawSectionHeading('EDUCATION');
        validEdu.forEach((edu) => {
          ensureSpace(11);
          doc.setFont(fontStyle, 'bold');
          doc.setFontSize(10);
          doc.setTextColor(...darkText);
          doc.text(sanitizePdfText(edu.degree || 'Degree'), margin, y);
          if (edu.graduationDate.trim()) {
            doc.setFont(fontStyle, 'normal');
            doc.setFontSize(9.5);
            doc.setTextColor(...mutedText);
            doc.text(sanitizePdfText(edu.graduationDate.trim()), pageWidth - margin, y, { align: 'right' });
          }
          y += 4.3;

          const schoolLine = [edu.school, edu.location].filter(Boolean).join(' - ');
          if (schoolLine) {
            doc.setFont(fontStyle, 'italic');
            doc.setFontSize(9.5);
            doc.setTextColor(...mutedText);
            doc.text(sanitizePdfText(schoolLine), margin, y);
            y += 4.3;
          }

          if (edu.details.trim()) {
            writeWrapped(edu.details.trim(), margin, contentWidth, 9.2, 'normal', darkText, 4.2);
          }
          y += 1.5;
        });
      }

      // Skills
      if (resume.skills.trim()) {
        drawSectionHeading('SKILLS');
        resume.skills
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean)
          .forEach((skillLine) => {
            writeWrapped(skillLine, margin, contentWidth, 9.3, 'normal', darkText, 4.3);
          });
        y += 1.5;
      }

      // Certifications
      const certs = parseBulletLines(resume.certifications);
      if (certs.length > 0) {
        drawSectionHeading('CERTIFICATIONS');
        certs.forEach((cert) => {
          doc.setFont(fontStyle, 'normal');
          doc.setFontSize(9.3);
          doc.setTextColor(...darkText);
          const wrapped = doc.splitTextToSize(sanitizePdfText(cert), contentWidth - 5) as string[];
          wrapped.forEach((line, idx) => {
            ensureSpace(4.6);
            if (idx === 0) doc.text('\u2022', margin + 1.2, y);
            doc.text(line, margin + 5, y);
            y += 4.2;
          });
        });
      }

      const safeFileName = resume.fullName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      doc.save(`${safeFileName || 'ats-resume'}-cv.pdf`);
      showToast('ATS-friendly PDF downloaded!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to generate resume PDF', 'error');
    }
  };

  const loadSample = () => {
    setResume(DEFAULT_RESUME);
    showToast('Sample ATS resume loaded');
  };

  const clearAll = () => {
    setResume(EMPTY_RESUME);
    showToast('Cleared all resume fields', 'info');
  };

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2">
            <FileText className="w-4 h-4 text-orange-600" />
            <span className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
              ATS Resume Studio
            </span>
          </div>

          <select
            aria-label="Paper format"
            value={paperFormat}
            onChange={(e) => setPaperFormat(e.target.value as PaperFormat)}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200"
          >
            <option value="a4">A4 Paper</option>
            <option value="letter">US Letter</option>
          </select>

          <select
            aria-label="PDF Font Family"
            value={fontStyle}
            onChange={(e) => setFontStyle(e.target.value as FontStyle)}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200"
          >
            <option value="helvetica">Sans-Serif (Helvetica)</option>
            <option value="times">Classic Serif (Times)</option>
          </select>

          <select
            aria-label="Heading Color Style"
            value={accentMode}
            onChange={(e) => setAccentMode(e.target.value as AccentMode)}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200"
          >
            <option value="mono">Pure Black (Max ATS)</option>
            <option value="slate">Classic Navy Headings</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadSample}
            className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:border-orange-500 transition-colors flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Sample
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-red-500 transition-colors"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={handleCopyPlainText}
            className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors flex items-center gap-1.5"
          >
            {copiedTxt ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            Copy ATS Text
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors hidden sm:flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-xs font-bold text-white shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </button>
        </div>
      </div>

      {/* Mobile Edit/Preview Switcher */}
      <div className="flex lg:hidden p-1 rounded-xl bg-zinc-100 dark:bg-zinc-850">
        <button
          type="button"
          onClick={() => setMobileTab('edit')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
            mobileTab === 'edit' ? 'bg-white dark:bg-zinc-900 text-orange-600 shadow-2xs' : 'text-zinc-500'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          Edit Resume
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('preview')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
            mobileTab === 'preview' ? 'bg-white dark:bg-zinc-900 text-orange-600 shadow-2xs' : 'text-zinc-500'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          Live Preview
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editor Column */}
        <div className={`lg:col-span-6 space-y-5 ${mobileTab === 'preview' ? 'hidden lg:block' : ''}`}>
          {/* Personal Details */}
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              Contact & Header
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Full Name (e.g. Jordan Rivera)"
                value={resume.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <input
                type="text"
                placeholder="Target Job Title (Optional)"
                value={resume.headline}
                onChange={(e) => updateField('headline', e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={resume.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={resume.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <input
                type="text"
                placeholder="City, State / Country"
                value={resume.location}
                onChange={(e) => updateField('location', e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
              <input
                type="text"
                placeholder="LinkedIn / Portfolio / GitHub"
                value={resume.links}
                onChange={(e) => updateField('links', e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
            </div>
          </div>

          {/* Summary */}
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-2.5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600">
              Professional Summary
            </h4>
            <textarea
              rows={3}
              placeholder="Write 2-4 concise sentences highlighting years of experience, core domain skills, and measurable impact..."
              value={resume.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              className="w-full p-3 rounded-xl text-xs leading-relaxed border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
            />
          </div>

          {/* Work Experience */}
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                Work Experience
              </h4>
              <span className="text-[11px] text-zinc-400">One bullet per line</span>
            </div>

            <div className="space-y-3">
              {resume.experiences.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-850/60 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-zinc-500">
                      Position #{idx + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => updateField('experiences', moveItem(resume.experiences, idx, -1))}
                        disabled={idx === 0}
                        className="p-1 rounded text-zinc-400 hover:text-zinc-800 disabled:opacity-30"
                        aria-label="Move experience up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateField('experiences', moveItem(resume.experiences, idx, 1))}
                        disabled={idx === resume.experiences.length - 1}
                        className="p-1 rounded text-zinc-400 hover:text-zinc-800 disabled:opacity-30"
                        aria-label="Move experience down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeExperience(exp.id)}
                        className="p-1 rounded text-zinc-400 hover:text-red-500"
                        aria-label="Remove experience"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={exp.role}
                      onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <input
                      type="text"
                      placeholder="Company Name"
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <input
                      type="text"
                      placeholder="Location (e.g. Remote / NYC)"
                      value={exp.location}
                      onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Start (e.g. Jan 2022)"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                      />
                      <input
                        type="text"
                        placeholder="End (e.g. Present)"
                        value={exp.endDate}
                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Enter key achievements (start with strong action verbs and metrics)..."
                    value={exp.bullets}
                    onChange={(e) => updateExperience(exp.id, 'bullets', e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs leading-relaxed border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addExperience}
              className="py-2 px-3 rounded-xl border border-dashed border-orange-300 dark:border-orange-800 hover:bg-orange-50 dark:hover:bg-orange-950/20 text-orange-600 text-xs font-semibold flex items-center justify-center gap-1.5 w-full transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Work Experience
            </button>
          </div>

          {/* Projects (Optional) */}
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600 flex items-center gap-1.5">
              <FolderGit2 className="w-3.5 h-3.5" />
              Projects (Optional)
            </h4>
            <div className="space-y-3">
              {resume.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-850/60 space-y-2"
                >
                  <div className="flex justify-between items-center gap-2">
                    <input
                      type="text"
                      placeholder="Project Name"
                      value={proj.name}
                      onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                      className="flex-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <button
                      type="button"
                      onClick={() => removeProject(proj.id)}
                      className="p-1 text-zinc-400 hover:text-red-500"
                      aria-label="Remove project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Tools / Tech Stack"
                      value={proj.techStack}
                      onChange={(e) => updateProject(proj.id, 'techStack', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <input
                      type="text"
                      placeholder="Project Link (Optional)"
                      value={proj.link}
                      onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Concise impact or outcome description..."
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addProject}
              className="py-2 px-3 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 hover:border-orange-400 text-zinc-600 dark:text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1.5 w-full transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Project
            </button>
          </div>

          {/* Education */}
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              Education
            </h4>
            <div className="space-y-3">
              {resume.education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-850/60 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      placeholder="Degree & Major (e.g. B.S. in Computer Science)"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      className="flex-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <button
                      type="button"
                      onClick={() => removeEducation(edu.id)}
                      className="p-1 text-zinc-400 hover:text-red-500"
                      aria-label="Remove education"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="University / School"
                      value={edu.school}
                      onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                      className="sm:col-span-1 px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <input
                      type="text"
                      placeholder="Location"
                      value={edu.location}
                      onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                    <input
                      type="text"
                      placeholder="Grad Date (e.g. May 2022)"
                      value={edu.graduationDate}
                      onChange={(e) => updateEducation(edu.id, 'graduationDate', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="GPA / Honors / Relevant Coursework (Optional)"
                    value={edu.details}
                    onChange={(e) => updateEducation(edu.id, 'details', e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg text-xs border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addEducation}
              className="py-2 px-3 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 hover:border-orange-400 text-zinc-600 dark:text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1.5 w-full transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Education
            </button>
          </div>

          {/* Skills & Certifications */}
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5" />
                Skills (ATS Keyword Section)
              </h4>
              <textarea
                rows={3}
                placeholder="Group skills cleanly by category on separate lines..."
                value={resume.skills}
                onChange={(e) => updateField('skills', e.target.value)}
                className="w-full p-3 rounded-xl text-xs leading-relaxed border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                Certifications (Optional, 1 per line)
              </h4>
              <textarea
                rows={2}
                placeholder="e.g. AWS Certified Solutions Architect (2025)"
                value={resume.certifications}
                onChange={(e) => updateField('certifications', e.target.value)}
                className="w-full p-3 rounded-xl text-xs leading-relaxed border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
            </div>
          </div>
        </div>

        {/* Live Single-Column ATS Resume Paper Preview */}
        <div className={`lg:col-span-6 lg:sticky lg:top-20 ${mobileTab === 'edit' ? 'hidden lg:block' : ''}`}>
          <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-500">
            <span>Single-Column Selectable ATS Preview ({paperFormat.toUpperCase()})</span>
            <span>Auto-saved locally</span>
          </div>

          <div
            className={`w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white text-zinc-900 shadow-lg p-6 sm:p-8 space-y-4 text-[12px] leading-[1.45] ${
              fontStyle === 'times' ? 'font-serif' : 'font-sans'
            }`}
          >
            {/* Header */}
            <div className="text-center space-y-1 pb-1">
              <h2
                className={`text-xl font-bold tracking-tight ${
                  accentMode === 'slate' ? 'text-blue-900' : 'text-zinc-950'
                }`}
              >
                {resume.fullName || 'Your Full Name'}
              </h2>
              {resume.headline && (
                <div className="text-[12.5px] font-medium text-zinc-600">{resume.headline}</div>
              )}
              {contactParts.length > 0 && (
                <div className="text-[11px] text-zinc-600 break-words">
                  {contactParts.join('  |  ')}
                </div>
              )}
            </div>

            {/* Summary */}
            {resume.summary.trim() && (
              <section className="space-y-1.5">
                <h3
                  className={`text-[11.5px] font-bold uppercase tracking-wider border-b pb-0.5 ${
                    accentMode === 'slate'
                      ? 'text-blue-900 border-blue-900'
                      : 'text-zinc-950 border-zinc-900'
                  }`}
                >
                  Professional Summary
                </h3>
                <p className="text-zinc-800 whitespace-pre-line">{resume.summary.trim()}</p>
              </section>
            )}

            {/* Work Experience */}
            {resume.experiences.some((e) => e.role.trim() || e.company.trim()) && (
              <section className="space-y-2.5">
                <h3
                  className={`text-[11.5px] font-bold uppercase tracking-wider border-b pb-0.5 ${
                    accentMode === 'slate'
                      ? 'text-blue-900 border-blue-900'
                      : 'text-zinc-950 border-zinc-900'
                  }`}
                >
                  Work Experience
                </h3>
                {resume.experiences
                  .filter((e) => e.role.trim() || e.company.trim())
                  .map((exp) => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex flex-wrap justify-between gap-2 items-baseline">
                        <span className="font-bold text-zinc-950">{exp.role || 'Role'}</span>
                        <span className="text-[11px] text-zinc-600">
                          {[exp.startDate, exp.endDate].filter(Boolean).join(' - ')}
                        </span>
                      </div>
                      {(exp.company || exp.location) && (
                        <div className="text-[11.5px] italic text-zinc-600">
                          {[exp.company, exp.location].filter(Boolean).join(' - ')}
                        </div>
                      )}
                      {parseBulletLines(exp.bullets).length > 0 && (
                        <ul className="list-disc pl-4 space-y-0.5 text-zinc-800">
                          {parseBulletLines(exp.bullets).map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
              </section>
            )}

            {/* Projects */}
            {resume.projects.some((p) => p.name.trim() || p.description.trim()) && (
              <section className="space-y-2">
                <h3
                  className={`text-[11.5px] font-bold uppercase tracking-wider border-b pb-0.5 ${
                    accentMode === 'slate'
                      ? 'text-blue-900 border-blue-900'
                      : 'text-zinc-950 border-zinc-900'
                  }`}
                >
                  Projects
                </h3>
                {resume.projects
                  .filter((p) => p.name.trim() || p.description.trim())
                  .map((proj) => (
                    <div key={proj.id} className="space-y-0.5">
                      <div className="flex flex-wrap justify-between gap-2 items-baseline">
                        <span className="font-bold text-zinc-950">
                          {proj.name}
                          {proj.techStack ? ` (${proj.techStack})` : ''}
                        </span>
                        {proj.link && <span className="text-[11px] text-zinc-600">{proj.link}</span>}
                      </div>
                      {proj.description && <p className="text-zinc-800">{proj.description}</p>}
                    </div>
                  ))}
              </section>
            )}

            {/* Education */}
            {resume.education.some((e) => e.degree.trim() || e.school.trim()) && (
              <section className="space-y-2">
                <h3
                  className={`text-[11.5px] font-bold uppercase tracking-wider border-b pb-0.5 ${
                    accentMode === 'slate'
                      ? 'text-blue-900 border-blue-900'
                      : 'text-zinc-950 border-zinc-900'
                  }`}
                >
                  Education
                </h3>
                {resume.education
                  .filter((e) => e.degree.trim() || e.school.trim())
                  .map((edu) => (
                    <div key={edu.id} className="space-y-0.5">
                      <div className="flex flex-wrap justify-between gap-2 items-baseline">
                        <span className="font-bold text-zinc-950">{edu.degree}</span>
                        {edu.graduationDate && (
                          <span className="text-[11px] text-zinc-600">{edu.graduationDate}</span>
                        )}
                      </div>
                      {(edu.school || edu.location) && (
                        <div className="text-[11.5px] italic text-zinc-600">
                          {[edu.school, edu.location].filter(Boolean).join(' - ')}
                        </div>
                      )}
                      {edu.details && <p className="text-[11.5px] text-zinc-700">{edu.details}</p>}
                    </div>
                  ))}
              </section>
            )}

            {/* Skills */}
            {resume.skills.trim() && (
              <section className="space-y-1">
                <h3
                  className={`text-[11.5px] font-bold uppercase tracking-wider border-b pb-0.5 ${
                    accentMode === 'slate'
                      ? 'text-blue-900 border-blue-900'
                      : 'text-zinc-950 border-zinc-900'
                  }`}
                >
                  Skills
                </h3>
                <div className="space-y-0.5 text-zinc-800">
                  {resume.skills
                    .split(/\r?\n/)
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {parseBulletLines(resume.certifications).length > 0 && (
              <section className="space-y-1">
                <h3
                  className={`text-[11.5px] font-bold uppercase tracking-wider border-b pb-0.5 ${
                    accentMode === 'slate'
                      ? 'text-blue-900 border-blue-900'
                      : 'text-zinc-950 border-zinc-900'
                  }`}
                >
                  Certifications
                </h3>
                <ul className="list-disc pl-4 space-y-0.5 text-zinc-800">
                  {parseBulletLines(resume.certifications).map((cert, i) => (
                    <li key={i}>{cert}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
