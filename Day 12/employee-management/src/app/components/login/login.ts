import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  async login(): Promise<void> {
    const user = this.auth.login(this.email, this.password);
    if (!user) {
      this.errorMessage = 'Invalid email or password. Please try again.';
      return;
    }

    this.errorMessage = '';
    await this.router.navigateByUrl(
      user.role === 'ADMIN' ? '/admin/dashboard' : '/employee/dashboard',
    );
  }
}
