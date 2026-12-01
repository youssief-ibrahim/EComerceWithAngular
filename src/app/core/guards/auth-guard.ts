import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PlatformService } from '../services/platform/platform-service';

export const authGuard: CanActivateFn = (route, state) => {
  const platformService=inject(PlatformService);
  const router=inject(Router);

  if(platformService.isBrowser())
  {
    let token=localStorage.getItem("userToken");
        if(token)
        {
          return true;
        }
        else 
        {
          router.navigate(["/login"]);
          return false;
        }
  }
  return true;
};
