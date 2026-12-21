import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'showStatus',
  standalone: true,
})
export class ShowStatusPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    switch (value) {
      case 'Running':
        return 'Currently Airing';
      case 'Ended':
        return 'Series Completed';
      case 'To Be Determined':
        return 'Status Pending';
      case 'In Development':
        return 'Under Development';
      default:
        return value || 'Status unavailable';
    }
  }
}
