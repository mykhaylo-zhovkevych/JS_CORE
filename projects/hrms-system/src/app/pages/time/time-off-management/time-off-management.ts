import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TimeOffRequest } from '../../../shared/types/time-off-request.type';
import { TimeOffFeed } from './time-off-feed';

@Component({
  selector: 'app-time-off-management',
  imports: [FormsModule],
  templateUrl: './time-off-management.html',
  styleUrl: './time-off-management.css',
})
export class TimeOffManagement {
  protected readonly feed = inject(TimeOffFeed);

  mode = input<'hr' | 'self'>('self');
  id = input<string>();

  isHrView = computed(() => this.mode() === 'hr');

  constructor() {
    effect(() => {
      localStorage.setItem('selectedType', this.selectedType());
    })
  }

  requests = signal<TimeOffRequest[]>([
    {
      id: 1,
      employeeId: 1,
      startDate: '2026-12-14',
      endDate: '2026-12-21',
      type: 'Vacation',
      status: 'Pending',
      comment: 'Need to take a break',
    },
    {
      id: 2,
      employeeId: 2,
      startDate: '2026-12-10',
      endDate: '2026-12-12',
      type: 'Sick Leave',
      status: 'Pending',
    },
    {
      id: 3,
      employeeId: 3,
      startDate: '2027-01-05',
      endDate: '2027-01-09',
      type: 'Unpaid Leave',
      status: 'Pending',
      comment: 'Moving apartments',
    },
  ]);

  approveRequest(request: TimeOffRequest) {
    this.requests.update((requests) =>
      requests.map((item) => (item.id === request.id ? { ...item, status: 'Approved' } : item)),
    );
  }

  rejectRequest(request: TimeOffRequest) {
    this.requests.update((requests) =>
      requests.map((item) => (item.id === request.id ? { ...item, status: 'Rejected' } : item)),
    );
  }

  deleteRequest(request: TimeOffRequest) {
    this.requests.update((requests) => requests.filter((r) => r.id !== request.id));
  }

  selectedType = signal<TimeOffRequest['type'] | ''>(localStorage.getItem('selectedType') as TimeOffRequest['type'] | '');

  visibleRequests = computed(() =>
    this.isHrView() ? this.requests() : this.requests().filter((request) => request.employeeId === Number(this.id())),
  );

  filteredRequests = computed(() => {
    const type = this.selectedType();
    return type ? this.visibleRequests().filter((request) => request.type === type) : this.visibleRequests();
  });

  resolvedRequests = computed(() =>
    this.visibleRequests().filter((request) => request.status === 'Approved' || request.status === 'Rejected'),
  );
}
