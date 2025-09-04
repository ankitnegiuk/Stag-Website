import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent implements OnInit {

  lang: any;
  contactUsForm!: FormGroup;
  submitted = false;
  userData: any;

  constructor(
    private service: ServicesService,
    private toastr: ToastrService,
    private translate: TranslateService,
    private svc: DatasaveService,
    private spinner: NgxSpinnerService
  ) {
    this.spinner.show();
    var ln: any = this.svc.getLang();
    if (ln.langName == "English") {
      this.lang = 'en'
    } else if (ln.langName == "Polish") {
      this.lang = 'pl'
    }
    this.userData = localStorage.getItem('userData');
    this.userData = JSON.parse(this.userData);
    this.translate.use(this.lang);
    localStorage.setItem('section', '3');
    this.spinner.hide();
  }

  ngOnInit(): void {

    this.contactUsForm = new FormGroup({
      "message": new FormControl('', [Validators.required])
    })

  }

  // validation
  get f(): { [key: string]: AbstractControl } {
    return this.contactUsForm.controls;
  }

  contactUs() {
    this.submitted = true;
    if (this.contactUsForm.invalid) {
      for (const control of Object.keys(this.contactUsForm.controls)) {
        this.contactUsForm.controls[control].markAsTouched();
      }
      return;
    }
    var obj = {
      "email": this.userData?.email,
      "message": this.contactUsForm.controls['message'].value,
      "language": this.lang
    }
    this.spinner.show();
    this.service.postRequest(ApiUrl.contactUsToOwner, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.toastr.success(res.message)
          this.contactUsForm.reset();
          this.spinner.hide();
        } else {
        }
      },
      error: (err: any) => {
      },
    })
  }


}
