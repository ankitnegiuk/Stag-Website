import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DatasaveService } from 'src/app/shared/datasave.service';

@Component({
  selector: 'app-privacy-policy-website',
  templateUrl: './privacy-policy-website.component.html',
  styleUrls: ['./privacy-policy-website.component.scss']
})
export class PrivacyPolicyWebsiteComponent implements OnInit {

  lang: any;
  constructor(
    private svc: DatasaveService,
    private router: Router

  ) { }

  ngOnInit(): void {
    this.getLanguageChange();
  }

  composeEmail(email: any) {
    const recipientEmail = email;

    const mailtoLink = `mailto:${recipientEmail}`;
    window.open(mailtoLink);
  }

  getLanguageChange() {
    this.svc.currentMessage.subscribe({
      next: (res: any) => {
        // console.log(res)
        if (res.length) {
          this.lang = res;
        } else {
          this.lang = 'en';
        }
      },
      error: (err: any) => {
        // console.log(err)
      }
    })
  }

redirectTermsandConditionPage(){
  this.router.navigateByUrl(`/termsAndCondition/${this.lang}/web`);
  window.location.href = "https://stagnfc.com/#/termsAndCondition/en/web"

}

}
