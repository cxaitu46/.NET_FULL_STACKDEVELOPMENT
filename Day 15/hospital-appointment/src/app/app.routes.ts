import { Routes } from '@angular/router';
import { Appointments } from './components/appointments/appointments';
import { Home } from './components/home/home';

export const routes: Routes = [
  { path: 'home', component: Home, title: 'Home | Harborview Hospital' },
  { path: 'appointments', component: Appointments, title: 'Appointments | Harborview Hospital' },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' },
];
