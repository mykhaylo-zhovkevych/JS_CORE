import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Candidates } from '../../services/candidates';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { createSearch } from '../../../shared/functions/search';
import { distinctUntilChanged, Observable, startWith, switchMap } from 'rxjs';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-candidate-list',
  imports: [AsyncPipe, RouterLink, ReactiveFormsModule],
  templateUrl: './candidate-list.html',
  styleUrl: './candidate-list.css',
})
export class CandidateList {
  private readonly candidates = inject(Candidates);

  protected readonly searchControl = new FormControl('', { nonNullable: true });

  private readonly query = toSignal(createSearch(this.searchControl), { initialValue: '' });
  protected readonly candidateList = rxResource({
    params: () => this.query(),
    stream: ({ params: query }) => query ? this.candidates.searchCandidates(query) : this.candidates.getCandidates(),
    defaultValue: [],
  });
}
