import { Component, OnInit } from '@angular/core';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';
import { TranslateService } from '@ngx-translate/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-terms-and-condition',
  templateUrl: './terms-and-condition.component.html',
  styleUrls: ['./terms-and-condition.component.scss'],
})
export class TermsAndConditionComponent implements OnInit {
  lang: any;
  data: any;
  id: any;
  device: any;
  showPanel: any;
  tm: any;

  constructor(
    private svc: DatasaveService,
    private service: ServicesService,
    private translate: TranslateService,
    private location: Location,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.url;
    var y = this.id[2].path;
    if (this.id[2].path == 'web') {
      this.showPanel = true;
      this.device = 'web';
      this.lang = this.id[1].path;
    } else if (this.id[2].path == 'mobile') {
      this.showPanel = false;
      this.device = 'mobile';
      this.lang = this.id[1].path;
    } else if (this.id[2].path == 'website') {
      this.showPanel = false;
      this.device = 'web';
      this.tm = 'website';
      this.lang = this.id[1].path;
    }

    this.translate.use(this.lang);

    this.service.getRequest(ApiUrl.termsAndConditions + this.lang).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.data = res?.data?.description;
        }
      },
      error: (err: any) => {
      },
    });
    var ToCheckAndReDirect: any;
    this.svc.currentMessage.subscribe({
      next: (res: any) => {
        ToCheckAndReDirect = res;

        if (ToCheckAndReDirect == 'en') {
          var id = 'en'
          var id1 = 'web'
          this.router.navigate(['../../../termsAndCondition', id, id1], { relativeTo: this.route, });
          this.lang = 'en'
        } else if (ToCheckAndReDirect == 'pl') {
          var id = 'pl'
          var id1 = 'web'
          this.router.navigate(['../../../termsAndCondition', id, id1], { relativeTo: this.route, });
          this.lang = 'pl'
        }
      },
    });
  }

  backBtn() {
    this.location.back();
  }

  composeEmail(email: any) {
    const recipientEmail = email;
    const mailtoLink = `mailto:${recipientEmail}`;
    window.open(mailtoLink);
  }

  redirectTermsandConditionPage(){
    this.router.navigateByUrl(`/termsAndCondition/${this.lang}/web`);
    if(this.lang=='en'){
    window.location.href = "https://stagnfc.com/#/termsAndCondition/en/web"
  }else if(this.lang=='pl'){
    window.location.href = "https://stagnfc.com/#/termsAndCondition/pl/web"

  }
}

  redirectPrivacyPolicyPage() {
    this.router.navigateByUrl(`/privacyPolicy/${this.lang}/mobile`);
    if(this.lang =='en'){
      window.location.href = "https://stagnfc.com/#/privacyPolicy/en/mobile"
    }else if(this.lang =='pl'){
      window.location.href = "https://stagnfc.com/#/privacyPolicy/pl/mobile"

    }
  }

  redirectPrivacyPolicyPageWeb() {
    this.router.navigateByUrl(`/privacyPolicy/${this.lang}/web`);
    if(this.lang =='en'){
      window.location.href = "https://stagnfc.com/#/privacyPolicy/en/mobile"
    }else if(this.lang =='pl'){
      window.location.href = "https://stagnfc.com/#/privacyPolicy/pl/mobile"

    }
  }




  ngOnDestroy() {
    // deleting localstorage 'bottom' to show bottom sheet
    if (this.tm == 'website') {
      localStorage.removeItem('bottom');
      this.svc.callApp();
    }
  }
}
