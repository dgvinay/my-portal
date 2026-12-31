import { WorkExperience } from '../src/app/models/work-experience';

describe('WorkExperience', () => {
  it('creates an instance with safe default values', () => {
    const experience = new WorkExperience();
    expect(experience).toBeTruthy();
    expect(experience.CompanyName).toBe('');
    expect(experience.StartYear).toBe(0);
    expect(experience.EndYear).toBe(0);
    expect(experience.Designation).toBe('');
    expect(experience.Duration).toBe('');
    expect(experience.TechnologyStack).toEqual([]);
    expect(experience.Responsibilities).toEqual([]);
  });
});
