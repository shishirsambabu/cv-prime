import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ProjectsSection } from '@/components/editor/sections/ProjectsSection';
import { SkillsSection } from '@/components/editor/sections/SkillsSection';
import { createDefaultCVData, createEmptyProject } from '@/lib/cv';
import { lineListToCsv } from '@/lib/pasteAsList';
import { useCVStore } from '@/store/cvStore';

function paste(input: HTMLElement, text: string): boolean {
  return fireEvent.paste(input, { clipboardData: { getData: () => text } });
}

describe('lineListToCsv', () => {
  it.each([
    ['Java\nPython\nSQL', 'Java, Python, SQL'],
    ['• Java\r\n\r\n• Python\r\n', 'Java, Python'],
    ['Java', null],
    ['Java\n', null],
    ['Java, Machine\nLearning, SQL', null],
  ])('%j becomes %j', (text, expected) => {
    expect(lineListToCsv(text)).toBe(expected);
  });
});

describe('pasting a list with one item per line', () => {
  beforeEach(() => {
    useCVStore.setState({ data: createDefaultCVData(), isDirty: false });
  });

  it.each([
    ['Technical skills', 'technical'],
    ['Soft skills', 'soft'],
    ['Languages', 'languages'],
  ] as const)('%s keeps the items separate', async (label, key) => {
    render(<SkillsSection />);
    paste(screen.getByLabelText(label), 'One thing\n• Two\nThree');
    await waitFor(() =>
      expect(useCVStore.getState().data.skills[key]).toEqual(['One thing', 'Two', 'Three'])
    );
  });

  it('project tech stack keeps the items separate', async () => {
    useCVStore.setState({
      data: { ...createDefaultCVData(), projects: [createEmptyProject()] },
    });
    render(<ProjectsSection />);
    paste(screen.getByLabelText('Tech stack'), 'React\nNode');
    await waitFor(() =>
      expect(useCVStore.getState().data.projects[0]?.tech).toEqual(['React', 'Node'])
    );
  });

  it('leaves any other paste to the browser', () => {
    render(<SkillsSection />);
    expect(paste(screen.getByLabelText('Technical skills'), 'Java, Python')).toBe(true);
  });
});
