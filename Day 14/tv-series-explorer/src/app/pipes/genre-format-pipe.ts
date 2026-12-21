import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'genreFormat',
  standalone: true,
})
export class GenreFormatPipe implements PipeTransform {
  transform(value: string[] | null | undefined): string {
    return value?.length ? value.join(' | ') : 'No genres listed';
  }
}
