import { WorkExperienceList } from '../src/app/models/work-experience-list';
import { WorkExperience } from '../src/app/models/work-experience';

describe('WorkExperienceList', () => {
  it('creates an empty list', () => {
    const list = new WorkExperienceList();
    expect(list).toBeTruthy();
    expect(list.Experiences).toEqual([]);
  });

  it('accepts work experience entries', () => {
    const list = new WorkExperienceList();
    const experience = new WorkExperience();
    experience.CompanyName = 'Acme';
    list.Experiences.push(experience);
    expect(list.Experiences.length).toBe(1);
    expect(list.Experiences[0].CompanyName).toBe('Acme');
  });
});
