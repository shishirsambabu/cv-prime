import fs from 'fs';
import path from 'path';

// Claims removed because no primary source could be found. Sourced figures live in lib/verifiedStats.ts.
const BANNED: RegExp[] = [
  /40[–-]60% improvement in callback/i,
  /\d+% of (applicants|applications for the same role)/i,
  /top \d+% of applicants/i,
  /frequency: '\d+% of resumes'/i,
  /recruiters (typically )?spend (an average of )?6 seconds/i,
  /\d+% of your resume(\\?'|&apos;)s weight/i,
  /\d+x more (effective|profile views)/i,
  /triple your recruiter/i,
  /\d+[x×] (more|higher) (callback|interview|connection|views)/i,
  /stat: '\d+[x×]'|value: '\d+[x×]'/i,
  /(more|higher) (likely to get a callback|callback rate|offer rates)/i,
  /\d+% of (indian (job|linkedin)|ATS systems|engineering freshers|rejected resumes)/i,
  /pass ATS screening at \d+%/i,
  /demand up \d+%/i,
  /\d+% higher ATS score/i,
  // Pay premiums, e.g. "30–50% more than", "adds 15–25%", "3–5x Indian salaries".
  /\d+[–-]\d+(%|x|×)\+? (salary )?(more than|premiums?|higher (salar|compensation)|above|lower than|less than|headroom|pay cut|Indian|hikes?)/i,
  // Invented social proof: user counts, ratings and customer quotes without evidence.
  /(trusted by|used by|join) (over )?(thousands|\d+,\d{3}\+) (of )?(indian )?(job seekers|students|professionals)/i,
  /used by professionals at/i,
  /4\.8(<\/span>)?\/5|Member rating/i,
  /what (indian )?job seekers say/i,
  /const testimonial/i,
  // City pages: company counts, average salaries and employer-specific ATS calibration without a source.
  /stat: '[\d,]+\+', label: '[^']*(companies|firms|startups)/i,
  /label: 'average [^']*salary/i,
  /calibrated for the (ATS|resume) formats[^<]* used by these/i,
  /\d+\+ IT-specific keywords/i,
  /(commands?|adds|pays?|earns?|salary offers by) (an? )?\+?\d+[–-]\d+(%|x|×)/i,
];

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

describe('unsupported marketing claims', () => {
  it('does not reintroduce statistics that have no traceable source', () => {
    const root = path.join(__dirname, '..');
    // These files quote debunked claims in order to correct them.
    const debunking = ['lib/verifiedStats.ts', 'app/(marketing)/ats-report-2026/page.tsx'];
    const hits = ['app/(marketing)', 'lib', 'components']
      .flatMap((dir) => sourceFiles(path.join(root, dir)))
      .concat(['public/llms.txt', 'public/llm.txt'].map((file) => path.join(root, file)))
      .filter((file) => !debunking.includes(path.relative(root, file)))
      .flatMap((file) => {
        const text = fs.readFileSync(file, 'utf8');
        return BANNED.filter((re) => re.test(text)).map((re) => `${path.relative(root, file)}: ${re}`);
      });
    expect(hits).toEqual([]);
  });
});
