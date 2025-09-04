import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';
import { CookiesPageComponent } from '../cookies-page/cookies-page.component';
import { MatBottomSheet } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-order-modal',
  templateUrl: './order-modal.component.html',
  styleUrls: ['./order-modal.component.scss']
})
export class OrderModalComponent implements OnInit {

  paymentId: any;
  _id: any
  cardDetails: any;
  status: any;
  statusUrl: any;
  orderId: any;
  token: any;
  accessToken: any;
  loggin: any;
  language: any;
  currency: any;
  constructor(
    private svc: DatasaveService,
    private service: ServicesService,
    private toastr: ToastrService,
    private router: Router,
    private spinner: NgxSpinnerService,
    private bottomSheet: MatBottomSheet
  ) {

  }

  ngOnInit(): void {
    this.spinner.show();

    // close bottom sheet
    let sheetRef = this.bottomSheet.open(CookiesPageComponent);
    sheetRef.dismiss();

    // get currency
    this.currency = localStorage.getItem('currency');

    // get current lang
    this.language = localStorage.getItem('language')
    // console.log(this.language)

    this.loggin = localStorage.getItem('loggedIn')
    this.accessToken = localStorage.getItem('access_token')
    this._id = localStorage.getItem('_id')
    this.orderId = localStorage.getItem('orderId')
    this.service.getRequest(ApiUrl.checkOrderStatus + this.orderId + '/' + this.accessToken).subscribe({
      next: (res: any) => {
        // console.log(res)
        if (res.orders && res.orders.length && res.orders[0].status == "COMPLETED") {
          this.statusUrl = "/assets/shipping-card/order success.png";
          this.status = true;
          this.placeOrder();
        } else {
          this.statusUrl = "/assets/shipping-card/order failed.png";
          this.status = false;
          this.spinner.hide();
        }
        this.placeOrder();
        this.statusUrl = "/assets/shipping-card/order success.png";
        this.spinner.hide();
      },
      error: (err: any) => {
      }
    })

  }

  placeOrder() {
    this.spinner.hide();
    var obj = {
      "paymentId": this.orderId,
      "currentLang": this.language,
      "currency": this.currency,
    }
    this.service.postRequest(ApiUrl.placeOrder + this._id, obj).subscribe({
      next: (res: any) => {
        // clearing extra localstorage 
        localStorage.removeItem('access_token');
        localStorage.removeItem('extOrderId');
        localStorage.removeItem('totalPrice');
        localStorage.removeItem('_id');
        localStorage.removeItem('orderId');
        localStorage.removeItem('language');
      },
      error: (err: any) => {
      }
    })
  }

  ngOnDestroy() {

  }

}
