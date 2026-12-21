import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { computed } from '@angular/core';
import { AuthService } from '../../services/auth';
import { EmployeeService } from '../../services/employee';

@Component({
  imports: [CommonModule],
  selector: 'app-employee-dashboard',
  styleUrl: './employee-dashboard.css',
  templateUrl: './employee-dashboard.html',
})
export class EmployeeDashboard {
  readonly employee = computed(() => {
    const user = this.auth.currentUser();
    return user ? this.employeeService.getEmployeeByEmail(user.email) : undefined;
  });

  constructor(
    private readonly auth: AuthService,
    private readonly employeeService: EmployeeService,
  ) {}
}
