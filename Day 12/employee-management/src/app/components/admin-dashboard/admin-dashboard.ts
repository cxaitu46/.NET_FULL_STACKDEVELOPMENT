import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeList } from '../employee-list/employee-list';
import { AuthService } from '../../services/auth';
import { EmployeeService } from '../../services/employee';

@Component({
  imports: [CommonModule, EmployeeList],
  selector: 'app-admin-dashboard',
  styleUrl: './admin-dashboard.css',
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {
  constructor(
    readonly auth: AuthService,
    readonly employeeService: EmployeeService,
  ) {}
}
