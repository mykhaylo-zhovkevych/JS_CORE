import { NgComponentOutlet } from '@angular/common';
import { Component, Type, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Candidate } from '../../services/candidates';
import {
  CandidateFinalization,
  CvEvaluation,
  InterviewFeedback,
  InterviewPreparation,
  OnboardingPreparation,
  RejectionLetter,
} from '../candidate-actions/candidate-actions';

@Component({
  selector: 'app-candidate-details',
  imports: [NgComponentOutlet, RouterLink],
  templateUrl: './candidate-details.html',
  styleUrl: './candidate-details.css',
})
export class CandidateDetails {
  public readonly candidate = input.required<Candidate>();

  protected readonly actionsSection = computed(() => this.selectActionsComponent(this.candidate()));

  private selectActionsComponent(candidate: Candidate): Type<unknown> {
    switch (candidate.status) {
      case 'CV evaluation':
        return CvEvaluation;
      case 'Interview preparation':
        return InterviewPreparation;
      case 'Interview Feedback':
        return InterviewFeedback;
      case 'Rejected':
        return RejectionLetter;
      case 'Approved':
        return candidate.offerAccepted ? OnboardingPreparation : CandidateFinalization;
      default:
        throw new Error(`Unknown candidate status: ${(candidate as Candidate).status}`);
    }
  }
}
