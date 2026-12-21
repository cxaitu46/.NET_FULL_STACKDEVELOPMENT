import { TestBed } from '@angular/core/testing';
import { RouterLink, provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { routes } from '../../app.routes';
import { Show } from '../../models/show';
import { ShowCard } from './show-card';

const sampleShow: Show = {
  id: 42,
  name: 'Sample Series',
  image: null,
  language: 'English',
  genres: ['Drama', 'Mystery'],
  rating: { average: 8.6 },
  runtime: 90,
  averageRuntime: 90,
  status: 'Running',
  summary: '<p>A short series description.</p>',
  premiered: '2024-02-01',
  officialSite: null,
};

describe('ShowCard', () => {
  it('renders show data through custom pipes and links to the show route', async () => {
    await TestBed.configureTestingModule({
      imports: [ShowCard],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const fixture = TestBed.createComponent(ShowCard);
    fixture.componentRef.setInput('show', sampleShow);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Sample Series');
    expect(compiled.textContent).toContain('Drama | Mystery');
    expect(compiled.textContent).toContain('1 hr 30 mins');
    expect(compiled.textContent).toContain('Currently Airing');
    const routerLink = fixture.debugElement
      .query(By.directive(RouterLink))
      .injector.get(RouterLink);
    expect(routerLink.urlTree?.toString()).toBe('/shows/42');
  });

  it('handles null image, genres, and rating values', async () => {
    await TestBed.configureTestingModule({
      imports: [ShowCard],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const fixture = TestBed.createComponent(ShowCard);
    fixture.componentRef.setInput('show', {
      ...sampleShow,
      genres: null,
      rating: null,
    });
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('No genres listed');
    expect(compiled.textContent).toContain('Not Rated');
    expect(compiled.querySelector('img')?.src).toContain('No+Image');
  });
});
