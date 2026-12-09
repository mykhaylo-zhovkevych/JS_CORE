import { TestBed } from '@angular/core/testing';

import { NotificationsService, pickRandom } from './notification';

describe('pickRandom', () => {
  it('returns the requested number of distinct items from the list', () => {
    const items = [1, 2, 3, 4, 5];
    const picked = pickRandom(items, 3);

    expect(picked.length).toBe(3);
    expect(new Set(picked).size).toBe(3);
    expect(picked.every((item) => items.includes(item))).toBe(true);
    expect(items).toEqual([1, 2, 3, 4, 5]);
  });

  it('never returns more items than the list has', () => {
    expect(pickRandom(['a', 'b'], 5).length).toBe(2);
  });
});

describe('NotificationsService', () => {
  let service: NotificationsService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationsService);
  });

  it('starts with 3 random unread notifications', () => {
    expect(service.notifications().length).toBe(3);
    expect(service.unreadNotifications().length).toBe(3);
  });

  it('marks one or all notifications as read', () => {
    service.markAsApproved(service.notifications()[0]);
    expect(service.unreadNotifications().length).toBe(2);

    service.markAllAsApproved();
    expect(service.unreadNotifications().length).toBe(0);
  });

  it('adds a random notification with the next id', () => {
    service.addRandomNotification();
    expect(service.notifications().length).toBe(4);
    expect(service.notifications()[3].id).toBe(4);
  });
});
