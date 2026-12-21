import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
  standalone: true,
  selector: '[appTrendingMovie]',
})
export class TrendingMovie {
  @Input() appTrendingMovie = 0;

  @HostBinding('style.border')
  get border(): string | null {
    return this.appTrendingMovie >= 8.5 ? '3px solid #ffc107' : null;
  }

  @HostBinding('style.box-shadow')
  get boxShadow(): string | null {
    return this.appTrendingMovie >= 8.5 ? '0 0 0 3px #ffc10733' : null;
  }
}
