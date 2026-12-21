import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  readonly hospitalName = 'Harborview Hospital';
  readonly currentYear = new Date().getFullYear();
}
