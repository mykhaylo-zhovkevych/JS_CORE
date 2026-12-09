import { TestBed } from '@angular/core/testing';

import { TimeOffFeed } from './time-off-feed';

describe('TimeOffFeed', () => {
  let service: TimeOffFeed;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TimeOffFeed);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
