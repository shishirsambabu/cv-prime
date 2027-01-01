import { stripBulletGlyph } from '@/lib/bulletInput';
import type { CVData } from '@/types/cv.types';

function cleanText(value: string): string {
  return value.trim();
}

function line(label: string, value: string): string | null {
  const cleaned = cleanText(value);
  return cleaned ? `${label}: ${cleaned}` : null;
}

function hasAnyText(values: string[]): boolean {
  return values.some((value) => cleanText(value) !== '');
}

export function cvDataToPlainText(data: CVData): string {
  // "Add" creates an entry before anything is typed into it. Sent as-is, the
  // AI was told the candidate had worked as "Role at Company".
  const experience = data.experience.filter((item) =>
    hasAnyText([
      item.role,
      item.company,
      item.startDate,
      item.endDate,
      ...item.bullets.map(stripBulletGlyph),
    ])
  );
  const education = data.education.filter((item) =>
    hasAnyText([
      item.degree,
      item.institution,
      item.field,
      item.startDate,
      item.endDate,
      item.gpa ?? '',
    ])
  );
  const projects = data.projects.filter((item) =>
    hasAnyText([item.name, item.description, item.url ?? '', ...item.tech])
  );
  const sections: string[] = [];

  sections.push(
    [
      'Personal',
      line('Name', data.personal.name),
      line('Title', data.personal.title),
      line('Email', data.personal.email),
      line('Phone', data.personal.phone),
      line('Location', data.personal.location),
      line('LinkedIn', data.personal.linkedin),
      line('Website', data.personal.website),
      line('Summary', data.personal.summary),
    ]
      .filter(Boolean)
      .join('\n')
  );

  if (experience.length > 0) {
    sections.push(
      [
        'Experience',
        ...experience.map((item) =>
          [
            [item.role, item.company].filter(cleanText).join(' at ') || 'Untitled role',
            line('Dates', [item.startDate, item.current ? 'Present' : item.endDate].filter(Boolean).join(' - ')),
            ...item.bullets.map(stripBulletGlyph).filter(Boolean).map((bullet) => `- ${bullet}`),
          ]
            .filter(Boolean)
            .join('\n')
        ),
      ].join('\n\n')
    );
  }

  if (education.length > 0) {
    sections.push(
      [
        'Education',
        ...education.map((item) =>
          [
            [item.degree, item.field].filter(cleanText).join(', ') || 'Untitled course',
            line('Institution', item.institution),
            line('Dates', [item.startDate, item.endDate].filter(Boolean).join(' - ')),
            line('GPA', item.gpa),
          ]
            .filter(Boolean)
            .join('\n')
        ),
      ].join('\n\n')
    );
  }

  sections.push(
    [
      'Skills',
      line('Technical', data.skills.technical.filter(cleanText).join(', ')),
      line('Soft', data.skills.soft.filter(cleanText).join(', ')),
      line('Languages', data.skills.languages.filter(cleanText).join(', ')),
    ]
      .filter(Boolean)
      .join('\n')
  );

  if (projects.length > 0) {
    sections.push(
      [
        'Projects',
        ...projects.map((project) =>
          [
            project.name || 'Project',
            line('Description', project.description),
            line('Tech', project.tech.filter(cleanText).join(', ')),
            line('URL', project.url),
          ]
            .filter(Boolean)
            .join('\n')
        ),
      ].join('\n\n')
    );
  }

  if (data.certifications.some(cleanText)) {
    sections.push(`Certifications\n${data.certifications.filter(cleanText).join('\n')}`);
  }

  if (data.awards.some(cleanText)) {
    sections.push(`Awards\n${data.awards.filter(cleanText).join('\n')}`);
  }

  return sections.filter(cleanText).join('\n\n');
}
