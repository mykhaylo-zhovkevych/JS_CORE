import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Employee } from '../../services/employees';
import { EmployeeDetails } from './employee-detail';

describe('EmployeeDetails', () => {
  it('shows the employee it gets as an input (from the resolver in the app)', async () => {
    TestBed.configureTestingModule({ imports: [EmployeeDetails], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(EmployeeDetails);
    const ada: Employee = {
      id: 1, firstName: 'Ada', lastName: 'Lovelace', email: 'ada@hrms.dev', position: 'Manager',
      level: 'Lead', department: { name: 'IT', description: '' }, isAvailable: true, profilePicture: '',
    };
    fixture.componentRef.setInput('employee', ada);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Lovelace');
  });
});
