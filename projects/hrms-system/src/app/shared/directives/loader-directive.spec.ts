import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LoadingDirective } from './loader-directive';

@Component({
  imports: [LoadingDirective],
  template: `<p *loading="isLoading()">Count: {{ count() }}</p>`,
})
class Host {
  isLoading = signal(true);
  count = signal(1);
}

describe('LoadingDirective', () => {
  it('wraps the content in <app-loader>, toggles the spinner and keeps bindings live', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-loader p')?.textContent).toBe('Count: 1');
    expect(el.querySelector('.blocker')).toBeTruthy();

    fixture.componentInstance.isLoading.set(false);
    await fixture.whenStable();
    expect(el.querySelector('.blocker')).toBeNull();

    fixture.componentInstance.count.set(2);
    await fixture.whenStable();
    expect(el.querySelector('app-loader p')?.textContent).toBe('Count: 2');
  });
});
