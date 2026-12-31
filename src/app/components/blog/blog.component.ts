import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { Blog } from '../../interfaces/blog';
import { BlogCardComponent } from '../blog-card/blog-card.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, BlogCardComponent],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent implements OnInit {
  allBlogs: Blog[] = [];
  blogs: Blog[] = [];
  selectedCategory: string | null = null;
  categories: string[] = [];
  searchTerm: string = '';
  isLoading: boolean = true;
  private routeCategory: string | null = null;

  constructor(
    private blogService: BlogService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.routeCategory = params['category'] ?? null;
      if (this.categories.length > 0) {
        this.loadBlogsByCategory(this.routeCategory);
      }
    });

    this.blogService.categories$.subscribe(categories => {
      this.categories = categories;
      if (categories.length > 0) {
        this.loadBlogsByCategory(this.routeCategory);
      }
      this.isLoading = false;
    });
  }

  loadBlogsByCategory(category: string | null): void {
    this.selectedCategory = category;
    this.allBlogs = category
      ? this.blogService.getBlogsByCategory(category)
      : this.blogService.getBlogs().blogs;
    this.applySearch();
  }

  applySearch(): void {
    if (!this.searchTerm.trim()) {
      this.blogs = [...this.allBlogs];
    } else {
      const term = this.searchTerm.toLowerCase();
      this.blogs = this.allBlogs.filter(blog =>
        blog.title.toLowerCase().includes(term) ||
        blog.description.toLowerCase().includes(term)
      );
    }
  }

  onSearchChange(event: any): void {
    this.searchTerm = event.target.value;
    this.applySearch();
  }
}
