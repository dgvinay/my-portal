import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectsComponent } from '../src/app/components/projects/projects.component';

describe('ProjectsComponent', () => {
  it('creates', async () => {
    await TestBed.configureTestingModule({ imports: [ProjectsComponent] }).compileComponents();
    const fixture: ComponentFixture<ProjectsComponent> = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
