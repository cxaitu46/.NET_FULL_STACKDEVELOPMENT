import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { About } from './components/about/about';
import { Home } from './components/home/home';

describe('application routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    });
  });

  it('loads the home and about pages at their static URLs', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/home', Home);
    expect(harness.routeNativeElement?.textContent).toContain('Every student');

    await harness.navigateByUrl('/about', About);
    expect(harness.routeNativeElement?.textContent).toContain('ABOUT OUR INSTITUTION');
  });
});
