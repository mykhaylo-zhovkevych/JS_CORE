import { Routes } from '@angular/router';
import { candidateResolver } from '../../shared/resolvers/candidate.resolver';
import { CandidateDetails } from './candidate-details/candidate-details';
import { CandidateList } from './candidate-list/candidate-list';

export const routes: Routes = [
  { path: 'candidates', component: CandidateList },
  { path: 'candidates/:id', component: CandidateDetails, resolve: { candidate: candidateResolver } },
];
