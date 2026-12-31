import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HomeComponent } from '../src/app/components/home/home.component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;
  let component: HomeComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent, NoopAnimationsModule]
    }).compileComponents();
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
  });

  it('creates and initializes every social tooltip as hidden', () => {
    component.ngOnInit();
    expect(component).toBeTruthy();
    expect(component.follow_tooltip_state.get('github')).toBe('hidden');
    expect(component.follow_tooltip_state.get('linkedin')).toBe('hidden');
    expect(component.follow_tooltip_state.get('instagram')).toBe('hidden');
    expect(component.follow_tooltip_state.get('medium')).toBe('hidden');
  });

  it('toggles a tooltip from hidden to visible and back', () => {
    component.ngOnInit();
    component.toggleTooltip('github');
    expect(component.follow_tooltip_state.get('github')).toBe('visible');
    component.toggleTooltip('github');
    expect(component.follow_tooltip_state.get('github')).toBe('hidden');
  });

  it('handles an unknown tooltip name by hiding it', () => {
    component.ngOnInit();
    component.toggleTooltip('unknown');
    expect(component.follow_tooltip_state.get('unknown')).toBe('hidden');
  });
});
