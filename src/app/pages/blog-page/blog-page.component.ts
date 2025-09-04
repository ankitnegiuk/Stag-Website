import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ServicesService } from 'src/app/shared/services.service';
import { environment } from 'src/environments/environment';
import { DomSanitizer, Meta, SafeHtml } from '@angular/platform-browser';
import { DatasaveService } from 'src/app/shared/datasave.service';
@Component({
  selector: 'app-blog-page',
  templateUrl: './blog-page.component.html',
  styleUrls: ['./blog-page.component.scss']
})
export class BlogPageComponent implements OnInit {

  lang: any;
  blogContent: any;
  editorContent: SafeHtml | undefined;
  blogId: any;
  ImgBaseUrl: any = environment.imgBaseUrl;
  metaKeyword: any;
  metaDescription: any;

  constructor(
    private route: ActivatedRoute,
    private service: ServicesService,
    private spinner: NgxSpinnerService,
    private sanitizer: DomSanitizer,
    private svc: DatasaveService,
    private metaService: Meta
  ) { }

  ngOnInit(): void {
    this.spinner.show();
    this.blogId = this.route.snapshot.params['id'];
    this.getBlogContent();

    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
      this.metaData();
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
      this.metaData();
    }
  }

  getBlogContent() {
    this.service.getRequest(ApiUrl.getBlogById + this.blogId).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.blogContent = res?.data;
          this.metaKeyword = this.blogContent.metaKeyword;
          this.metaDescription = this.blogContent.metaDescription;
          this.editorContent = this.sanitizer.bypassSecurityTrustHtml(this.blogContent.editor);
          this.metaData();
          this.spinner.hide();
        }
      },
      error: (err: any) => {
      }
    })
  }

  metaData() {
    if (this.lang == 'en') {
      this.metaService.updateTag({ name: 'keywords', content: this.metaKeyword })
      this.metaService.updateTag({ name: 'description', content: this.metaDescription })
    } else if (this.lang == 'pl') {
      this.metaService.updateTag({ name: 'keywords', content: this.metaKeyword })
      this.metaService.updateTag({ name: 'description', content: this.metaDescription })
    }
  }

}
