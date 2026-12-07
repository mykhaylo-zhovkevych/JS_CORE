import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export type CandidateStatus = 'CV evaluation' | 'Interview preparation' | 'Interview Feedback' | 'Rejected' | 'Approved';

export type Candidate = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  status: CandidateStatus;
  offerAccepted: boolean;
};

@Injectable({
  providedIn: 'root',
})
export class Candidates {
  public searchCandidates(query: string) {
    return this.http.get<Candidate[]>(`/api/candidates`, { params: { search: query }});
  }

  private readonly http = inject(HttpClient);

  public getCandidates() {
    return this.http.get<Candidate[]>('/api/candidates');
  }

  public getCandidate(id: number) {
    return this.http.get<Candidate>(`/api/candidates/${id}`);
  }
}
