import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { PlatformService } from '../services/platform/platform-service';

export const headerInterceptor: HttpInterceptorFn = (req, next) =>
{
   const _PlatformService = inject(PlatformService);

  if (_PlatformService.isBrowser()) {

    const usertoken = localStorage.getItem('userToken');
    const headeritems= req.url.includes('cart') ||req.url.includes('wishlist') ||req.url.includes('orders');
    if (usertoken && headeritems){
        req = req.clone({
        setHeaders: { token: usertoken }
      });
    }
  }

  return next(req);
};
