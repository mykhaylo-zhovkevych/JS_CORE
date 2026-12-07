import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Employee, Employees } from '../../services/employees';
import { EmployeeList } from './employee-list';

describe('EmployeeList', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeList],
      providers: [Employees, provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('renders the employees and lazy-loads the dialog on Delete', async () => {
    const fixture = TestBed.createComponent(EmployeeList);
    fixture.detectChanges();
    const ada: Employee = {
      id: 1, firstName: 'Ada', lastName: 'Lovelace', email: 'ada@hrms.dev', position: 'Manager',
      level: 'Lead', department: { name: 'IT', description: '' }, isAvailable: true, profilePicture: '',
    };
    TestBed.inject(HttpTestingController).expectOne('/api/employees').flush([ada]);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('tbody td')?.textContent).toContain('Ada Lovelace');
    expect(el.textContent).toMatch(/As of \d{2}\.\d{2}\.\d{4}/);
    expect(el.querySelector('app-confirmation-dialog')).toBeNull();

    el.querySelector<HTMLButtonElement>('tbody button')!.click();
    await vi.waitFor(() => expect(el.querySelector('dialog[open]')).toBeTruthy());
  });
});
