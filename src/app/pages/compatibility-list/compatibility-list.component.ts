import { Component, OnInit } from '@angular/core';
import { ServicesService } from 'src/app/shared/services.service';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { Meta, Title } from '@angular/platform-browser';
import { DatasaveService } from 'src/app/shared/datasave.service';
@Component({
  selector: 'app-compatibility-list',
  templateUrl: './compatibility-list.component.html',
  styleUrls: ['./compatibility-list.component.scss']
})
export class CompatibilityListComponent implements OnInit {

  compatibililtyListData: any;
  lang: any;

  constructor(
    private service: ServicesService,
    private titleService: Title,
    private metaService: Meta,
    private svc: DatasaveService
  ) { }

  ngOnInit(): void {

    this.getCompatibililtyList();

    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
      this.metaData();
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
      this.metaData();
    }

  }

  getCompatibililtyList() {
    this.service.getRequest(ApiUrl.compatibilityList).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.compatibililtyListData = res.data
        } else {
        }
      },
      error: (err: any) => {
      }
    })
  }

  metaData() {
    if (this.lang == 'en') {
      this.metaService.updateTag({ name: 'keywords', content: 'Compatibility Information - Stag Cards' })
      this.metaService.updateTag({ name: 'description', content: 'See if our NFC card is compatible with your device. Check the compatibility of NFC cards with the most popular systems.' })
    } else if (this.lang == 'pl') {
      this.metaService.updateTag({ name: 'keywords', content: 'Informacje na temat Kompatybilności - Stag Cards' })
      this.metaService.updateTag({ name: 'description', content: 'Zobacz czy nasza karta NFC pasuje do Twojego urządzenia. Kompatybilność kart NFC z najpopualrniejszymi systemami.' })
    }
  }

}
