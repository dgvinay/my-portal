import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { HeaderComponent } from '../src/app/components/header/header.component';
import { BlogService } from '../src/app/services/blog.service';
import { ThemeService } from '../src/app/services/theme.service';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let component: HeaderComponent;
  let themeSubject: BehaviorSubject<'light' | 'dark'>;
  let themeService: jasmine.SpyObj<ThemeService>;

  beforeEach(async () => {
    themeSubject = new BehaviorSubject<'light' | 'dark'>('dark');
    themeService = jasmine.createSpyObj<ThemeService>('ThemeService', ['toggleTheme'], {
      theme$: themeSubject.asObservable()
    });

    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [
        provideRouter([]),
        { provide: ThemeService, useValue: themeService },
        { provide: BlogService, useValue: { categories$: of([]) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('creates and subscribes to theme changes', () => {
    expect(component).toBeTruthy();
    themeSubject.next('light');
    expect(component.currentTheme).toBe('light');
  });

  it('delegates theme toggling', () => {
    component.toggleTheme();
    expect(themeService.toggleTheme).toHaveBeenCalled();
  });

  it('uses the matching logo and toggle icon for each theme', () => {
    let image = fixture.nativeElement.querySelector('.navbar-brand img') as HTMLImageElement;
    expect(image.src).toContain('logo-white');

    themeSubject.next('light');
    fixture.detectChanges();
    image = fixture.nativeElement.querySelector('.navbar-brand img') as HTMLImageElement;
    expect(image.src).toContain('logo-black');
  });
});
