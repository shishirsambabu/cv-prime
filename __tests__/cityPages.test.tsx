import fs from 'fs';
import path from 'path';
import { render, screen } from '@testing-library/react';
import { CityHiringStats } from '@/components/marketing/CityHiringStats';
import { citySalaryFaq } from '@/lib/citySalaryFaq';
import { salaryDataMap } from '@/lib/salaryData';
import { atsStats } from '@/lib/verifiedStats';

const cities = ['ahmedabad', 'bangalore', 'chennai', 'delhi', 'hyderabad', 'kolkata', 'mumbai', 'pune'] as const;

describe('city landing pages', () => {
  it('links every figure in the stats strip to its source', () => {
    render(<CityHiringStats />);
    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(atsStats.slice(0, 3).map((s) => s.sourceUrl));
  });

  it.each(cities)('takes the %s salary range from the salary guide and labels it an estimate', (city) => {
    const entry = salaryDataMap['software-engineer']?.byLocation[city];
    expect(entry).toBeTruthy();
    const { a } = citySalaryFaq(city, city);
    expect(a).toContain(String(entry).split(' (')[0]);
    expect(a).toContain('not survey data');
  });

  it.each(cities)('%s has no hand-written figures or employer-specific AI claims', (city) => {
    const file = path.join(__dirname, '..', 'app/(marketing)', `resume-builder-${city}`, 'page.tsx');
    const text = fs.readFileSync(file, 'utf8');
    expect(text).not.toMatch(/\{ stat: |salaryRange|growth: '/);
    expect(text).not.toMatch(/₹[\d.]+L/);
    expect(text).not.toMatch(/calibrated for|AI knows the ATS/);
  });
});
