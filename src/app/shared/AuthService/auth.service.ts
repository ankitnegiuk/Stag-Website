import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  static token: any;
  constructor(private router: Router,) { }

  token = localStorage.getItem("token");

  isLoggedIn() {

    const token = localStorage.getItem("token");
    // const Res = (localStorage.getItem("RES")); 

    if (!token) {
      return false;
    } else {
      return true;

    }
  }
  // && Res =="false"

  public getUserToken() {
    const token = localStorage.getItem("token");
    return token;
  }



}
