import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TrendingMovie } from './trending-movie';

@Component({
  imports: [TrendingMovie],
  standalone: true,
  template: '<div [appTrendingMovie]="rating()"></div>',
})
class TrendingMovieHost {
  rating = signal(8.5);
}

describe('TrendingMovie', () => {
  it('adds a highlighted border at 8.5 and removes it below the threshold', async () => {
    await TestBed.configureTestingModule({
      imports: [TrendingMovieHost],
    }).compileComponents();

    const fixture = TestBed.createComponent(TrendingMovieHost);
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('div') as HTMLElement;

    expect(card.style.border).toBe('3px solid rgb(255, 193, 7)');

    fixture.componentInstance.rating.set(8.4);
    fixture.detectChanges();
    expect(card.style.border).toBe('');
  });
});
