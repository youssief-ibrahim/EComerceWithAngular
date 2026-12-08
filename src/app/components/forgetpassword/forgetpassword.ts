import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth-service';
import { Router, RouterLink } from '@angular/router';
import {FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-forgetpassword',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgetpassword.html',
  styleUrl: './forgetpassword.css',
})
export class Forgetpassword {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  step = signal<number>(1);

  verifyEmail: FormGroup = new FormGroup({
    email:new FormControl('', [Validators.required, Validators.email])
  });
  verifyCode: FormGroup = new FormGroup(
  {
   resetCode:new FormControl( '', [Validators.required])
  });
  verifyPassword: FormGroup = new FormGroup(
    {
      email:new FormControl('', [Validators.required, Validators.email]),
      newPassword: new FormControl('', [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)])
    }
  );

  verifyEmailSubmit():void{
    if (this.verifyEmail.valid) {
    let emailValue=this.verifyEmail.get("email")?.value;
    this.verifyPassword.get("email")?.patchValue(emailValue);
   this.authService.forgotPassword(this.verifyEmail.value).subscribe({
    next:(value)=> {
      if(value.statusMsg==="success") this.step.set(2);
    },
   })
  }
  else{
    this.verifyEmail.markAllAsTouched();
  }
}

 verifyCodeSubmit():void{
    if (this.verifyCode.valid) {
   this.authService.resetCode(this.verifyCode.value).subscribe({
    next:(value)=> {
      console.log(value);
      if(value.status==="Success")  this.step.set(3);
    },
   })
  }
  else{
    this.verifyEmail.markAllAsTouched();
  }
}

 verifyPasswordSubmit():void{
    if (this.verifyPassword.valid) {
   this.authService.ResetPassword(this.verifyPassword.value).subscribe({
    next:(value)=> {
      this.router.navigate(["/login"]);
    },
   })
  }
  else{
    this.verifyPassword.markAllAsTouched();
  }
}
goBackToStepOne():void{
   this.step.set(1);
   this.verifyCode.reset();
}
}
