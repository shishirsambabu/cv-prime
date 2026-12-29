import { salaryDataMap, type SalaryData } from '@/lib/salaryData';

/**
 * Software engineer salary FAQ for the city landing pages. The range comes from the salary guide so the
 * two never disagree, and is labelled as an estimate because no published survey backs it.
 */
export function citySalaryFaq(cityName: string, key: keyof SalaryData['byLocation']): { q: string; a: string } {
  const entry = salaryDataMap['software-engineer']?.byLocation[key];
  const range = entry?.split(' (')[0];
  const lead = range
    ? `CV Prime's salary guide puts software engineers in ${cityName} at roughly ${range} a year (CTC) across all experience levels. This is an indicative editorial estimate, not survey data.`
    : `CV Prime does not publish a ${cityName}-specific range for software engineers; the salary guide gives indicative India-wide ranges by experience level.`;
  return {
    q: `What salary can a software engineer expect in ${cityName}?`,
    a: `${lead} Actual offers depend on experience, skills, the type of employer, and how much of the CTC is fixed. Before negotiating, check current openings and recent offers at the specific company.`,
  };
}
