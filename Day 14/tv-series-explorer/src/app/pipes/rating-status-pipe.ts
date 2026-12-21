import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ratingStatus',
  standalone: true,
})
export class RatingStatusPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null || !Number.isFinite(value)) {
      return 'Not Rated';
    }
    if (value >= 9) {
      return 'Outstanding';
    }
    if (value >= 8) {
      return 'Excellent';
    }
    if (value >= 6) {
      return 'Good';
    }
    return 'Average';
  }
}
