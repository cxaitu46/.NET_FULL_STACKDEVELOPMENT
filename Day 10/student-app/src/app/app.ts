import { Component } from '@angular/core';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Home } from './home/home';

@Component({
  imports: [Header, Home, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
