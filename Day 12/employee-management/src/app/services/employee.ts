import { Injectable } from '@angular/core';
import { Employee } from '../models/employee';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  readonly employees: Employee[] = [
    {
      id: 201,
      name: 'Jordan Lee',
      email: 'employee@gmail.com',
      department: 'Engineering',
      jobTitle: 'Software Developer',
      tasks: [
        { id: 1, title: 'Review the account dashboard', status: 'Pending' },
        { id: 2, title: 'Update the user guide', status: 'In Progress' },
        { id: 3, title: 'Complete onboarding', status: 'Completed' },
      ],
    },
    {
      id: 202,
      name: 'Taylor Kim',
      email: 'taylor.kim@example.com',
      department: 'Engineering',
      jobTitle: 'Frontend Developer',
      tasks: [],
    },
    {
      id: 203,
      name: 'Morgan Diaz',
      email: 'morgan.diaz@example.com',
      department: 'Human Resources',
      jobTitle: 'HR Specialist',
      tasks: [],
    },
    {
      id: 204,
      name: 'Casey Patel',
      email: 'casey.patel@example.com',
      department: 'Finance',
      jobTitle: 'Financial Analyst',
      tasks: [],
    },
    {
      id: 205,
      name: 'Riley Chen',
      email: 'riley.chen@example.com',
      department: 'Marketing',
      jobTitle: 'Marketing Coordinator',
      tasks: [],
    },
  ];

  getEmployeeByEmail(email: string): Employee | undefined {
    return this.employees.find((employee) => employee.email === email);
  }
}
