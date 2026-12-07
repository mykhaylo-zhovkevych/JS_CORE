import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  it('shows the legal links only when logged out', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('.legal')).toBeTruthy();
  });
});
