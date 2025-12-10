import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);

  registerForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    role: ['user', Validators.required]
  });

  onSubmit() {
    if (this.registerForm.valid) {
      const val = this.registerForm.value;
      this.authService.register({
        username: val.username!,
        password: val.password!,
        role: val.role as 'admin' | 'user'
      }).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}
