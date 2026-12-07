import { Component, booleanAttribute, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-file-upload',
  imports: [],
  templateUrl: './file-upload.html',
  styleUrl: './file-upload.css',
})
export class FileUpload {
  public readonly label = input.required<string>();

  public readonly accept = input<string[], string>([], {
    transform: (value: string) => value.split(',').map((t) => t.trim()).filter(Boolean),
  });

  public readonly multiple = input(false, { transform: booleanAttribute });

  public readonly selected = output<FileList>();

  protected readonly errorMessage = signal('');

  protected onFileSelected(event: Event): void {
    const files = (event.target as HTMLInputElement).files;
    if (!files?.length) return;

    const allowed = this.accept();
    const valid = allowed.length === 0 || Array.from(files).every((f) => allowed.includes(f.type));
    this.errorMessage.set(valid ? '' : 'Invalid file type');
    if (valid) {
      this.selected.emit(files);
    }
  }
}
