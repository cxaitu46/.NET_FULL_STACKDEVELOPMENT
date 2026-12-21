import { Injectable, signal } from '@angular/core';
import { User, UserRole } from '../models/user';

const STORAGE_KEY = 'employee-management-user';

interface Credential {
  password: string;
  name: string;
  role: UserRole;
}

const CREDENTIALS: Record<string, Credential> = {
  'admin@gmail.com': { password: 'Admin@123', name: 'Alex Morgan', role: 'ADMIN' },
  'employee@gmail.com': {
    password: 'Employee@123',
    name: 'Jordan Lee',
    role: 'EMPLOYEE',
  },
};

function isUser(value: unknown): value is User {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const user = value as Record<string, unknown>;
  return (
    typeof user['email'] === 'string' &&
    typeof user['name'] === 'string' &&
    (user['role'] === 'ADMIN' || user['role'] === 'EMPLOYEE')
  );
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly currentUser = signal<User | null>(this.readStoredUser());

  login(email: string, password: string): User | null {
    const normalizedEmail = email.trim().toLowerCase();
    const credential = CREDENTIALS[normalizedEmail];
    if (!credential || credential.password !== password) {
      return null;
    }

    const user: User = {
      email: normalizedEmail,
      name: credential.name,
      role: credential.role,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    this.currentUser.set(user);
    return user;
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.currentUser.set(null);
  }

  private readStoredUser(): User | null {
    const storedValue = localStorage.getItem(STORAGE_KEY);
    if (!storedValue) {
      return null;
    }

    let parsedValue: unknown;
    try {
      parsedValue = JSON.parse(storedValue);
    } catch (error) {
      if (!(error instanceof SyntaxError)) {
        throw error;
      }
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    if (!isUser(parsedValue)) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsedValue;
  }
}
