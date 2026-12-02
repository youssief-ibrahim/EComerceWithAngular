import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  _HttpClient=inject(HttpClient)

  private platformId = inject(PLATFORM_ID);

  myheader: any = {
    token: isPlatformBrowser(this.platformId)
      ? localStorage.getItem('userToken')
      : ''
  };
  addProductToCart(id:string):Observable<any>{
    return this._HttpClient.post(`${environment.baseUrl}/api/v1/cart`,
      {
        // body
        "productId": id
      },
      {
        headers:this.myheader
      }
    )
  }
  getProductOfCartt():Observable<any>{
    return this._HttpClient.get(`${environment.baseUrl}/api/v1/cart`,{
      headers:this.myheader
    })
  }
  removeSpacfecProduct(id:string):Observable<any>{
    return this._HttpClient.delete(`${environment.baseUrl}/api/v1/cart/${id}`,{
      headers:this.myheader
    })
  }
  updateProductQuintity(id:string,countnun:number):Observable<any>{
    return this._HttpClient.put(`${environment.baseUrl}/api/v1/cart/${id}`,
      {
        "count": countnun
      },
      {
      headers:this.myheader
      }
    )
  }
  clearCartItem():Observable<any>{
    return this._HttpClient.delete(`${environment.baseUrl}/api/v1/cart`,{
      headers:this.myheader
    })
  }
}
