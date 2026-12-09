import { AsyncPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Projects } from '../../../pages/services/projects';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-project-card',
  imports: [AsyncPipe],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  private readonly projectService = inject(Projects);

  public readonly projectId = input.required<number>();

  protected readonly project = rxResource({
    params: () => this.projectId(),
    stream: ({params: id}) => this.projectService.getProject(id),
  });
}
