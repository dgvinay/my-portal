import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { BlogList } from '../interfaces/blog';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private blogList: BlogList = { blogs: [] };
  private categoriesSubject = new BehaviorSubject<string[]>([]);
  public categories$ = this.categoriesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadBlogs();
  }

  private loadBlogs(): void {
    this.http.get<BlogList>('/assets/data/blogs.json').subscribe(
      (data) => {
        this.blogList = data;
        const uniqueCategories = [...new Set(data.blogs.map(blog => blog.category))];
        this.categoriesSubject.next(uniqueCategories.sort());
      },
      (error) => {
        console.error('Error loading blogs:', error);
      }
    );
  }

  getBlogs(): BlogList {
    return this.blogList;
  }

  getBlogsByCategory(category: string) {
    return this.blogList.blogs.filter(blog => blog.category === category);
  }

  getCategories(): string[] {
    return this.categoriesSubject.value;
  }
}
