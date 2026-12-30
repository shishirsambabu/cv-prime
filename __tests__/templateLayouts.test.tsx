import { render } from '@testing-library/react';
import { templateMap } from '@/components/templates';
import type { TemplateId } from '@/types/cv.types';
import { sampleCVData } from '@/lib/sampleCV';

// Marketing copy names these as the single-column templates. If a layout
// changes, update the copy (search for "single-column") as well as this list.
const SINGLE_COLUMN = ['academic', 'classic'];

describe('template layouts', () => {
  it('only Classic and Academic are single-column', () => {
    const singleColumn = (Object.keys(templateMap) as TemplateId[]).filter((id) => {
      const Template = templateMap[id];
      const { container, unmount } = render(<Template data={sampleCVData} />);
      const hasColumns = container.querySelector('[class*="grid-cols-"]') !== null;
      unmount();
      return !hasColumns;
    });

    expect(singleColumn.sort()).toEqual(SINGLE_COLUMN);
  });

  it('keeps the name as an h1 in a real CV', () => {
    const Template = templateMap.classic;
    const { container } = render(<Template data={sampleCVData} forExport />);

    expect(container.querySelector('h1')).toHaveTextContent(sampleCVData.personal.name);
  });
});
