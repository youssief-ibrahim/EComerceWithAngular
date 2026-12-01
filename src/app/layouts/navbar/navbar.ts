import { Component, computed, inject, OnInit, PLATFORM_ID, Signal } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth-service';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
   private readonly authService = inject(AuthService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  logged:Signal<boolean> = computed(() => this.authService.isLogged());

  isMenuOpen = false;
 
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    if(this.logged())
     this.authService.isLogged.set(true);
  }

  logOut(): void {
    this.authService.logOut();
  }
}
