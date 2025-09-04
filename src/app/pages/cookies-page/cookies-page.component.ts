import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { MatBottomSheet, MatBottomSheetRef } from '@angular/material/bottom-sheet';
@Component({
  selector: 'app-cookies-page',
  templateUrl: './cookies-page.component.html',
  styleUrls: ['./cookies-page.component.scss']
})
export class CookiesPageComponent implements OnInit {

  lang: any;

  constructor(
    private svc: DatasaveService,
    private router: Router,
    private _bottomSheetRef: MatBottomSheetRef<CookiesPageComponent>
  ) { }

  ngOnInit(): void {

    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
    }
  }

  redirect1() {
    // set localstorage true to not show bottom sheet in only privacy policy component
    localStorage.setItem('bottom', 'true')
    this._bottomSheetRef.dismiss();
    this.router.navigateByUrl(`/termsAndCondition/${this.lang}/website`);
  }

  redirect2() {
    // set localstorage true to not show bottom sheet in only privacy policy component
    localStorage.setItem('bottom', 'true')
    this._bottomSheetRef.dismiss();
    this.router.navigateByUrl(`/privacyPolicy/${this.lang}/web`);
  }

  decline() {
    // set localstorage false to not show bottom sheet
    localStorage.setItem('bottom', 'false')
    this._bottomSheetRef.dismiss();
  }

  accept() {
    // set localstorage true to not show bottom sheet
    localStorage.setItem('bottom', 'true')
    this._bottomSheetRef.dismiss();
  }

}
