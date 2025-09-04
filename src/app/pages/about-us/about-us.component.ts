import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DatasaveService } from 'src/app/shared/datasave.service';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent implements OnInit {

  lang: any;

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private svc: DatasaveService

  ) { }

  ngOnInit(): void {

    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
      this.metaData();
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
      this.metaData();
    }

  }

  metaData() {
    if (this.lang == 'en') {
      this.metaService.updateTag({ name: 'keywords', content: 'About Us - Stag Cards' })
      this.metaService.updateTag({ name: 'description', content: 'Stag Cards - We create virtual business cards that help you showcase yourself and your company.' })
    } else if (this.lang == 'pl') {
      this.metaService.updateTag({ name: 'keywords', content: 'O Nas – Stag Cards' })
      this.metaService.updateTag({ name: 'description', content: 'Stag Cards - Tworzymy wirtualne wizytówki, dzięki którym zaprezentujesz siebie i swoją firmę' })
    }
  }

}
