import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ServicesService {

  baseUrl: string = environment.baseUrl

  constructor(
    private httpClient: HttpClient,
  ) { }


  //********** Api Requests************

  getRequest(url: any) {
    return this.httpClient.get(this.baseUrl + url);
  }

  postRequest(url: any, data: any) {
    return this.httpClient.post(this.baseUrl + url, data)
  }

  putRequest(url: any, data: any) {
    return this.httpClient.put(this.baseUrl + url, data)
  }

  deleteRequest(url: any) {
    return this.httpClient.delete(this.baseUrl + url)
  }

  deleteAccountReq(url: any, data:any) {
    return this.httpClient.post(this.baseUrl + url, data)
  }

}
