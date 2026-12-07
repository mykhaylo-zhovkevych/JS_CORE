import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export type Project = {
  id: number;
  name: string;
  description: string;
  image: string;
  subProjectIds: number[];
};

@Injectable({
  providedIn: 'root',
})
export class Projects {
  private readonly http = inject(HttpClient);

  public getProjects() {
    return this.http.get<Project[]>('/api/projects');
  }

  public getProject(id: number) {
    return this.http.get<Project>(`/api/projects/${id}`);
  }
}
