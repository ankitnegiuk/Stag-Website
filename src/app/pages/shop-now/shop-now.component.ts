import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { ServicesService } from 'src/app/shared/services.service';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { environment } from 'src/environments/environment';
import { NgxSpinnerService } from 'ngx-spinner';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { Meta } from '@angular/platform-browser';
@Component({
  selector: 'app-shop-now',
  templateUrl: './shop-now.component.html',
  styleUrls: ['./shop-now.component.scss']
})
export class ShopNowComponent implements OnInit {

  imgBaseUrl = environment.imgBaseUrl
  productType: any
  type: any = 1;
  productData: any;
  showMore: boolean = false;
  lang: any;
  currency: any;

  constructor(
    private route: ActivatedRoute,
    private service: ServicesService,
    private spinner: NgxSpinnerService,
    private svc: DatasaveService,
    private metaService: Meta
  ) {

  }

  ngOnInit(): void {
    this.spinner.show();
    this.getCurrencyChange();
    this.type = this.route.snapshot.paramMap.get('id')
    if (this.type == 1) {
      this.productType = 1;
    } else if (this.type == 2) {
      this.productType = 2;
    }
    this.getProducts();


    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
      this.metaData();
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
      this.metaData();
    }


  }

  getProducts() {
    var obj = {
      "type": this.productType
    }
    this.service.postRequest(ApiUrl.getproducts, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.productData = res;
        }
        else {
        }
        this.spinner.hide();
      },
      error: (err: any) => {
        this.spinner.hide();
      }
    })
  }

  savePrice(pricePLN: any, priceEURO: any, priceUSD: any) {
    pricePLN = parseFloat(pricePLN.toFixed(2))
    priceEURO = parseFloat(priceEURO.toFixed(2))
    priceUSD = parseFloat(priceUSD.toFixed(2))
    localStorage.setItem('cardPricePLN', pricePLN)
    localStorage.setItem('cardPriceEURO', priceEURO)
    localStorage.setItem('cardPriceUSD', priceUSD)
  }

  CheckPosition(i: number, item: string, data: any) {
    let pos
    let classes = ['leftPosition', 'centerPosition', 'rightPosition']
    if (i == 1) {
      pos = ['topLeft', 'topCenter', 'topRight']
    } else if (i == 2) {
      pos = ['midLeft', 'midCenter', 'midRight']
    }
    else if (i == 3) {
      pos = ['bottomLeft', 'bottomCenter', 'bottomRight']
    }

    let itempos: any = pos?.indexOf(data[item])

    if (itempos >= 0) return classes[itempos]
    else return ''
  }

  getOuterClass(i: number) {
    if (i > 1) return 'linehgt'
    else return ''
  }

  sendDescription(desc: any) {
    localStorage.setItem('cardDescription', desc)
  }

  metaData() {
    if (this.lang == 'en') {
      if (this.type == 1) {
        this.metaService.updateTag({ name: 'keywords', content: 'Buy NFC card for individual client - Stag Cards' })
        this.metaService.updateTag({ name: 'description', content: 'Buy an NFC card for an individual customer - showcase yourself in a modern way.' })
      } else if (this.type == 2) {
        this.metaService.updateTag({ name: 'keywords', content: 'Order NFC card for corporate client - Stag Cards' })
        this.metaService.updateTag({ name: 'description', content: 'Order an NFC card for a corporate customer - Stand out from your competitors and acquire more business contacts with NFC technology.' })
      }
    } else if (this.lang == 'pl') {
      if (this.type == 1) {
        this.metaService.updateTag({ name: 'keywords', content: 'Kup kartę NFC dla klienta indywidualnego - Stag Cards' })
        this.metaService.updateTag({ name: 'description', content: 'Kup kartę NFC dla klienta indywidualnego - zaprezentuj siebie w nowoczesny sposób' })
      } else if (this.type == 2) {
        this.metaService.updateTag({ name: 'keywords', content: 'Zamów kartę NFC dla klienta firmowego - Stag Cards' })
        this.metaService.updateTag({ name: 'description', content: 'Zamów kartę NFC dla klienta firmowego - Wyróźnij swoje przedsiębiorstwo i zdobywaj wiecej nowych kontaktów biznesowych dzięki technologii NFC' })
      }
    }
  }


  getCurrencyChange() {
    this.svc.currentCurrecy.subscribe({
      next: (res: any) => {
        this.currency = res;
      },
      error: (err: any) => {
      }
    })
  }

}
