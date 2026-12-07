import { AfterViewInit, Directive, ElementRef, inject, input } from '@angular/core';
import { TruncateLimit } from './truncate-limit';

@Directive({
  selector: '[appTruncate]',
})
export class TruncateDirective implements AfterViewInit {
  public readonly limit = input(inject(TruncateLimit, { optional: true }) ?? 80);

  private readonly element: HTMLElement = inject(ElementRef).nativeElement;

  ngAfterViewInit(): void {
    this.element.textContent = (this.element.textContent ?? '').slice(0, this.limit());
  }
}
