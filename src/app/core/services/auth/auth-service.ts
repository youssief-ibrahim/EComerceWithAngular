import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { PlatformService } from '../platform/platform-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

private readonly  _HttpClient=inject(HttpClient);
private readonly _Router=inject(Router);
private readonly platformService=inject(PlatformService);
isLogged = signal<boolean>(false);
userData =signal<any>(null);

  signUp(data:object):Observable<any>{
    return this._HttpClient.post(`${environment.baseUrl}/api/v1/auth/signup`,data)
  }
  signIn(data:object):Observable<any>{
    return this._HttpClient.post(`${environment.baseUrl}/api/v1/auth/signin`,data)
  }
  forgotPassword(data:object):Observable<any>{
    return this._HttpClient.post(`${environment.baseUrl}/api/v1/auth/forgotPasswords`,data)
  }
  resetCode(data:object):Observable<any>{
    return this._HttpClient.post(`${environment.baseUrl}/api/v1/auth/verifyResetCode`,data)
  }
   ResetPassword(date:object):Observable<any>{
    return this._HttpClient.put(environment.baseUrl +`/api/v1/auth/resetPassword`,date);
  }

  saveUserData():void{
    if(this.platformService.isBrowser())
    {
    let token=localStorage.getItem("userToken");
      if(token)
      {
       this.userData.set(jwtDecode(token));
      }
    }
  }

  logOut():void{
    localStorage.removeItem("userToken");
    localStorage.removeItem("freshUser");
    this.userData.set(null);
    this.isLogged.set(false);
    //call api End Point to rempve token from backend 
    this._Router.navigate(["/login"]);
  }
  

}
