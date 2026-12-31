import { routes } from '../src/app/app.routes';
import { HomeComponent } from '../src/app/components/home/home.component';
import { ExperienceComponent } from '../src/app/components/experience/experience.component';
import { AcademicsComponent } from '../src/app/components/academics/academics.component';
import { RecognitionsComponent } from '../src/app/components/recognitions/recognitions.component';
import { AboutMeComponent } from '../src/app/components/about-me/about-me.component';
import { ProjectsComponent } from '../src/app/components/projects/projects.component';

describe('Application routes', () => {
  it('defines the home route', () => {
    expect(routes.find(route => route.path === '')?.component).toBe(HomeComponent);
  });

  it('defines every application page', () => {
    expect(routes.find(route => route.path === 'experience')?.component).toBe(ExperienceComponent);
    expect(routes.find(route => route.path === 'academics')?.component).toBe(AcademicsComponent);
    expect(routes.find(route => route.path === 'recognitions')?.component).toBe(RecognitionsComponent);
    expect(routes.find(route => route.path === 'about-me')?.component).toBe(AboutMeComponent);
    expect(routes.find(route => route.path === 'projects')?.component).toBe(ProjectsComponent);
  });

  it('provides titles for all named routes', () => {
    for (const route of routes) {
      expect(route.title).toBeTruthy();
    }
  });
});
