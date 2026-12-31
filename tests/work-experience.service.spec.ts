import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { WorkExperienceService } from '../src/app/services/work-experience.service';

describe('WorkExperienceService', () => {
  let service: WorkExperienceService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(WorkExperienceService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('creates the service', () => {
    expect(service).toBeTruthy();
  });

  it('loads and maps work experiences from the JSON asset', () => {
    const response = {
      experiences: [{
        companyName: 'Acme',
        designation: 'Engineer',
        duration: '2 years',
        startYear: 2022,
        endYear: 2024,
        technologyStack: ['Angular', 'TypeScript'],
        responsibilities: ['Build features']
      }]
    };
    let result: any;

    service.getExperienceList().subscribe(value => result = value);
    const request = http.expectOne('assets/data/work-experiences.json');
    expect(request.request.method).toBe('GET');
    request.flush(response);

    expect(result.Experiences.length).toBe(1);
    expect(result.Experiences[0].CompanyName).toBe('Acme');
    expect(result.Experiences[0].Designation).toBe('Engineer');
    expect(result.Experiences[0].TechnologyStack).toEqual(['Angular', 'TypeScript']);
  });

  it('maps an empty experience response', () => {
    let result: any;
    service.getExperienceList().subscribe(value => result = value);
    http.expectOne('assets/data/work-experiences.json').flush({ experiences: [] });
    expect(result.Experiences).toEqual([]);
  });
});
