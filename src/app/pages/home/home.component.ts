import { Component, Input, OnInit } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';
import { MatBottomSheet, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { CookiesPageComponent } from '../cookies-page/cookies-page.component';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {


  constructor(
    private service: ServicesService,
    private svc: DatasaveService,
    private _bottomSheet: MatBottomSheet,
    private titleService: Title,
    private metaService: Meta,
    private router: Router
  ) { }

  bottomsheet: any;
  faq: any;
  lang: any;
  text: any;
  // owl carousel
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: true,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: false
  }

  ngOnInit(): void {

    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
      this.metaData();
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
      this.metaData();
    }
    this.getFaq();
  }

  getFaq() {
    var obj = {
      "language": this.lang,
      "display": 'home',
    }
    this.service.postRequest(ApiUrl.faq, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.faq = res.data
        } else {
        }
      },
      error: (err: any) => {
      }
    })
  }

  languageChange(lang: any) {
    this.lang = lang
    this.getFaq();
  }

  redirect(data: any) {
    if (this.lang == 'en') {
      var searched = data.search("COMPATIBILITY LIST");
      if (searched) {
        this.text = data.replace("COMPATIBILITY LIST", `<a class="text-decoration-none" href="https://stag-shop.com/#/compatibility-list" target="_blank">COMPATIBILITY LIST</a>`)
      }
      return this.text
    } else if (this.lang == 'pl') {
      var searched = data.search("LISTA KOMPATYBILNOŚCI");
      if (searched) {
        this.text = data.replace("LISTA KOMPATYBILNOŚCI", `<a class="text-decoration-none" href="https://stag-shop.com/#/compatibility-list" target="_blank">LISTA KOMPATYBILNOŚCI</a>`)
      }
      return this.text
    }
  }

  appStore() {
    window.open('https://apps.apple.com/in/app/stag-digital-business-card/id6448947007')
  }

  playStore() {
    window.open('https://play.google.com/store/apps/details?id=com.devherds.stag')
  }

  metaData() {
    if (this.lang == 'en') {
      this.metaService.updateTag({ name: 'keywords', content: 'Stag Cards - Your store for the best NFC cards and products' })
      this.metaService.updateTag({ name: 'description', content: 'Stag Cards - Your store for the best NFC cards and products. We offer products for businesses, corporations, and individual customers. Check out our new arrivals.' })
    } else if (this.lang == 'pl') {
      this.metaService.updateTag({ name: 'keywords', content: 'Stag Cards - Twój sklep z najlepszymi kartami i produtkami NFC' })
      this.metaService.updateTag({ name: 'description', content: 'Stag Cards - Twój sklep z najlepszymi kartami w technologii NFC. Posiadamy produkty dla firm, korporacji oraz klientów indywidualnych. Zobacz nasze nowości' })
    }
  }

}
