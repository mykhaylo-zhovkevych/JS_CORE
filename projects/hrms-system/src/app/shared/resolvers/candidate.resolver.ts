import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Candidate, Candidates } from '../../pages/services/candidates';

export const candidateResolver: ResolveFn<Candidate> = (route) =>
  inject(Candidates).getCandidate(+(route.paramMap.get('id') ?? 0));
