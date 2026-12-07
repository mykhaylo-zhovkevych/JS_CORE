import { Component, input } from '@angular/core';

@Component({
  selector: 'app-cv-evaluation',
  template: `<h3>CV evaluation</h3><p>Write a description and approve or reject candidate #{{ candidateId() }} for an interview.</p>`,
})
export class CvEvaluation {
  public readonly candidateId = input.required<number>();
}

@Component({
  selector: 'app-interview-preparation',
  template: `<h3>Interview preparation</h3><p>Add the questions to ask candidate #{{ candidateId() }}.</p>`,
})
export class InterviewPreparation {
  public readonly candidateId = input.required<number>();
}

@Component({
  selector: 'app-interview-feedback',
  template: `<h3>Interview feedback</h3><p>How did the interview with candidate #{{ candidateId() }} go?</p>`,
})
export class InterviewFeedback {
  public readonly candidateId = input.required<number>();
}

@Component({
  selector: 'app-rejection-letter',
  template: `<h3>Rejection letter</h3><p>Reasons for rejecting candidate #{{ candidateId() }}.</p>`,
})
export class RejectionLetter {
  public readonly candidateId = input.required<number>();
}

@Component({
  selector: 'app-onboarding-preparation',
  template: `<h3>Onboarding preparation</h3><p>Candidate #{{ candidateId() }} accepted the offer. Prepare their first day.</p>`,
})
export class OnboardingPreparation {
  public readonly candidateId = input.required<number>();
}

@Component({
  selector: 'app-candidate-finalization',
  template: `<h3>Candidate finalization</h3><p>Waiting for candidate #{{ candidateId() }} to accept the offer.</p>`,
})
export class CandidateFinalization {
  public readonly candidateId = input.required<number>();
}
