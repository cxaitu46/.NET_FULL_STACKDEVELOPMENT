export type UserRole = 'ADMIN' | 'EMPLOYEE';

export interface User {
  email: string;
  name: string;
  role: UserRole;
}
