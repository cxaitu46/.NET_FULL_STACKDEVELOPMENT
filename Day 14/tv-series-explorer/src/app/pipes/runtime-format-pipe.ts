import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
  standalone: true,
})
export class RuntimeFormatPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null || !Number.isFinite(value) || value < 0) {
      return 'Not available';
    }

    const hours = Math.floor(value / 60);
    const minutes = value % 60;
    const parts: string[] = [];

    if (hours > 0) {
      parts.push(`${hours} hr${hours === 1 ? '' : 's'}`);
    }
    if (minutes > 0 || hours === 0) {
      parts.push(`${minutes} mins`);
    }
    return parts.join(' ');
  }
}
