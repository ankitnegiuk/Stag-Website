import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { DatasaveService } from 'src/app/shared/datasave.service';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss']
})
export class PrivacyPolicyComponent implements OnInit {

  lang: any;
  id: any;
  device: any;

  constructor(
    private route: ActivatedRoute,
    private svc: DatasaveService,
    private translate: TranslateService,
    private router: Router

  ) { }


  ngOnInit(): void {

    this.id = this.route.snapshot.url;
    this.lang = this.id[1].path;
    this.device = this.id[2].path;
    this.translate.use(this.lang);


  }

  composeEmail(email: any) {
    const recipientEmail = email;

    const mailtoLink = `mailto:${recipientEmail}`;
    window.open(mailtoLink);
  }

  redirectTermsandConditionPage(){
    this.router.navigateByUrl(`/termsAndCondition/${this.lang}/web`);
    window.location.href = "https://stagnfc.com/#/termsAndCondition/en/web"
  
  }

  ngOnDestroy() {

    // deleting localstorage 'bottom' to show bottom sheet
    localStorage.removeItem('bottom')
    this.svc.callApp();

  }

}
