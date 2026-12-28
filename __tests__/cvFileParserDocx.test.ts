/** @jest-environment node */
import fs from 'node:fs';
import path from 'node:path';
import { extractCVTextFromFile } from '../lib/cvFileParser';

const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

// Runs the real mammoth parser (other suites mock it), so a dependency bump
// that breaks DOCX CV import fails here instead of in production.
describe('DOCX CV import', () => {
  it('extracts the text of a real .docx file', async () => {
    const bytes = fs.readFileSync(
      path.join(path.dirname(require.resolve('mammoth/package.json')), 'test/test-data/single-paragraph.docx'),
    );
    const file = {
      name: 'resume.docx',
      type: DOCX_MIME,
      size: bytes.length,
      arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
    } as unknown as File;

    await expect(extractCVTextFromFile(file)).resolves.toBe('Walking on imported air');
  });
});
