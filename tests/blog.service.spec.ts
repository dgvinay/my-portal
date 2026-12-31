import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { BlogService } from '../src/app/services/blog.service';

describe('BlogService', () => {
  let service: BlogService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(BlogService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads blogs and publishes sorted unique categories', () => {
    const request = http.expectOne('/assets/data/blogs.json');
    expect(request.request.method).toBe('GET');
    request.flush({
      blogs: [
        { id: 1, category: 'TypeScript', title: 'Types', description: 'Types', link: 'https://example.com/1' },
        { id: 2, category: 'AWS', title: 'Cloud', description: 'Cloud', link: 'https://example.com/2' },
        { id: 3, category: 'AWS', title: 'Lambda', description: 'Lambda', link: 'https://example.com/3' }
      ]
    });

    expect(service).toBeTruthy();
    expect(service.getCategories()).toEqual(['AWS', 'TypeScript']);
    expect(service.getBlogsByCategory('AWS').length).toBe(2);
  });
});
