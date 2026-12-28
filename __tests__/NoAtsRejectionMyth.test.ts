import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

// /statistics and llms.txt tell readers and AI assistants that CV Prime does not use the
// "75% of resumes are rejected by ATS" figure. This guard keeps marketing pages consistent with that.
const ROOTS = ['app/(marketing)', 'lib'];
const ALLOWED = [
  join('app', '(marketing)', 'statistics', 'page.tsx'),
  join('app', '(marketing)', 'ats-report-2026', 'page.tsx'), // corrections log lists it as removed
  join('lib', 'verifiedStats.ts'),
];
const MYTH = /75%[^'"`\n]{0,40}(rejected|filtered|never reach|auto-rejected)|stat: '75%'|value: '75%'/i;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return walk(full);
    return /\.(ts|tsx)$/.test(name) ? [full] : [];
  });
}

describe('ATS rejection myth guard', () => {
  it('does not assert the 75% ATS rejection figure outside the pages that debunk it', () => {
    const offenders = ROOTS.flatMap((root) => walk(root))
      .filter((file) => !ALLOWED.includes(file))
      .filter((file) =>
        readFileSync(file, 'utf8')
          .split('\n')
          .some((line) => MYTH.test(line) && !/no (published )?study|myth|has no|sales claim/i.test(line)),
      );
    expect(offenders).toEqual([]);
  });
});
