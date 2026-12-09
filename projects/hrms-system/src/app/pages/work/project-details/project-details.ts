import { AsyncPipe } from '@angular/common';
import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectCard } from '../../../shared/components/project-card/project-card';
import { Projects } from '../../services/projects';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-project-details',
  imports: [AsyncPipe, RouterLink, ProjectCard],
  templateUrl: './project-details.html',
  styleUrl: './project-details.css',
})
export class ProjectDetails {
  private readonly projectService = inject(Projects);

  public readonly id = input.required({ transform: numberAttribute });

  // protected readonly project$ = computed(() => this.projectService.getProject(this.id()));
  protected readonly project = rxResource({
    params: () => this.id(),
    stream: ({ params: id }) => this.projectService.getProject(id),
  })
}
