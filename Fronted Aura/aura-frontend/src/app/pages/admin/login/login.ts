import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../services/api';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private api: ApiService, private router: Router) {}

  login() {
    this.loading = true;
    this.error = '';
    this.api.login(this.email, this.password).subscribe({
    next: (res) => {

  console.log(res);

  localStorage.setItem('token', res.token);

  this.router.navigate(['/admin/dashboard']);
},
      error: () => {
        this.error = 'Invalid email or password';
        this.loading = false;
      }
    });
  }
}