import { Component, OnInit } from '@angular/core';
import { DatasaveService } from 'src/app/shared/datasave.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  lang: any;
  constructor(private svc: DatasaveService) { }

  ngOnInit(): void {
    var ln: any = this.svc.getLang();
    if (ln.langName == 'English') {
      this.lang = 'en';
    } else if (ln.langName == 'Polish') {
      this.lang = 'pl';
    }
    // console.log(ln);
    // console.log(this.lang);
    var any: any;
    this.svc.currentMessage.subscribe(
      (message: any) => ((
        this.lang = message
        // console.log(message)

      ))
    );
    if (this.lang != 'en' || this.lang != 'pl') {
      this.lang = 'en';
    }
  }

  appStore() {
    window.open('https://apps.apple.com/in/app/stag-digital-business-card/id6448947007')
  }

  playStore() {
    window.open('https://play.google.com/store/apps/details?id=com.devherds.stag')
  }

}
