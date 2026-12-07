import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProjectCard } from './project-card';

describe('ProjectCard (§4.1.1)', () => {
  it('loads the project for its required projectId and reloads when it changes', async () => {
    TestBed.configureTestingModule({
      imports: [ProjectCard],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('projectId', 1);
    fixture.detectChanges();
    http.expectOne('/api/projects/1').flush({ id: 1, name: 'Apollo', description: '', image: '', subProjectIds: [] });
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('h3')?.textContent).toBe('Apollo');

    fixture.componentRef.setInput('projectId', 2);
    fixture.detectChanges();
    http.expectOne('/api/projects/2').flush({ id: 2, name: 'Apollo Mobile', description: '', image: '', subProjectIds: [] });
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('h3')?.textContent).toBe('Apollo Mobile');
  });
});
