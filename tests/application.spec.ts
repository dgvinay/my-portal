import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PLATFORM_ID } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ActivatedRoute, Params, provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { AppComponent } from '../src/app/app.component';
import { routes } from '../src/app/app.routes';
import { AboutMeComponent } from '../src/app/components/about-me/about-me.component';
import { AcademicsComponent } from '../src/app/components/academics/academics.component';
import { BlogComponent } from '../src/app/components/blog/blog.component';
import { BlogCardComponent } from '../src/app/components/blog-card/blog-card.component';
import { ExperienceCardComponent } from '../src/app/components/experience-card/experience-card.component';
import { ExperienceComponent } from '../src/app/components/experience/experience.component';
import { HeaderComponent } from '../src/app/components/header/header.component';
import { HomeComponent } from '../src/app/components/home/home.component';
import { ProjectsComponent } from '../src/app/components/projects/projects.component';
import { RecognitionsComponent } from '../src/app/components/recognitions/recognitions.component';
import { Blog } from '../src/app/interfaces/blog';
import { IWorkExperienceList } from '../src/app/interfaces/work-experience-list.array';
import { WorkExperience } from '../src/app/models/work-experience';
import { WorkExperienceList } from '../src/app/models/work-experience-list';
import { ThemeService } from '../src/app/services/theme.service';
import { BlogService } from '../src/app/services/blog.service';
import { WorkExperienceService } from '../src/app/services/work-experience.service';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        { provide: BlogService, useValue: { categories$: of([]) } }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('uses the dvinay.in title and renders its header and router outlet', () => {
    expect(component.title).toBe('dvinay.in');
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-header')).not.toBeNull();
    expect(element.querySelector('router-outlet')).not.toBeNull();
  });
});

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

  it('tracks theme changes and chooses the matching logo', () => {
    expect(component.currentTheme).toBe('dark');
    let image = fixture.nativeElement.querySelector('.navbar-brand img') as HTMLImageElement;
    expect(image.src).toContain('logo-white');

    themeSubject.next('light');
    fixture.detectChanges();
    expect(component.currentTheme).toBe('light');
    image = fixture.nativeElement.querySelector('.navbar-brand img') as HTMLImageElement;
    expect(image.src).toContain('logo-black');
  });

  it('delegates theme toggling to the theme service', () => {
    component.toggleTheme();
    expect(themeService.toggleTheme).toHaveBeenCalled();
  });

  it('routes the All Blogs menu item to the unfiltered blog page', () => {
    const allBlogsLink = fixture.nativeElement.querySelector('.dropdown-item[href="/blog"]') as HTMLAnchorElement;
    expect(allBlogsLink).toBeTruthy();
    expect(allBlogsLink.textContent?.trim()).toBe('All Blogs');
  });
});

describe('BlogComponent', () => {
  let fixture: ComponentFixture<BlogComponent>;
  let blogService: jasmine.SpyObj<BlogService>;
  let categoriesSubject: BehaviorSubject<string[]>;
  let routeParams: BehaviorSubject<Params>;

  const blogs: Blog[] = [
    { id: 1, category: '.NET', title: 'Dotnet one', description: 'First post', link: 'https://example.com/1' },
    { id: 2, category: '.NET', title: 'Dotnet two', description: 'Second post', link: 'https://example.com/2' },
    { id: 3, category: 'AWS', title: 'Cloud post', description: 'Third post', link: 'https://example.com/3' }
  ];

  beforeEach(async () => {
    categoriesSubject = new BehaviorSubject<string[]>(['.NET', 'AWS']);
    routeParams = new BehaviorSubject<Params>({});
    blogService = jasmine.createSpyObj<BlogService>('BlogService', ['getBlogs', 'getBlogsByCategory'], {
      categories$: categoriesSubject.asObservable()
    });
    blogService.getBlogs.and.returnValue({ blogs });
    blogService.getBlogsByCategory.and.callFake(category => blogs.filter(blog => blog.category === category));

    await TestBed.configureTestingModule({
      imports: [BlogComponent],
      providers: [
        { provide: BlogService, useValue: blogService },
        { provide: ActivatedRoute, useValue: { params: routeParams.asObservable() } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BlogComponent);
    fixture.detectChanges();
  });

  it('shows all posts and marks All Blogs selected when the route has no category', () => {
    expect(blogService.getBlogs).toHaveBeenCalled();
    expect(fixture.nativeElement.querySelectorAll('app-blog-card').length).toBe(3);

    const buttons = fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    const allBlogsButton = Array.from(buttons)
      .find(button => button.textContent?.trim() === 'All Blogs') as HTMLButtonElement;
    expect(allBlogsButton.classList).toContain('active');
  });

  it('shows every post when switching from a category route to the all route', () => {
    routeParams.next({ category: '.NET' });
    fixture.detectChanges();
    expect(blogService.getBlogsByCategory).toHaveBeenCalledWith('.NET');
    expect(fixture.nativeElement.querySelectorAll('app-blog-card').length).toBe(2);

    routeParams.next({});
    fixture.detectChanges();
    expect(blogService.getBlogs).toHaveBeenCalledTimes(2);
    expect(fixture.nativeElement.querySelectorAll('app-blog-card').length).toBe(3);
  });

  it('selects All Blogs when the route params change to the all route', () => {
    routeParams.next({ category: '.NET' });
    fixture.detectChanges();
    let buttons = fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    let allBlogsButton = Array.from(buttons)
      .find(button => button.textContent?.trim() === 'All Blogs') as HTMLButtonElement;
    expect(allBlogsButton.classList).not.toContain('active');

    routeParams.next({});
    fixture.detectChanges();
    buttons = fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    allBlogsButton = Array.from(buttons)
      .find(button => button.textContent?.trim() === 'All Blogs') as HTMLButtonElement;
    expect(allBlogsButton.classList).toContain('active');
  });

  it('returns to all posts when the All Blogs filter is clicked', () => {
    const buttons = fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    const categoryButton = Array.from(buttons)
      .find(button => button.textContent?.trim() === '.NET') as HTMLButtonElement;
    categoryButton.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-blog-card').length).toBe(2);

    const allBlogsButton = Array.from(buttons)
      .find(button => button.textContent?.trim() === 'All Blogs') as HTMLButtonElement;
    allBlogsButton.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-blog-card').length).toBe(3);
  });
});

describe('BlogService', () => {
  let httpController: HttpTestingController;
  let service: BlogService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [BlogService]
    });
    httpController = TestBed.inject(HttpTestingController);
    service = TestBed.inject(BlogService);
  });

  afterEach(() => {
    httpController.verify();
  });

  it('splits comma-separated categories for discovery and filtering', () => {
    const request = httpController.expectOne('/assets/data/blogs.json');
    request.flush({
      blogs: [
        { id: 1, category: '.NET', title: 'Dotnet', description: 'First', link: 'https://example.com/1' },
        { id: 2, category: '.NET, Programming', title: 'Solid', description: 'Second', link: 'https://example.com/2' },
        { id: 3, category: 'AWS', title: 'Cloud', description: 'Third', link: 'https://example.com/3' }
      ]
    });

    expect(service.getCategories()).toEqual(['.NET', 'AWS', 'Programming']);
    expect(service.getBlogsByCategory('.NET').map(blog => blog.id)).toEqual([1, 2]);
    expect(service.getBlogsByCategory('Programming').map(blog => blog.id)).toEqual([2]);
    expect(service.getBlogs().blogs[1].category).toBe('.NET, Programming');
  });
});

describe('BlogCardComponent', () => {
  let fixture: ComponentFixture<BlogCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogCardComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(BlogCardComponent);
  });

  it('interprets safe HTML in a blog description', () => {
    fixture.componentInstance.blog = {
      id: 1,
      category: 'Angular',
      title: 'HTML description',
      description: 'First line<br />Second line',
      link: 'https://example.com'
    };
    fixture.detectChanges();

    const description = fixture.nativeElement.querySelector('.blog-card-description') as HTMLElement;
    expect(description.querySelector('br')).not.toBeNull();
    expect(description.textContent).toBe('First lineSecond line');
  });

  it('removes unsafe HTML from a blog description', () => {
    fixture.componentInstance.blog = {
      id: 1,
      category: 'Angular',
      title: 'Unsafe description',
      description: 'Safe text<script>alert("unsafe")</script>',
      link: 'https://example.com'
    };
    fixture.detectChanges();

    const description = fixture.nativeElement.querySelector('.blog-card-description') as HTMLElement;
    expect(description.querySelector('script')).toBeNull();
    expect(description.textContent).toBe('Safe text');
  });
});

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;
  let component: HomeComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent, NoopAnimationsModule]
    }).compileComponents();
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('initializes every social tooltip as hidden', () => {
    expect(component.follow_tooltip_state.get('github')).toBe('hidden');
    expect(component.follow_tooltip_state.get('linkedin')).toBe('hidden');
    expect(component.follow_tooltip_state.get('instagram')).toBe('hidden');
    expect(component.follow_tooltip_state.get('medium')).toBe('hidden');
  });

  it('toggles a tooltip between hidden and visible', () => {
    component.toggleTooltip('github');
    expect(component.follow_tooltip_state.get('github')).toBe('visible');
    component.toggleTooltip('github');
    expect(component.follow_tooltip_state.get('github')).toBe('hidden');
  });

  it('initializes an unknown tooltip in the hidden state', () => {
    component.toggleTooltip('unknown');
    expect(component.follow_tooltip_state.get('unknown')).toBe('hidden');
  });
});

describe('Static page components', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AboutMeComponent,
        AcademicsComponent,
        ProjectsComponent,
        RecognitionsComponent
      ]
    }).compileComponents();
  });

  it('creates each page component', () => {
    expect(TestBed.createComponent(AboutMeComponent).componentInstance).toBeTruthy();
    expect(TestBed.createComponent(AcademicsComponent).componentInstance).toBeTruthy();
    expect(TestBed.createComponent(ProjectsComponent).componentInstance).toBeTruthy();
    expect(TestBed.createComponent(RecognitionsComponent).componentInstance).toBeTruthy();
  });
});

describe('ExperienceComponent', () => {
  let fixture: ComponentFixture<ExperienceComponent>;
  let component: ExperienceComponent;
  let service: jasmine.SpyObj<WorkExperienceService>;

  beforeEach(async () => {
    service = jasmine.createSpyObj<WorkExperienceService>('WorkExperienceService', ['getExperienceList']);
    service.getExperienceList.and.returnValue(of(new WorkExperienceList()));
    await TestBed.configureTestingModule({ imports: [ExperienceComponent] });
    TestBed.overrideComponent(ExperienceComponent, {
      set: { providers: [{ provide: WorkExperienceService, useValue: service }] }
    });
    await TestBed.compileComponents();
    fixture = TestBed.createComponent(ExperienceComponent);
    component = fixture.componentInstance;
  });

  it('starts empty and fetches the experience list on initialization', () => {
    const list = new WorkExperienceList();
    list.Experiences = [{
      CompanyName: 'Acme',
      StartYear: 2022,
      EndYear: 2024,
      Designation: 'Engineer',
      Duration: '2 years',
      TechnologyStack: ['Angular'],
      Responsibilities: ['Build features']
    }];
    service.getExperienceList.and.returnValue(of(list));

    expect(component.experienceList.Experiences).toEqual([]);
    component.ngOnInit();
    expect(service.getExperienceList).toHaveBeenCalled();
    expect(component.experienceList).toBe(list);
  });

  it('renders one experience card per entry', () => {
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

describe('ExperienceCardComponent', () => {
  let fixture: ComponentFixture<ExperienceCardComponent>;
  let component: ExperienceCardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ExperienceCardComponent] }).compileComponents();
    fixture = TestBed.createComponent(ExperienceCardComponent);
    component = fixture.componentInstance;
    component.exp = {
      CompanyName: 'Acme',
      StartYear: 2022,
      EndYear: 2024,
      Designation: 'Software Engineer',
      Duration: 'Jun 2022 - Present',
      TechnologyStack: ['Angular', 'TypeScript'],
      Responsibilities: ['Develop features', 'Fix defects']
    };
  });

  it('renders experience details, responsibilities, and technology tags', () => {
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Acme');
    expect(element.textContent).toContain('Software Engineer');
    expect(element.textContent).toContain('Develop features');
    expect(element.textContent).toContain('Angular');
  });

  it('computes the timeline line height and handles missing year elements', () => {
    fixture.detectChanges();
    const endYear = fixture.nativeElement.querySelector('.experience-card-end-year') as HTMLElement;
    const startYear = fixture.nativeElement.querySelector('.experience-card-start-year') as HTMLElement;
    Object.defineProperties(endYear, { offsetTop: { value: 10 }, offsetHeight: { value: 20 } });
    Object.defineProperties(startYear, { offsetTop: { value: 100 } });
    component.updateVline();
    expect(component.vlineHeight).toBe('70px');

    const emptyFixture = TestBed.createComponent(ExperienceCardComponent);
    emptyFixture.componentInstance.exp = component.exp;
    emptyFixture.componentInstance.updateVline();
    expect(emptyFixture.componentInstance.vlineHeight).toBe('0px');
    emptyFixture.destroy();
  });
});

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('defaults to dark when no theme is stored', () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'browser' }] });
    expect(TestBed.inject(ThemeService).getCurrentTheme()).toBe('dark');
  });

  it('restores a valid stored theme', () => {
    localStorage.setItem('theme-mode', 'light');
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'browser' }] });
    expect(TestBed.inject(ThemeService).getCurrentTheme()).toBe('light');
  });

  it('ignores invalid stored values', () => {
    localStorage.setItem('theme-mode', 'sepia');
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'browser' }] });
    expect(TestBed.inject(ThemeService).getCurrentTheme()).toBe('dark');
  });

  it('toggles, persists, and applies both themes', () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'browser' }] });
    const service = TestBed.inject(ThemeService);
    service.toggleTheme();
    expect(service.getCurrentTheme()).toBe('light');
    expect(localStorage.getItem('theme-mode')).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.body.style.backgroundColor).toBe('rgb(245, 245, 245)');

    service.setTheme('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.body.style.backgroundColor).toBe('rgb(0, 0, 0)');
  });

  it('uses the server default without browser APIs', () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    const service = TestBed.inject(ThemeService);
    expect(service.getCurrentTheme()).toBe('dark');
    service.setTheme('light');
    expect(service.getCurrentTheme()).toBe('light');
  });
});

describe('WorkExperienceService', () => {
  let service: WorkExperienceService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(WorkExperienceService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads and maps all fields from the work experience asset', () => {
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
    let result: IWorkExperienceList | undefined;
    service.getExperienceList().subscribe(value => result = value);
    const request = http.expectOne('assets/data/work-experiences.json');
    expect(request.request.method).toBe('GET');
    request.flush(response);

    expect(result?.Experiences.length).toBe(1);
    expect(result?.Experiences[0].CompanyName).toBe('Acme');
    expect(result?.Experiences[0].Designation).toBe('Engineer');
    expect(result?.Experiences[0].TechnologyStack).toEqual(['Angular', 'TypeScript']);
    expect(result?.Experiences[0].Responsibilities).toEqual(['Build features']);
  });

  it('maps an empty response to an empty list', () => {
    let result: IWorkExperienceList | undefined;
    service.getExperienceList().subscribe(value => result = value);
    http.expectOne('assets/data/work-experiences.json').flush({ experiences: [] });
    expect(result?.Experiences).toEqual([]);
  });
});

describe('Work experience models', () => {
  it('initializes work experience fields with safe defaults', () => {
    const experience = new WorkExperience();
    expect(experience.CompanyName).toBe('');
    expect(experience.StartYear).toBe(0);
    expect(experience.EndYear).toBe(0);
    expect(experience.Designation).toBe('');
    expect(experience.Duration).toBe('');
    expect(experience.TechnologyStack).toEqual([]);
    expect(experience.Responsibilities).toEqual([]);
  });

  it('initializes an empty experience list that accepts entries', () => {
    const list = new WorkExperienceList();
    expect(list.Experiences).toEqual([]);
    const experience = new WorkExperience();
    experience.CompanyName = 'Acme';
    list.Experiences.push(experience);
    expect(list.Experiences.length).toBe(1);
    expect(list.Experiences[0].CompanyName).toBe('Acme');
  });
});

describe('Application routes', () => {
  it('maps every page path to its component and title', () => {
    type PageComponent =
      | typeof HomeComponent
      | typeof ExperienceComponent
      | typeof AcademicsComponent
      | typeof RecognitionsComponent
      | typeof AboutMeComponent
      | typeof ProjectsComponent
      | typeof BlogComponent;
    const expected: Array<[string, PageComponent]> = [
      ['', HomeComponent],
      ['experience', ExperienceComponent],
      ['academics', AcademicsComponent],
      ['recognitions', RecognitionsComponent],
      ['about-me', AboutMeComponent],
      ['projects', ProjectsComponent],
      ['blog', BlogComponent],
      ['blog/:category', BlogComponent]
    ];

    for (const [path, component] of expected) {
      const route = routes.find(candidate => candidate.path === path);
      expect(route?.component).toBe(component);
      expect(route?.title).toBeTruthy();
    }
  });
});
