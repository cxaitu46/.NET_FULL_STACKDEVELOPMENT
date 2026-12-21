import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
  standalone: true,
})
export class ShortDescriptionPipe implements PipeTransform {
  transform(value: string | null | undefined, maxLength = 150): string {
    if (!value) {
      return 'Description unavailable';
    }

    const text = value
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const limit = Math.max(0, Math.floor(maxLength));
    if (text.length <= limit) {
      return text;
    }
    return `${text.slice(0, limit).trimEnd()}...`;
  }
}
