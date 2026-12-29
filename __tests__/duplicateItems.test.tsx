import { render } from '@testing-library/react';
import { templateMap } from '@/components/templates';
import { normalizeGeneratedCVResult } from '@/lib/aiGeneratedCV';
import { getDefaultCVData, sanitizeCVData } from '@/lib/cv';
import type { CVData, CVExperience } from '@/types/cv.types';

function job(id: string, company: string, bullet: string): CVExperience {
  return { id, company, role: 'Engineer', startDate: '', endDate: '', current: false, bullets: [bullet] };
}

function withSkills(technical: string[]): CVData {
  return { ...getDefaultCVData(), skills: { technical, soft: [], languages: [] } };
}

describe('live preview with a repeated skill', () => {
  // Chips were keyed by their text. "Java" listed twice (also the state passed
  // through while typing "Java, JavaScript") gave React two children with one
  // key, and editing an earlier skill then left a copy of the chip behind on
  // every keystroke.
  it('never leaves stale chips behind while an earlier skill is edited', () => {
    const Template = templateMap.classic;
    const { container, rerender } = render(<Template data={withSkills(['C', 'Java', 'Java'])} />);
    for (const first of ['C+', 'C++', 'C++1', 'C++17']) {
      rerender(<Template data={withSkills([first, 'Java', 'Java'])} />);
    }
    expect((container.textContent?.match(/Java/g) ?? []).length).toBe(2);
  });
});

describe('entries sharing an id', () => {
  // The AI CV generator is asked for an id per entry and may repeat one. The
  // AI rewrite and ATS fix find a job by id, so a repeated id sent one job's
  // bullets to another.
  it('are given distinct ids when AI output is saved', () => {
    const { cvData } = normalizeGeneratedCVResult({
      title: 'CV',
      score: 80,
      missingKeywords: [],
      presentKeywords: [],
      suggestions: [],
      cvData: {
        ...getDefaultCVData(),
        experience: [job('1', 'Paytm', 'A'), job(' 1', 'Swiggy', 'B'), job('', 'Zoho', 'C')],
      },
    });
    const ids = cvData.experience.map((item) => item.id);
    expect(new Set(ids).size).toBe(3);
    expect(ids[0]).toBe('1');
    expect(ids.every(Boolean)).toBe(true);
  });

  it('are given distinct ids when a stored CV is opened', () => {
    const { experience } = sanitizeCVData({
      experience: [job('1', 'Paytm', 'A'), job('1', 'Swiggy', 'B'), job('', 'Zoho', 'C')],
    });
    expect(new Set(experience.map((item) => item.id)).size).toBe(3);
    expect(experience[0]?.id).toBe('1');
    expect(experience.map((item) => item.company)).toEqual(['Paytm', 'Swiggy', 'Zoho']);
  });
});

describe('exported CV with an entry that was added but never filled in', () => {
  const blank: CVData = {
    ...getDefaultCVData(),
    experience: [{ ...job('e1', '', ''), role: '', current: true, bullets: [''] }],
    education: [{ id: 'd1', institution: '', degree: ' ', field: '', startDate: '', endDate: '', gpa: '' }],
    projects: [{ id: 'p1', name: '', description: '', tech: [], url: '' }],
  };

  it.each(Object.keys(templateMap) as Array<keyof typeof templateMap>)(
    '%s: prints no empty section heading',
    (id) => {
      const Template = templateMap[id];
      const { container } = render(<Template data={blank} forExport />);
      expect(Array.from(container.querySelectorAll('h2')).map((el) => el.textContent)).toEqual([]);
      expect(container.textContent).not.toContain('Present');
    }
  );

  it('keeps an entry with any content, and the editor preview keeps its hints', () => {
    const Template = templateMap.classic;
    const partial: CVData = {
      ...blank,
      projects: [...blank.projects, { id: 'p2', name: '', description: '', tech: ['Go'], url: '' }],
    };
    const exported = render(<Template data={partial} forExport />);
    expect(exported.container.querySelectorAll('h2')).toHaveLength(1);
    expect(exported.container.textContent).toContain('Go');
    exported.unmount();
    const preview = render(<Template data={blank} />);
    expect(preview.container.querySelectorAll('h2')).toHaveLength(3);
  });
});
