import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Employees } from '../../services/employees';
import { CreateEmployee } from './create-employee';

describe('CreateEmployee', () => {
  it('should create, with Create disabled until the required fields are filled', async () => {
    TestBed.configureTestingModule({
      imports: [CreateEmployee],
      providers: [Employees, provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(CreateEmployee);
    await fixture.whenStable();
    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button[type="submit"]')!;
    expect(button.disabled).toBe(true);
  });
});
