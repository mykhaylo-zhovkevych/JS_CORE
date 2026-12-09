import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth, Credentials } from './services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  template: `
    <div>
      <h1>Login</h1>
      <form>
        <input type="text" placeholder="Email" name="email" [(ngModel)]="credentials.email" />
        <input type="password" placeholder="Password" name="password" [(ngModel)]="credentials.password" />
        <button type="submit" (click)="submit()">Login</button>
      </form>
     @if (!credentials.email || !credentials.password) {
        <span class="warning">Please fill in all the required fields</span>
      }
      <p>Fake backend: an email containing "admin" gets every permission; any other email can view employees and request time off.</p>

    </div>
  `
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  protected credentials: Credentials = { email: '', password: '' };

  protected submit(): void {
    if (this.credentials.email && this.credentials.password) {
      this.auth.login(this.credentials).subscribe(() => this.router.navigateByUrl('/employees/list'));
    }
  }
}
