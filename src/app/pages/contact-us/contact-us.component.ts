import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl } from '@angular/forms';
import { ServicesService } from 'src/app/shared/services.service';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { ToastrService } from 'ngx-toastr';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss'],
  animations: [
    trigger('accordionAnimation', [
      state('collapsed', style({ height: '0px', visibility: 'hidden' })),
      state('expanded', style({ height: '*', visibility: 'visible' })),
      transition('collapsed => expanded', animate('300ms ease-out')),
      transition('expanded => collapsed', animate('300ms ease-out'))
    ])
  ]
})
export class ContactUsComponent implements OnInit {

  lang: any;
  contactUsForm!: FormGroup;
  submitted = false;
  faq: any;
  checked: boolean = false;

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private service: ServicesService,
    private toastr: ToastrService,
    private svc: DatasaveService,
    private router: Router,
  ) { }

  ngOnInit(): void {


    this.contactUsForm = new FormGroup({
      firstName: new FormControl('', [Validators.required]),
      lastName: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      message: new FormControl('', [Validators.required]),
    })

    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
      this.metaData();
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
      this.metaData();
    }

    this.getFaq();

  }

  getFaq() {
    var obj = {
      "language": this.lang,
      "display": 'contact',
    }
    this.service.postRequest(ApiUrl.faq, obj).subscribe({
      next: (res: any) => {
        // console.log(res)
        if (res.success == true) {
          this.faq = res.data
        } else {
          // console.log(res)
        }
      },
      error: (err: any) => {
        // console.log(err)
      }
    })
  }

  // validation
  get f(): { [key: string]: AbstractControl } {
    return this.contactUsForm.controls;
  }

  submit() {
    this.submitted = true;
    if (this.contactUsForm.invalid) {
      for (const control of Object.keys(this.contactUsForm.controls)) {
        this.contactUsForm.controls[control].markAsTouched();
      }
      return;
    }

    if (!this.checked) {
      if (this.lang == 'en') {
        this.toastr.error("Please indicate that you have read and agree to the Terms and Conditions")
      } else if (this.lang == 'pl') {
        this.toastr.error("Zaznacz, że przeczytałeś i zgadzasz się z Warunkami")
      }
      return
    }

    var obj = {
      "firstName": this.contactUsForm.controls['firstName'].value,
      "lastName": this.contactUsForm.controls['lastName'].value,
      "email": this.contactUsForm.controls['email'].value,
      "message": this.contactUsForm.controls['message'].value,
      "language": this.lang
    }

    this.service.postRequest(ApiUrl.contactUs, obj).subscribe({
      next: (res: any) => {
        // console.log(res)
        if (res.success == true) {
          // console.log(res)
          this.toastr.success(res.message)
          this.checked = false;
          this.contactUsForm.reset();
        } else {
          // console.log(res)
        }
      },
      error: (err: any) => {
        // console.log(err)
      },
    })
    // console.log(this.contactUsForm.value);
  }

  toggleAccordion(accordion: any) {
    this.faq.forEach((item: any) => {
      if (item.id !== accordion.id) {
        item.isOpen = false;
      }
    });
    accordion.isOpen = !accordion.isOpen;
  }

  languageChange(lang: any) {
    this.lang = lang
    this.getFaq();
  }

  toggleTermsAndCondition() {
    this.checked = !this.checked
  }

  redirect() {
    // set localstorage true to not show bottom sheet in only privacy policy component
    localStorage.setItem('bottom', 'true')
    this.router.navigateByUrl(`/termsAndCondition/${this.lang}/web`);
  }

  metaData() {
    if (this.lang == 'en') {
      this.metaService.updateTag({ name: 'keywords', content: 'Contact - Stag Cards' })
      this.metaService.updateTag({ name: 'description', content: 'Contact us and we will help you choose the right Stag NFC card for your individual or corporate customer.' })
    } else if (this.lang == 'pl') {
      this.metaService.updateTag({ name: 'keywords', content: 'Kontakt  – Stag Cards' })
      this.metaService.updateTag({ name: 'description', content: 'Skontaktuj się z nami, pomożemy dobrać kartę NFC Stag dla klienta indywidualnego lub firmy' })
    }
  }

}
