import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ExperienceComponent } from '../src/app/components/experience/experience.component';
import { WorkExperienceService } from '../src/app/services/work-experience.service';
import { WorkExperienceList } from '../src/app/models/work-experience-list';

describe('ExperienceComponent', () => {
  let fixture: ComponentFixture<ExperienceComponent>;
  let component: ExperienceComponent;
  let service: jasmine.SpyObj<WorkExperienceService>;

  beforeEach(async () => {
    service = jasmine.createSpyObj<WorkExperienceService>('WorkExperienceService', ['getExperienceList']);
    service.getExperienceList.and.returnValue(of(new WorkExperienceList()));
    await TestBed.configureTestingModule({
      imports: [ExperienceComponent],
      providers: [{ provide: WorkExperienceService, useValue: service }]
    }).compileComponents();
    fixture = TestBed.createComponent(ExperienceComponent);
    component = fixture.componentInstance;
  });

  it('creates with an empty experience list', () => {
    expect(component).toBeTruthy();
    expect(component.experienceList.Experiences).toEqual([]);
  });

  it('fetches and assigns the experience list', () => {
    const list = new WorkExperienceList();
    list.Experiences = [{
      CompanyName: 'Acme', StartYear: 2022, EndYear: 2024,
      Designation: 'Engineer', Duration: '2 years',
      TechnologyStack: ['Angular'], Responsibilities: ['Build features']
    }];
    service.getExperienceList.and.returnValue(of(list));
    component.ngOnInit();
    expect(service.getExperienceList).toHaveBeenCalled();
    expect(component.experienceList).toBe(list);
  });

  it('renders one card for each experience', () => {
    const list = new WorkExperienceList();
    list.Experiences = [
      { CompanyName: 'A', StartYear: 2020, EndYear: 2021, Designation: 'Dev', Duration: '1 year', TechnologyStack: [], Responsibilities: [] },
      { CompanyName: 'B', StartYear: 2021, EndYear: 2023, Designation: 'Lead', Duration: '2 years', TechnologyStack: [], Responsibilities: [] }
    ];
    service.getExperienceList.and.returnValue(of(list));
    component.ngOnInit();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-experience-card').length).toBe(2);
  });
});
