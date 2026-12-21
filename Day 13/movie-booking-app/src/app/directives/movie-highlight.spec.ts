import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MovieHighlight } from './movie-highlight';

@Component({
  imports: [MovieHighlight],
  standalone: true,
  template: '<div appMovieHighlight></div>',
})
class MovieHighlightHost {}

describe('MovieHighlight', () => {
  it('highlights on hover and restores the original background on mouse leave', async () => {
    await TestBed.configureTestingModule({
      imports: [MovieHighlightHost],
    }).compileComponents();

    const fixture = TestBed.createComponent(MovieHighlightHost);
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('div') as HTMLElement;
    const originalBackground = getComputedStyle(card).backgroundColor;

    card.dispatchEvent(new MouseEvent('mouseenter'));
    expect(card.style.backgroundColor).toBe('rgb(255, 248, 223)');

    card.dispatchEvent(new MouseEvent('mouseleave'));
    expect(card.style.backgroundColor).toBe(originalBackground);
  });
});
