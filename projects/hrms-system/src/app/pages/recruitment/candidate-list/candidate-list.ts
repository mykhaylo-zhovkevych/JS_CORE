import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Candidates } from '../../services/candidates';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { createSearch } from '../../../shared/functions/search';
import { distinctUntilChanged, startWith, switchMap } from 'rxjs';

@Component({
  selector: 'app-candidate-list',
  imports: [AsyncPipe, RouterLink, ReactiveFormsModule],
  templateUrl: './candidate-list.html',
  styleUrl: './candidate-list.css',
})
export class CandidateList {
  private readonly candidates = inject(Candidates);

  //protected readonly search$ = createSearch(inject(FormControl));
  protected readonly searchControl = new FormControl('', { nonNullable: true });

  protected readonly candidates$ = createSearch(this.searchControl).pipe(
    startWith(''),
    distinctUntilChanged(),
    switchMap((value) => {
      if (value) {
        return this.candidates.searchCandidates(value);
      } else {
        return this.candidates.getCandidates();
      }
    })
  );
}
