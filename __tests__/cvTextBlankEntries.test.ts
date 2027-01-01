import {
  createDefaultCVData,
  createEmptyEducation,
  createEmptyExperience,
  createEmptyProject,
} from '@/lib/cv';
import { cvDataToPlainText } from '@/lib/cvText';

describe('CV text sent to the AI', () => {
  it('leaves out entries that were added but never filled in', () => {
    const text = cvDataToPlainText({
      ...createDefaultCVData(),
      experience: [createEmptyExperience()],
      education: [createEmptyEducation()],
      projects: [createEmptyProject()],
    });
    expect(text).not.toMatch(/Experience|Role|Company|Education|Degree|Project/);
  });

  it('does not invent a company or role for a half-filled entry', () => {
    const text = cvDataToPlainText({
      ...createDefaultCVData(),
      experience: [
        { ...createEmptyExperience(), role: 'Engineer' },
        { ...createEmptyExperience(), company: 'Acme', bullets: ['Cut costs'] },
        { ...createEmptyExperience(), role: 'Lead', company: 'Nova' },
      ],
      education: [{ ...createEmptyEducation(), field: 'Physics' }],
    });
    expect(text).toContain('Experience\n\nEngineer\n\nAcme\n- Cut costs\n\nLead at Nova');
    expect(text).toContain('Education\n\nPhysics');
  });
});
