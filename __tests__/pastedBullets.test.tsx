import { render, screen, within } from '@testing-library/react';
import { templateMap } from '@/components/templates';
import { stripBulletGlyph } from '@/lib/bulletInput';
import { createDefaultCVData, createEmptyExperience } from '@/lib/cv';
import { cvDataToPlainText } from '@/lib/cvText';
import type { CVData } from '@/types/cv.types';

function cvWithPastedBullets(): CVData {
  return {
    ...createDefaultCVData(),
    experience: [
      {
        ...createEmptyExperience(),
        role: 'Engineer',
        company: 'Acme',
        bullets: ['• Led a team', '\uf0b7 Cut costs', '- Shipped it', '•', '-5% churn'],
      },
    ],
    certifications: ['● AWS Architect'],
  };
}

describe('bullets pasted with their own glyph', () => {
  it.each([
    ['•\tLed a team', 'Led a team'],
    ['• • Led', 'Led'],
    ['– Led', 'Led'],
    ['-5% churn', '-5% churn'],
    ['1. First', '1. First'],
    ['40% fewer tickets', '40% fewer tickets'],
    ['Led R&D - India', 'Led R&D - India'],
    ['**', '**'],
  ])('%j becomes %j', (input, expected) => {
    expect(stripBulletGlyph(input)).toBe(expected);
  });

  it.each(Object.entries(templateMap))('%s prints one bullet per line', (_id, Template) => {
    render(<Template data={cvWithPastedBullets()} forExport />);
    const items = screen.getAllByRole('list').flatMap((list) =>
      within(list).getAllByRole('listitem').map((item) => item.textContent)
    );
    expect(items.sort()).toEqual(
      ['Led a team', 'Cut costs', 'Shipped it', '-5% churn', 'AWS Architect'].sort()
    );
  });

  it('the text sent for ATS scoring has one marker per bullet', () => {
    const text = cvDataToPlainText(cvWithPastedBullets());
    expect(text).toContain('\n- Led a team\n- Cut costs\n- Shipped it\n- -5% churn');
  });
});
