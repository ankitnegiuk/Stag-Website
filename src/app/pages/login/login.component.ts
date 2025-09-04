import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ServicesService } from 'src/app/shared/services.service';
import * as CryptoJS from 'crypto-js';
import { CookieService } from 'ngx-cookie-service';
import { Meta, Title } from '@angular/platform-browser';
import { DatasaveService } from 'src/app/shared/datasave.service';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  SECRET_KEY = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]\:;?><,./-=';
  show: boolean = false;
  loginForm!: FormGroup;
  submitted = false;
  checked = false;
  encryptedEmail: any;
  encryptedPassword: any;
  decryptedEmail: any;
  decryptedPassword: any;
  lang: any;

  constructor(
    private router: Router,
    private toastr: ToastrService,
    private service: ServicesService,
    private cookieService: CookieService,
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

    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required])
    })

    // NOTE !!!!important:-  1 stands for email and 2 stands for password
    if (this.cookieService.get('1').length > 1 && this.cookieService.get('2').length > 1) {
      this.decryptEmailPwd(this.cookieService.get('1'), this.cookieService.get('2'));
    }
  }

  // validation
  get f(): { [key: string]: AbstractControl } {
    return this.loginForm.controls;
  }

  togglePassword() {
    this.show = !this.show
  }

  login() {
    this.submitted = true;
    if (this.loginForm.invalid) {
      for (const control of Object.keys(this.loginForm.controls)) {
        this.loginForm.controls[control].markAsTouched();
      }
      return;
    }

    var obj = {
      "email": this.loginForm.controls['email'].value,
      "password": this.loginForm.controls['password'].value
    }
    this.service.postRequest(ApiUrl.login, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          // ***** saving encrypted email and password in cookies *****
          this.saveIdPwdInCookkies();

          this.toastr.success(res.message)
          localStorage.setItem('token', res.Token);
          localStorage.setItem('loggedIn', 'true');
          localStorage.setItem('userData', JSON.stringify(res.data));
          this.router.navigateByUrl('/')
        } else if (res.success == false) {
          this.toastr.error(res.message)
        }
      },
      error: (err: any) => {
      }
    })

  }

  reset() {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required])
    })
  }

  rememberMe() {
    this.checked = !this.checked;
  }

  saveIdPwdInCookkies() {
    // checking if remember button is cheked or not
    if (this.checked == true) {
      // encrypting email (1) & password (2)
      this.encryptedEmail = CryptoJS.AES.encrypt(this.loginForm.controls['email'].value, this.SECRET_KEY).toString();
      this.encryptedPassword = CryptoJS.AES.encrypt(this.loginForm.controls['password'].value, this.SECRET_KEY).toString();
      // saving encrypted email (1) & password (2) in cookies
      this.cookieService.set('1', this.encryptedEmail);
      this.cookieService.set('2', this.encryptedPassword);
    }
  }

  decryptEmailPwd(email: any, pwd: any) {
    // decripting email (1) and password (2) from cookies
    this.decryptedEmail = CryptoJS.AES.decrypt(email, this.SECRET_KEY).toString(CryptoJS.enc.Utf8);
    this.decryptedPassword = CryptoJS.AES.decrypt(pwd, this.SECRET_KEY).toString(CryptoJS.enc.Utf8);
    // setting prefill values in login form
    this.loginForm.controls['email'].setValue(this.decryptedEmail);
    this.loginForm.controls['password'].setValue(this.decryptedPassword);
  }


  metaData() {
    if (this.lang == 'en') {
      this.metaService.updateTag({ name: 'keywords', content: 'Login - Stag Cards' })
      this.metaService.updateTag({ name: 'description', content: 'Login - Stag Cards with the latest NFC technology.' })
    } else if (this.lang == 'pl') {
      this.metaService.updateTag({ name: 'keywords', content: 'Login - Stag Cards' })
      this.metaService.updateTag({ name: 'description', content: 'Login - Stag Cards najnowsza technologia NFC' })
    }
  }

}
