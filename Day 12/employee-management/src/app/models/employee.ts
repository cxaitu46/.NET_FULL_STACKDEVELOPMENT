export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface EmployeeTask {
  id: number;
  title: string;
  status: TaskStatus;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  jobTitle: string;
  tasks: EmployeeTask[];
}
