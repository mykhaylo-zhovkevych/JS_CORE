import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { AbstractControl, FormsModule, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { TimeOffRequest } from '../../../shared/types/time-off-request.type';
import { Permissions } from '../../services/permissions';
import { TimeOffFeed } from './time-off-feed';

const endAfterStart: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const { startDate, endDate } = group.value as { startDate: string; endDate: string };
  return startDate && endDate && endDate < startDate ? { endBeforeStart: true } : null;
};

@Component({
  selector: 'app-time-off-management',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './time-off-management.html',
  styleUrl: './time-off-management.css',
})
export class TimeOffManagement {
  protected readonly feed = inject(TimeOffFeed);
  private readonly permissions = inject(Permissions);
  private readonly fb = inject(NonNullableFormBuilder);

  isHrView = computed(() => this.permissions.has('ApproveTimeOff'));
  canRequest = computed(() => this.permissions.has('RequestTimeOff'));

  constructor() {
    effect(() => {
      localStorage.setItem('selectedType', this.selectedType());
    })
  }

  protected readonly requestForm = this.fb.group(
    {
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      type: this.fb.control<TimeOffRequest['type']>('Vacation', Validators.required),
      comment: [''],
    },
    { validators: endAfterStart },
  );

  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);

  submitRequest() {
    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      return;
    }
    const { comment, ...dates } = this.requestForm.getRawValue();
    this.saving.set(true);
    this.error.set(null);
    this.feed.add({ ...dates, ...(comment ? { comment } : {}) }).subscribe({
      next: () => {
        this.saving.set(false);
        this.requestForm.reset();
      },
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        this.error.set(err.error?.message ?? err.message);
      },
    });
  }

  approveRequest(request: TimeOffRequest) {
    this.feed.setStatus(request.id, 'Approved').subscribe();
  }

  rejectRequest(request: TimeOffRequest) {
    this.feed.setStatus(request.id, 'Rejected').subscribe();
  }

  deleteRequest(request: TimeOffRequest) {
    this.feed.remove(request.id).subscribe();
  }

  selectedType = signal<TimeOffRequest['type'] | ''>(localStorage.getItem('selectedType') as TimeOffRequest['type'] | '');

  visibleRequests = computed(() => this.feed.requests());

  filteredRequests = computed(() => {
    const type = this.selectedType();
    return type ? this.visibleRequests().filter((request) => request.type === type) : this.visibleRequests();
  });

  resolvedRequests = computed(() =>
    this.visibleRequests().filter((request) => request.status === 'Approved' || request.status === 'Rejected'),
  );
}
