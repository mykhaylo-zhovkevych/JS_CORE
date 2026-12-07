import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Candidate } from '../../services/candidates';
import { CandidateDetails } from './candidate-details';

describe('CandidateDetails (§4.1.4)', () => {
  const base: Candidate = {
    id: 7, firstName: 'Marie', lastName: 'Curie', email: 'marie@mail.dev',
    position: 'QA', status: 'CV evaluation', offerAccepted: false,
  };

  function render(candidate: Candidate) {
    TestBed.configureTestingModule({ imports: [CandidateDetails], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(CandidateDetails);
    fixture.componentRef.setInput('candidate', candidate);
    fixture.detectChanges();
    return fixture;
  }

  it('renders the action component for the status and passes it candidateId', () => {
    const el = render(base).nativeElement as HTMLElement;
    expect(el.querySelector('h2')?.textContent).toContain('Marie Curie');
    expect(el.querySelector('app-cv-evaluation')?.textContent).toContain('candidate #7');
  });

  it('switches the component when the candidate input changes (computed replaces ngOnChanges)', () => {
    const fixture = render(base);
    fixture.componentRef.setInput('candidate', { ...base, status: 'Approved', offerAccepted: true });
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-cv-evaluation')).toBeNull();
    expect(el.querySelector('app-onboarding-preparation')?.textContent).toContain('#7');
  });

  it('Approved without an accepted offer → CandidateFinalization', () => {
    const el = render({ ...base, status: 'Approved' }).nativeElement as HTMLElement;
    expect(el.querySelector('app-candidate-finalization')).toBeTruthy();
  });
});
