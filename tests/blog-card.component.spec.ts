import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogCardComponent } from '../src/app/components/blog-card/blog-card.component';

describe('BlogCardComponent', () => {
  let component: BlogCardComponent;
  let fixture: ComponentFixture<BlogCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogCardComponent],
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BlogCardComponent);
    component = fixture.componentInstance;
    component.blog = {
      id: 1,
      category: 'Engineering',
      title: 'Test post',
      description: 'Blog card description',
      link: 'https://example.com/post'
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the blog content and external link', () => {
    const element = fixture.nativeElement as HTMLElement;
    const link = element.querySelector('a') as HTMLAnchorElement;
    expect(element.textContent).toContain('Test post');
    expect(element.textContent).toContain('Blog card description');
    expect(link.href).toBe('https://example.com/post');
    expect(link.target).toBe('_blank');
  });
});
