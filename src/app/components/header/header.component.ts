import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { BlogService } from '../../services/blog.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  currentTheme: 'light' | 'dark' = 'dark';
  categories$: Observable<string[]>;

  constructor(
    public themeService: ThemeService,
    private blogService: BlogService,
    private router: Router
  ) {
    this.categories$ = this.blogService.categories$;
  }

  ngOnInit(): void {
    this.themeService.theme$.subscribe(theme => {
      this.currentTheme = theme;
    });
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  navigateToAllBlogs(event: Event): void {
    event.preventDefault();
    this.router.navigate(['/blog']);
  }
}
