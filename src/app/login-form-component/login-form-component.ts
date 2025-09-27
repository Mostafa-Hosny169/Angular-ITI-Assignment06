import { CommonModule, JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink , Router } from '@angular/router';
import { Auth } from '../services/auth';



@Component({
  selector: 'app-login-form-component',
  imports: [RouterLink , JsonPipe , CommonModule,ReactiveFormsModule],
  templateUrl: './login-form-component.html',
  styleUrl: './login-form-component.css'
})
export class LoginFormComponent {
loginForm: FormGroup;
  loginData: any = null;

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }
  authentication = inject(Auth)
  router = inject(Router)


  get f() {
    return this.loginForm.controls;
  }


  resetForm() {
    this.loginForm.reset();
    // this.loginData = null;
  }

  onSubmit() {
    if (this.loginForm.invalid) return;
    const { email, password } = this.loginForm.value;

  this.authentication.login(email, password).subscribe({
    next: () => {
      console.log("Login success");
      alert("Logged in successfully");
      this.router.navigate(['/Home']); 
      this.resetForm();
    },
    error: (err) => {
      console.error("Login failed", err);
      alert("Invalid credentials");
    }
  });
}
}
