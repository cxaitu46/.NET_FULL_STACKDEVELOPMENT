import { Routes } from '@angular/router';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './components/employee-dashboard/employee-dashboard';
import { EmployeeList } from './components/employee-list/employee-list';
import { Login } from './components/login/login';
import { Unauthorized } from './components/unauthorized/unauthorized';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: Login, title: 'Login | Employee Management' },
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [roleGuard('ADMIN')],
    title: 'Admin Dashboard | Employee Management',
  },
  {
    path: 'admin/employees',
    component: EmployeeList,
    canActivate: [roleGuard('ADMIN')],
    title: 'Employees | Employee Management',
  },
  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
    canActivate: [roleGuard('EMPLOYEE')],
    title: 'Employee Dashboard | Employee Management',
  },
  { path: 'unauthorized', component: Unauthorized, title: 'Unauthorized' },
  { path: '**', redirectTo: 'login' },
];
