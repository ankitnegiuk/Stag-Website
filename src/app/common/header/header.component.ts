import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @Output() language: EventEmitter<any> = new EventEmitter();
  @Output() Currency: EventEmitter<any> = new EventEmitter();
  url = '';
  loggedIn: boolean = false;
  stateOptions: any;
  selectedLanguage: any;
  userData: any;
  currency: any;

  constructor(
    private router: Router,
    private translate: TranslateService,
    private route: ActivatedRoute,
    private svc: DatasaveService,
    private service: ServicesService,
    private metaService: Meta
  ) {
    if (this.svc.subsVar2 == undefined) {
      this.svc.subsVar2 = this.svc.
        invokeHeaderLangCngFn.subscribe((name: string) => {
          // console.log(name)
          var language: any = this.svc.getLang();
          // console.log(this.svc.getLang());
          var ln: any;
          if (lang.langName == 'English') {
            ln = 'en'
          } else if (lang.langName == 'Polish') {
            ln = 'pl'
          }
          // console.log(ln)
          this.onLanguageChange(ln);
        });
    }

    this.stateOptions = [
      { label: 'English', value: 'en' },
      { label: 'Polish', value: 'pl' }
    ]

    var lang: any = this.svc.getLang();
    this.selectedLanguage = {
      img: lang.img,
      langName: lang.langName
    }

    var ln: any;
    if (lang.langName == 'English') {
      ln = 'en'
    } else if (lang.langName == 'Polish') {
      ln = 'pl'
    }

    // this language will be used as a fallback when a translation isn't found in the current language
    translate.setDefaultLang(ln);

  }

  ngOnInit(): void {

    this.getCurrencyChange()

    this.url = this.router.url;
    if (localStorage.getItem('token')) {
      // this.loggedIn = true;
      var token = localStorage.getItem('token');
      this.service.getRequest(ApiUrl.userDetails).subscribe({
        next: (res: any) => {
          // console.log(res)
          localStorage.setItem('userData', JSON.stringify(res.data))
          this.userData = localStorage.getItem('userData')
          this.userData = JSON.parse(this.userData)
          // console.log(this.userData)
        },
        error: (err: any) => {
          // console.log(err)
        }
      })
    }

    if (localStorage.getItem('loggedIn')) {
      this.loggedIn = true;
    }



  }

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('loggedIn')
    localStorage.removeItem('userData')
    this.router.navigateByUrl('/login')
  }

  onLanguageChange(item: any) {
    if (item == 'en') {
      this.selectedLanguage = {
        img: '../../../assets/uk-flag.webp',
        langName: 'English',
      }
    } else if (item == 'pl') {
      this.selectedLanguage = {
        img: '../../../assets/poland-flag.webp',
        langName: 'Polish',
      }
    }
    this.language.emit(item);
    this.svc.changeLang(this.selectedLanguage)
    this.translate.use(item);
    this.svc.changeMessage(item);

    // changing route language with language change 
    this.redirectTo(this.router.url) // for  navbar routes
    this.redirect(this.route.snapshot.params['id']) // for individual and companies routes of dropdown

  }

  redirect(type: any) {
    if (type == 1) {
      if (this.selectedLanguage.langName == "English") {
        this.router.navigateByUrl('/individuals/1')
      } else if (this.selectedLanguage.langName == "Polish") {
        this.router.navigateByUrl('/klientindywidualny/1')
      }
      // this.router.navigateByUrl('/individuals/1');
    } else if (type == 2) {
      if (this.selectedLanguage.langName == "English") {
        this.router.navigateByUrl('/companies/2');
      } else if (this.selectedLanguage.langName == "Polish") {
        this.router.navigateByUrl('/klientkorporacyjny/2');
      }
      // this.router.navigateByUrl('/companies/2');
    }
  }

  redirectTo(path: any) {
    if (path == '/aboutUs' || path == '/onas') {
      if (this.selectedLanguage.langName == "English") {
        this.router.navigateByUrl('/aboutUs')
      } else if (this.selectedLanguage.langName == "Polish") {
        this.router.navigateByUrl('/onas')
      }
    }
    else if (path == '/contact-us' || path == '/Kontakt') {
      if (this.selectedLanguage.langName == "English") {
        this.router.navigateByUrl('/contact-us')
      } else if (this.selectedLanguage.langName == "Polish") {
        this.router.navigateByUrl('/Kontakt')
      }
    }
    else if (path == '/compatibility-list' || path == '/kombatybilnsc') {
      if (this.selectedLanguage.langName == "English") {
        this.router.navigateByUrl('/compatibility-list')
      } else if (this.selectedLanguage.langName == "Polish") {
        this.router.navigateByUrl('/kombatybilnsc')
      }
    }
    else if (path == '/blog' || path == '/blog') {
      if (this.selectedLanguage.langName == "English") {
        this.router.navigateByUrl('/blog')
      } else if (this.selectedLanguage.langName == "Polish") {
        this.router.navigateByUrl('/blog')
      }
    }
  }

  changeMetaTag() {
    this.metaService.updateTag({ name: 'keywords', content: '' });
    this.metaService.updateTag({ name: 'description', content: '' });

  }

  setCurrency(currency: string) {
    this.svc.changeCurrency(currency);
    localStorage.setItem('currency', currency);
    this.currency = currency;
  }


  getCurrencyChange() {
    this.svc.currentCurrecy.subscribe({
      next: (res: any) => {
        // console.log(res)
        this.currency = res;
        localStorage.setItem('currency', this.currency);
      },
      error: (err: any) => {
        // console.log(err)
      }
    })
  }

}
