import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { Employees } from './employees';

describe('Employees', () => {
  let service: Employees;

  beforeEach(() => {
    // Employees is @Injectable() without providedIn: 'root' (it's provided on the /employees route),
    // so the test must provide it itself, plus HttpClient for inject(HttpClient)
    TestBed.configureTestingModule({
      providers: [Employees, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Employees);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
