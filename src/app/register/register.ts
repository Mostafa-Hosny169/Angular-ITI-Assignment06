import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [
    CommonModule,
    FormsModule, 
    ReactiveFormsModule,
    RouterLink
],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register{
  registerForm: FormGroup;
  submitted = false;
  registeredData: any = null;

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/)
      ]],
      mobiles: this.fb.array([
        this.fb.control('', [Validators.required, Validators.pattern(/^(01)[0-9]{9}$/)])
      ]),
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  get f() { return this.registerForm.controls; }
  get mobiles() { return this.registerForm.get('mobiles') as FormArray; }

  addMobile() {
    this.mobiles.push(this.fb.control('', [Validators.required, Validators.pattern(/^(01)[0-9]{9}$/)]));
  }

  removeMobile(i: number) {
    if (i > 0) this.mobiles.removeAt(i);
  }

  passwordMatchValidator(form: AbstractControl) {
    const pass = form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  resetForm() {
    this.registerForm.reset();
    this.mobiles.clear();
    this.addMobile();
    // this.registeredData = null;
    this.submitted = false;
  }

  onSubmit() {
    this.submitted = true;
    if (this.registerForm.invalid) return;
    this.registeredData = this.registerForm.value;
    this.resetForm();
  }
}
