import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AboutMeComponent } from '../src/app/components/about-me/about-me.component';

describe('AboutMeComponent', () => {
  it('creates', async () => {
    await TestBed.configureTestingModule({ imports: [AboutMeComponent] }).compileComponents();
    const fixture: ComponentFixture<AboutMeComponent> = TestBed.createComponent(AboutMeComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
