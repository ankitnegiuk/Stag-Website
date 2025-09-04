import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';
import { environment } from 'src/environments/environment';
@Component({
  selector: 'app-blogs',
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.scss']
})
export class BlogsComponent implements OnInit {

  ImgBaseUrl: any = environment.imgBaseUrl;
  lang: any;
  pageNo = 1;
  total: any;
  blogs: any;

  constructor(
    private service: ServicesService,
    private svc: DatasaveService,
    private spinner: NgxSpinnerService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.spinner.show();
    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
    }
    this.getAllBlogs();

  }

  getAllBlogs() {
    this.spinner.show();
    var obj = {
      page: this.pageNo
    }
    this.service.postRequest(ApiUrl.allBlogs + this.lang, obj).subscribe({
      next: (res: any) => {
        this.total = res?.total;
        this.blogs = res?.data;
        this.spinner.hide();
      },
      error: (err: any) => {
      }
    })
  }

  pageChange(pageno: any) {
    this.spinner.show();
    this.pageNo = pageno;
    window.scrollTo(0, 0);
    this.getAllBlogs();
  }

  redirect(id: any) {
    if (this.lang == 'en') {
      this.router.navigateByUrl(`/blog/${id}`)
    }
    else if (this.lang == 'pl') {
      this.router.navigateByUrl(`/blog/${id}`)
    }
  }

  languageChange(lang: any) {
    this.lang = lang;
    this.pageNo = 1;
    this.getAllBlogs();
  }

}
