import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly hospitalName = 'Harborview Hospital';
  readonly hospitalImage = '/hospital-illustration.svg';
  readonly introduction =
    'Compassionate care, trusted specialists, and convenient appointments for every stage of life.';
}
