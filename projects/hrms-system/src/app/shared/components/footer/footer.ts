import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { isAuth } from '../../functions/auth';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly isAuth = isAuth();
}
