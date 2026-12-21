import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  standalone: true,
  selector: '[appMovieHighlight]',
})
export class MovieHighlight implements OnInit {
  private originalBackground = '';

  constructor(
    private readonly element: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    this.originalBackground = getComputedStyle(this.element.nativeElement).backgroundColor;
  }

  @HostListener('mouseenter')
  highlight(): void {
    this.renderer.setStyle(this.element.nativeElement, 'background-color', '#fff8df');
  }

  @HostListener('mouseleave')
  restoreBackground(): void {
    if (this.originalBackground) {
      this.renderer.setStyle(
        this.element.nativeElement,
        'background-color',
        this.originalBackground,
      );
    } else {
      this.renderer.removeStyle(this.element.nativeElement, 'background-color');
    }
  }
}
