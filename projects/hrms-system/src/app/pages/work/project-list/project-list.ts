import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectCard } from '../../../shared/components/project-card/project-card';
import { Projects } from '../../services/projects';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-project-list',
  imports: [AsyncPipe, RouterLink, ProjectCard],
  templateUrl: './project-list.html',
  styleUrl: './project-list.css',
})
export class ProjectList {
  private readonly projectService = inject(Projects);
  //protected readonly projects$ = this.projectService.getProjects();

  protected readonly projects = rxResource({
    stream: () => this.projectService.getProjects(),
    defaultValue: [],
  })
}
