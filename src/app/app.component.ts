import { Component, HostListener } from '@angular/core';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { MatBottomSheet, MatBottomSheetConfig, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { CookiesPageComponent } from './pages/cookies-page/cookies-page.component';
import { ActivatedRoute, Router } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { Location } from '@angular/common';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = 'STAG';

  constructor(
    private _bottomSheet: MatBottomSheet,
    private svc: DatasaveService,
    private router: Router,
    private metaService: Meta,
    private titleService: Title,
    private location: Location
  ) {

    // for temporary purpose to solve the http issue we want "https" on google search
    // const currentURL = window.location.href;
    // // console.log(currentURL);
    // if (currentURL == "https://stag-shop.com/#/" || currentURL == "https://stag-shop.com/") {
    //   window.location.href = "https://stagnfc.com/#/"
    // }

  }

  ngOnInit(): void {

    this.setMetaData();

    if (this.svc.subsVar == undefined) {
      this.svc.subsVar = this.svc.callFn.subscribe((name: string) => {
        var bottom: any = localStorage.getItem('bottom');

        if (bottom == null) {
          setTimeout(() => {
            this.openBottomSheet();
          }, 100)
        }
      });
    }

    var bottom: any = localStorage.getItem('bottom');
    if (bottom == null) {
      setTimeout(() => {
        this.openBottomSheet();
      }, 100)
    }
  }

  openBottomSheet(): void {

    var config: MatBottomSheetConfig = {
      panelClass: 'custom-bottom-sheet',
      hasBackdrop: true,
      disableClose: true
    };

    var bottomSheetRef: any = this._bottomSheet.open(CookiesPageComponent, config);
    bottomSheetRef.disableClose;
  }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    event.stopPropagation();
  }

  setMetaData() {
    this.titleService.setTitle(this.title);
    this.metaService.addTag({ name: 'author', content: 'STAGNFC' })
    this.metaService.addTag({ name: 'robots', content: 'index, follow' })
  }

}
