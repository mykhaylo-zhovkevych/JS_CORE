import { isPlatformBrowser } from '@angular/common';
import { computed, effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Notification } from '../../shared/types/notification.type';

const STORAGE_KEY = 'hrms.notifications';
const DEMO_ASSIGNEE_ID = 1;

type NotificationSample = Pick<Notification, 'title' | 'message' | 'type'>;

const SAMPLES: readonly NotificationSample[] = [
  { title: 'Time off requested', message: 'Grace Hopper requested 5 days of vacation', type: 'timeoff' },
  { title: 'Time off requested', message: 'Alan Turing requested 2 days of sick leave', type: 'timeoff' },
  { title: 'Time off approved', message: 'Your vacation from 14.12. to 21.12. was approved', type: 'success' },
  { title: 'Time off rejected', message: 'Your unpaid leave request was rejected', type: 'error' },
  { title: 'Employee created', message: 'Ada Lovelace was added to Management', type: 'success' },
  { title: 'Profile incomplete', message: 'Alan Turing has no profile picture yet', type: 'warning' },
  { title: 'Project update', message: 'Apollo Mobile got a new sub-project', type: 'success' },
  { title: 'Password expiring', message: 'Your password expires in 3 days', type: 'warning' },
  { title: 'Sync failed', message: 'The employee list could not be synchronized', type: 'error' },
];

export function pickRandom<T>(items: readonly T[], count: number): T[] {

  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

@Injectable({
  providedIn: 'root',
})
export class NotificationsService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly state = signal<Notification[]>(this.isBrowser ? load() : []);

  public readonly notifications = this.state.asReadonly();
  public readonly unrequestedNotifications = computed(() => this.state().filter((n) => !n.approved));

  constructor() {
    if (this.isBrowser && this.state().length === 0) {
      this.loadNotifications(DEMO_ASSIGNEE_ID);
    }

    effect(() => {
      if (this.isBrowser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state()));
      }
    });
  }

  public loadNotifications(assigneeId: number, count = 3): void {
    const date = new Date().toISOString();
    this.state.set(
      pickRandom(SAMPLES, count).map((sample, index) => ({ ...sample, id: index + 1, assigneeId, approved: false, date })),
    );
  }

  public addRandomNotification(assigneeId = DEMO_ASSIGNEE_ID): void {
    const [sample] = pickRandom(SAMPLES, 1);
    this.addNotification({ ...sample, assigneeId, approved: false, date: new Date().toISOString() });
  }

  public addNotification(notification: Omit<Notification, 'id'>): void {
    this.state.update((list) => [...list, { ...notification, id: Math.max(0, ...list.map((n) => n.id)) + 1 }]);
  }

  public markAsApproved(notification: Notification): void {
    this.state.update((list) => list.map((n) => (n.id === notification.id ? { ...n, approved: true } : n)));
  }

  public markAllAsApproved(): void {
    this.state.update((list) => list.map((n) => ({ ...n, approved: true })));
  }
}

function load(): Notification[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as Notification[]) : [];
}
