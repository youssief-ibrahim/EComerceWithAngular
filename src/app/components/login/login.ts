import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  
  private readonly _FormBuilder=inject(FormBuilder)
  private readonly authService=inject(AuthService)
  private readonly router = inject(Router);

    loginForm: FormGroup = this._FormBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ],
    ],
  });

submitForm(): void {
    if (this.loginForm.valid) {
      // console.log(this.loginForm.value);
      this.authService.signIn(this.loginForm.value).subscribe((res) => {
        if (res.message == 'success') {
          localStorage.setItem('userToken', res.token);
          localStorage.setItem('freshUser', JSON.stringify(res.user));   // name email role
          this.authService.isLogged.set(true);
          console.log(this.authService.isLogged());
          this.authService.saveUserData();  // id name role creareat expirat
          // this.cartService.syncCartToServer();
          // this.syncWishlist();
          this.router.navigate(['/']);
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }


  

}
