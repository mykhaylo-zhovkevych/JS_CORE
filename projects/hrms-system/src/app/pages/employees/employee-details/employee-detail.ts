import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Employee } from '../../services/employees';

@Component({
  selector: 'app-employee-detail',
  imports: [RouterLink],
  templateUrl: './employee-detail.html',
  styleUrl: './employee-detail.css',
})
export class EmployeeDetails {
  public readonly employee = input.required<Employee>();
}
