import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FileUpload } from './file-upload';

@Component({
  imports: [FileUpload],
  template: `<app-file-upload label="CV" accept="application/pdf, image/png" multiple (selected)="picked.set($event)" />`,
})
class Host {
  public readonly picked = signal<FileList | null>(null);
}

describe('FileUpload (§4.1.2)', () => {
  function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const upload = fixture.debugElement.children[0].componentInstance as FileUpload;
    const input = (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>('input[type=file]')!;
    const choose = (...files: File[]) => {
      Object.defineProperty(input, 'files', { value: files, configurable: true });
      input.dispatchEvent(new Event('change'));
      fixture.detectChanges();
    };
    return { fixture, upload, input, choose };
  }

  it('transforms the inputs', () => {
    const { upload, input } = setup();
    expect(upload.accept()).toEqual(['application/pdf', 'image/png']);
    expect(upload.multiple()).toBe(true);
    expect(input.multiple).toBe(true);
  });

  it('emits valid files, and lists the allowed types for invalid ones', () => {
    const { fixture, choose } = setup();
    choose(new File(['x'], 'cv.pdf', { type: 'application/pdf' }));
    expect(fixture.componentInstance.picked()?.[0].name).toBe('cv.pdf');

    fixture.componentInstance.picked.set(null);
    choose(new File(['x'], 'notes.txt', { type: 'text/plain' }));
    expect(fixture.componentInstance.picked()).toBeNull();
    const items = [...(fixture.nativeElement as HTMLElement).querySelectorAll('li')].map((li) => li.textContent);
    expect(items).toEqual(['application/pdf', 'image/png']);
  });
});
