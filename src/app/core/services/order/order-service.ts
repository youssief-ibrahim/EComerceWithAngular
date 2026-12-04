import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
 private readonly httpClient=inject(HttpClient)
   private platformId = inject(PLATFORM_ID);

  myheader: any = {
    token: isPlatformBrowser(this.platformId)
      ? localStorage.getItem('userToken')
      : ''
  };
  createcashorder(paymentId:string,shippingDetalis:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl+`/api/v1/orders/${paymentId}`,
      {
        "shippingAddress":shippingDetalis
      },
      {
        headers:this.myheader
      }
    );
  }
  createvisaorder(paymentId:string,shippingDetalis:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl+`/api/v1/orders/checkout-session/${paymentId}?${environment.url}`,
      {
        "shippingAddress":shippingDetalis
      },
      {
        headers:this.myheader
      }
    );
  }
   getUserOrder(userId:string): Observable<any> {
    return this.httpClient.get(environment.baseUrl +`/api/v1/orders/user/${userId}`);
  }
}
