import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('renders the header, movie catalog, and footer', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelectorAll('app-movie-card')).toHaveLength(8);
    expect(compiled.querySelector('app-footer')).toBeTruthy();
  });
});
