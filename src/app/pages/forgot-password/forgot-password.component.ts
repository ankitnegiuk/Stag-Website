import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validator, Validators, AbstractControl } from '@angular/forms';
import { ServicesService } from 'src/app/shared/services.service';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { DatasaveService } from 'src/app/shared/datasave.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {

  constructor(
    private service: ServicesService,
    private toastr: ToastrService,
    private router: Router,
    private svc: DatasaveService
  ) { }

  forgotForm!: FormGroup;

  lang: any = "";

  ngOnInit(): void {

    this.forgotForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
    })

  }

  forgotPassword() {

    var ln: any = this.svc.getLang();
    if (ln.langName == "English") {
      this.lang = 'en'
    } else if (ln.langName == "Polish") {
      this.lang = 'pl'
    }
    // console.log(this.lang)

    if (this.forgotForm.invalid) {
      for (const control of Object.keys(this.forgotForm.controls)) {
        this.forgotForm.controls[control].markAsTouched();
      }
      return;
    }

    var obj = {
      "email": this.forgotForm.controls['email'].value,
      "language": this.lang
    }

    // check email
    this.service.postRequest(ApiUrl.forgotPassword, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.toastr.success(res.message)
          this.router.navigateByUrl('/login')
        } else if (res.success == false) {
          this.toastr.error(res.message)
        }
      },
      error: (err: any) => {
      }
    })
  }

  // validation
  get f(): { [key: string]: AbstractControl } {
    return this.forgotForm.controls;
  }


}

