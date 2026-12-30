import { PROFILE, ACHIEVEMENTS } from '../data/profile';
import { EDUCATION } from '../data/education';
import { EXPERIENCES } from '../data/experience';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';

/**
 * Generates a clean, standards-compliant PDF resume purely in client-side TypeScript
 * with zero external dependencies and triggers an immediate file download.
 */

function escapePdfText(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, '|')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function downloadResumePdf(): void {
  const pageWidth = 595.28; // A4 pt
  const pageHeight = 841.89;
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;

  const ops: string[] = [];
  let y = pageHeight - 48;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    font: 'F1' | 'F2' = 'F1',
    color: [number, number, number] = [0.1, 0.12, 0.16]
  ) => {
    ops.push(
      `${color[0].toFixed(2)} ${color[1].toFixed(2)} ${color[2].toFixed(2)} rg`,
      `BT /${font} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${yPos.toFixed(2)} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number, thickness = 0.7, color: [number, number, number] = [0.82, 0.85, 0.9]) => {
    ops.push(
      `${color[0].toFixed(2)} ${color[1].toFixed(2)} ${color[2].toFixed(2)} RG`,
      `${thickness} w`,
      `${marginX} ${yPos.toFixed(2)} m ${(marginX + contentWidth).toFixed(2)} ${yPos.toFixed(2)} l S`
    );
  };

  const sectionHeader = (title: string) => {
    y -= 10;
    drawText(title.toUpperCase(), marginX, y, 8.5, 'F2', [0.28, 0.48, 1.0]);
    y -= 4;
    drawRule(y, 0.6, [0.82, 0.85, 0.92]);
    y -= 13;
  };

  // Header
  drawText(PROFILE.fullName, marginX, y, 20, 'F2', [0.04, 0.05, 0.08]);
  y -= 15;
  drawText(
    'Data Science | Data Analytics | Artificial Intelligence | Machine Learning',
    marginX,
    y,
    9.5,
    'F1',
    [0.32, 0.36, 0.44]
  );
  y -= 13;
  drawText(
    `${PROFILE.email}   |   github.com/deeptalon   |   linkedin.com/in/deepak-prasad-gond`,
    marginX,
    y,
    8.5,
    'F1',
    [0.2, 0.24, 0.32]
  );
  y -= 8;
  drawRule(y, 1, [0.08, 0.1, 0.15]);
  y -= 8;

  // Objective
  sectionHeader('Profile');
  for (const line of wrapText(PROFILE.careerObjective, 96)) {
    drawText(line, marginX, y, 9, 'F1', [0.16, 0.18, 0.23]);
    y -= 12;
  }

  // Education
  sectionHeader('Education');
  for (const edu of EDUCATION) {
    drawText(edu.institution, marginX, y, 9.5, 'F2', [0.06, 0.08, 0.12]);
    const rightText = edu.period;
    drawText(rightText, marginX + contentWidth - rightText.length * 4.3, y, 8.2, 'F1', [0.35, 0.38, 0.45]);
    y -= 11.5;
    drawText(`${edu.degree}  (${edu.scoreLabel}: ${edu.scoreValue})`, marginX, y, 8.7, 'F1', [0.22, 0.25, 0.32]);
    y -= 13;
  }

  // Experience
  sectionHeader('Experience & Research');
  for (const exp of EXPERIENCES) {
    const titleLine = exp.department
      ? `${exp.role} — ${exp.organization}, ${exp.department}`
      : `${exp.role} — ${exp.organization}`;
    drawText(titleLine, marginX, y, 9.3, 'F2', [0.06, 0.08, 0.12]);
    y -= 11;
    drawText(`${exp.period}  |  ${exp.location}`, marginX, y, 8.2, 'F1', [0.36, 0.4, 0.48]);
    y -= 11.5;
    for (const line of wrapText(exp.summary, 98)) {
      drawText(line, marginX, y, 8.6, 'F1', [0.18, 0.2, 0.26]);
      y -= 11;
    }
    if (exp.technologies.length > 0 && exp.id !== 'isro-sac') {
      drawText(`Technologies: ${exp.technologies.join(', ')}`, marginX, y, 8.2, 'F1', [0.32, 0.36, 0.44]);
      y -= 11;
    }
    y -= 4;
  }

  // Projects (Top 6 concise entries to stay cleanly on 1 A4 page)
  sectionHeader('Selected Projects');
  for (const proj of PROJECTS.slice(0, 6)) {
    drawText(`${proj.title} — ${proj.subtitle}`, marginX, y, 9.0, 'F2', [0.06, 0.08, 0.12]);
    y -= 10.5;
    const summaryText = proj.datasetNote
      ? `${proj.shortDescription} (${proj.datasetNote}).`
      : proj.shortDescription;
    for (const line of wrapText(summaryText, 102)) {
      drawText(line, marginX, y, 8.3, 'F1', [0.18, 0.2, 0.26]);
      y -= 10.5;
    }
    y -= 3;
  }

  // Technical Skills
  sectionHeader('Technical Skills');
  for (const cat of SKILL_CATEGORIES) {
    const line = `${cat.title}: ${cat.skills.join(', ')}`;
    const wrapped = wrapText(line, 102);
    wrapped.forEach((wLine, idx) => {
      drawText(wLine, marginX, y, 8.4, idx === 0 ? 'F1' : 'F1', [0.16, 0.18, 0.23]);
      y -= 10.8;
    });
  }

  // Achievements
  sectionHeader('Milestones & Recognition');
  const achSummary = ACHIEVEMENTS.slice(0, 2)
    .map((a) => `${a.title} (${a.organization}, ${a.period})`)
    .join('  |  ');
  for (const line of wrapText(achSummary, 102)) {
    drawText(line, marginX, y, 8.4, 'F1', [0.18, 0.2, 0.26]);
    y -= 11;
  }

  // Footer
  drawText(
    `Updated ${PROFILE.resumeUpdated} — Generated from Deepak Prasad Gond portfolio`,
    marginX,
    28,
    7.5,
    'F1',
    [0.5, 0.53, 0.6]
  );

  const streamContent = ops.join('\n');
  const encoder = new TextEncoder();

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${encoder.encode(streamContent).length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }
  const xrefStart = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Deepak_Prasad_Gond_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
