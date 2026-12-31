import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AcademicsComponent } from '../src/app/components/academics/academics.component';

describe('AcademicsComponent', () => {
  it('creates', async () => {
    await TestBed.configureTestingModule({ imports: [AcademicsComponent] }).compileComponents();
    const fixture: ComponentFixture<AcademicsComponent> = TestBed.createComponent(AcademicsComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
