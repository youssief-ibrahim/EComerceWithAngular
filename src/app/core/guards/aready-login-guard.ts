import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PlatformService } from '../services/platform/platform-service';

export const areadyLoginGuard: CanActivateFn = (route, state) => {
    const platformService=inject(PlatformService);
  const router=inject(Router);

  if(platformService.isBrowser())
  {
    let token=localStorage.getItem("userToken");
        if(token)
        {
          router.navigate(["/home"]);
          return false;
        }
        else 
        {
          return true;
        }
  }
  return true;
};
