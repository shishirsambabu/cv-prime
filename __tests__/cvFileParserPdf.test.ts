/** @jest-environment node */
import { extractCVTextFromFile } from '../lib/cvFileParser';

// Same contract as the real package (which jest's VM cannot load): with
// mergePages it also collapses every line break into a space. An uploaded CV
// then arrived as one long paragraph. The real parser is covered by
// e2e/ai-tool-input.mjs.
const PAGES = ['Asha Rao\nExperience\nCut API latency by 40%\nLed a team of 5', 'Skills\nJava, SQL'];
jest.mock('unpdf', () => ({
  getDocumentProxy: async () => ({}),
  extractText: async (_pdf: unknown, { mergePages = false }: { mergePages?: boolean } = {}) => ({
    totalPages: PAGES.length,
    text: mergePages ? PAGES.join('\n').replace(/\s+/g, ' ') : PAGES,
  }),
}));

describe('PDF CV import', () => {
  it('keeps headings and bullets on their own lines, across pages', async () => {
    const file = {
      name: 'resume.pdf',
      type: 'application/pdf',
      size: 10,
      arrayBuffer: async () => new ArrayBuffer(10),
    } as unknown as File;

    await expect(extractCVTextFromFile(file)).resolves.toBe(
      'Asha Rao\nExperience\nCut API latency by 40%\nLed a team of 5\nSkills\nJava, SQL'
    );
  });
});
