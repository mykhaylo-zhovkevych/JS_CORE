import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TruncateDirective } from './truncate-directive';
import { TruncateLimit } from './truncate-limit';

@Component({
  imports: [TruncateDirective],
  template: `
    <p id="default" appTruncate>{{ text }}</p>
    <p id="input" appTruncate [limit]="5">{{ text }}</p>
  `,
})
class Host {
  text = 'x'.repeat(100);
}

function render(providers: unknown[] = []) {
  TestBed.configureTestingModule({ imports: [Host], providers: providers as never[] });
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  return (id: string) => el.querySelector(`#${id}`)!.textContent!.length;
}

describe('TruncateDirective', () => {
  it('defaults to 80 when nothing is provided', () => {
    expect(render()('default')).toBe(80);
  });

  it('uses [limit] when given', () => {
    expect(render()('input')).toBe(5);
  });

  it('uses a provided TruncateLimit, but [limit] still wins', () => {
    const length = render([{ provide: TruncateLimit, useValue: 20 }]);
    expect(length('default')).toBe(20);
    expect(length('input')).toBe(5);
  });
});
