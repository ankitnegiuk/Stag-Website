import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';
import { CookieService } from 'ngx-cookie-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-shipping-card',
  templateUrl: './shipping-card.component.html',
  styleUrls: ['./shipping-card.component.scss']
})
export class ShippingCardComponent implements OnInit {

  countryId: any;
  _id: any
  languageKey: any
  token: any
  section = 0;
  submitted = false;
  cardData: any;
  shippingForm!: FormGroup;
  shippingCharges: any = 0;
  shippingMethods: any;
  cardQuantity: any;
  cardPrice: any;
  totalCharges: any
  ipAddress: any;
  paymentRes: any;
  cardDetails: any;
  lang: any
  saveCookies: any;
  companyCardPrice: any;
  countries: any;
  currency: any;
  checked: boolean = false;
  inputValue: any = ''
  myForm!: FormGroup;
  appliedCoupon: boolean = false;
  couponData: any
  couponDiscount: any
  couponType: any


  constructor(
    private service: ServicesService,
    private toastr: ToastrService,
    private svc: DatasaveService,
    private router: Router,
    private http: HttpClient,
    private spinner: NgxSpinnerService,
    private cookieService: CookieService,
    private fb: FormBuilder
  ) {

  }

  ngOnInit(): void {

    this.getCurrencyChange();
    this.getCountries();

    // checking that user give permission to save cookies or not
    this.saveCookies = localStorage.getItem('bottom');
    // using timer because we are removing token from localstorage to use IP address API but this conflict error in header
    // because we are also using api in header and we want token in header thats why we are using timer 
    setTimeout(() => {
      this.getIp();
    }, 1000);

    this.getShippingMethodAndPrice();

    // get card data from service
    this.cardData = this.svc.getData();

    if (this.cardData?.cardId == undefined) {
      this.router.navigateByUrl('/')
    }

    this.getLang();

    if (this.cardData?.quantity == undefined) {
      this.cardQuantity = 1;
    } else {
      this.cardQuantity = Number(this.cardData.quantity);
    }
    this.cardPrice = Number(this.cardData?.cardPrice)

    this.shippingForm = new FormGroup({
      "country": new FormControl('', Validators.required),
      "name": new FormControl('', Validators.required),
      "email": new FormControl('', [Validators.required, Validators.email]),
      "company": new FormControl(''),
      "address": new FormControl('', Validators.required),
      "appartment": new FormControl(''),
      "city": new FormControl('', Validators.required),
      "postalCode": new FormControl('', Validators.required),
      "phone": new FormControl('', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]),
      "vatNumber": new FormControl(''),
      "shippingMethod": new FormControl('', Validators.required),
    })
    this.myForm = this.fb.group({
      textInput: ['', Validators.required]
    });
    this.getCookiesAndFillShippingForm();
    this.getCardPrice();
  }



  // validation
  get f(): { [key: string]: AbstractControl } {
    return this.shippingForm.controls;
  }

  getCountries() {
    this.service.getRequest(ApiUrl.allCountries).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          // console.log(res)
          this.countries = res.data;
          this.countryId = this.countries[0]?._id
          this.shippingForm.controls['country'].setValue(this.countries[0]?._id);
          if (this.currency == 'PLN') {
            if (this.cardQuantity < 5) {
              this.shippingCharges = Number(this.countries[0]?.plnCharges);
            } else {
              this.shippingCharges = 0;
            }
          } else if (this.currency == 'USD') {
            if (this.cardQuantity < 5) {
              this.shippingCharges = Number(this.countries[0]?.usdCharges);
            } else {
              this.shippingCharges = 0;
            }
          } else if (this.currency == 'EUR') {
            if (this.cardQuantity < 5) {
              this.shippingCharges = Number(this.countries[0]?.euroCharges);
            } else {
              this.shippingCharges = 0;
            }
          }
        } else {
          // console.log(res)
        }
      },
      error: (err: any) => {
        // console.log(err)
      }
    })
  }

  getCharges(e: any) {
    this.countryId = e.target.value;
    if (this.countryId.length == 0) {
      this.shippingCharges = 0;
    }
    this.service.getRequest(ApiUrl.chargesById + this.countryId).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          // console.log(res)
          if (this.currency == 'PLN') {
            if (this.cardQuantity < 5) {
              this.shippingCharges = Number(res?.data?.plnCharges);
            } else {
              this.shippingCharges = 0;
            }
          } else if (this.currency == 'USD') {
            if (this.cardQuantity < 5) {
              this.shippingCharges = Number(res?.data?.usdCharges);
            } else {
              this.shippingCharges = 0;
            }
          } else if (this.currency == 'EUR') {
            if (this.cardQuantity < 5) {
              this.shippingCharges = Number(res?.data?.euroCharges);
            } else {
              this.shippingCharges = 0;
            }
          }
        } else {
        }
      },
      error: (err: any) => {
      }
    })
  }

  getShippingMethodAndPrice() {
    this.service.getRequest(ApiUrl.shippingChargesAndMethod).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.shippingMethods = res.data.shippingMethod;
        } else {
        }

      },
      error: (err: any) => {
      }
    })
  }

  submit() {

    this.submitted = true;
    if (this.shippingForm.invalid) {
      for (const control of Object.keys(this.shippingForm.controls)) {
        this.shippingForm.controls[control].markAsTouched();
      }
      return;
    }

    // cheking phone minimum length
    if (this.shippingForm.controls['phone'].value.toString().length < 8) {
      this.toastr.error('Phone number must have 8 digits');
      return
    }

    // calculating total charges
    if (!this.appliedCoupon) {
      this.totalCharges = (this.cardQuantity * this.cardPrice) + this.shippingCharges;
    }

    // checking is the terms and condition checkbox is checked or not
    if (this.checked == false) {

      var lang: any = this.svc.getLang();
      if (lang?.langName == "English") {
        this.lang = 'en';
      } else if (lang?.langName == "Polish") {
        this.lang = 'pl';
      }

      if (this.lang == 'en') {
        this.toastr.error("Please indicate that you have read and agree to the Terms and Conditions")
      } else if (this.lang == 'pl') {
        this.toastr.error("Zaznacz, że przeczytałeś i zgadzasz się z Warunkami")
      }
      return
    }
    if (this.totalCharges == 0) {
      this.toastr.error('Total cannot be zero.');
      return
    }

    const formData: any = new FormData();
    if (this.cardData.type == 1) {
      formData.append('cardId', this.cardData.cardId);
      formData.append('nfcColor', this.cardData.nfcColor);
      formData.append('frontColor', this.cardData.frontColor);
      formData.append('LDLogo', this.cardData.LDLogo);
      formData.append('yourName', this.cardData.yourName);
      formData.append('fontSize', this.cardData.fontSize);
      formData.append('uploadLogo', this.cardData.uploadLogo);
      formData.append('logoSize', this.cardData.logoSize);
      formData.append('deleteQrCode', this.cardData.deleteQrCode);
      formData.append('deleteNfc', this.cardData.deleteNfc);
      formData.append('backColor', this.cardData.backColor);
      formData.append('backLDLogo', this.cardData.backLDLogo);
      formData.append('backLogo', this.cardData.backLogo);
      formData.append('backLogoSize', this.cardData.backLogoSize);
      formData.append('customCardDesign', this.cardData.customCardDesign);
      formData.append('backCardDesign', this.cardData.backCardDesign);
      formData.append('deleteBackLogo', this.cardData.deleteBackLogo);
      formData.append('deleteFrontLogo', this.cardData.deleteFrontLogo);
      formData.append('frontCustomLogoMarginLeft', this.cardData.frontCustomLogoMarginLeft);
      formData.append('frontCustomLogoMarginTop', this.cardData.frontCustomLogoMarginTop);
      formData.append('frontCustomLogoMarginRight', this.cardData.frontCustomLogoMarginRight);
      formData.append('frontCustomLogoMarginBottom', this.cardData.frontCustomLogoMarginBottom);
      formData.append('backCustomLogoBottom', this.cardData.backCustomLogoBottom);
      formData.append('backCustomLogoRight', this.cardData.backCustomLogoRight);
      formData.append('type', 1);
    }
    else if (this.cardData.type == 2) {
      formData.append('cardId', this.cardData.cardId);
      formData.append('nfcColor', this.cardData.nfcColor);
      formData.append('frontColor', this.cardData.frontColor);
      formData.append('uploadLogo', this.cardData.uploadLogo);
      formData.append('LDLogo', this.cardData.LDLogo);
      formData.append('backColor', this.cardData.backColor);
      formData.append('backLogo', this.cardData.backLogo);
      formData.append('backLDLogo', this.cardData.backLDLogo);
      formData.append('logoSize', this.cardData.logoSize);
      formData.append('backLogoSize', this.cardData.backLogoSize);
      formData.append('deleteBackLogo', this.cardData.deleteBackLogo);
      formData.append('deleteFrontLogo', this.cardData.deleteFrontLogo);
      formData.append('type', 2);
    }
    else if (this.cardData.type == 3) {
      formData.append('cardId', this.cardData.cardId);
      formData.append('nfcColor', this.cardData.nfcColor);
      formData.append('frontColor', this.cardData.frontColor);
      formData.append('uploadLogo', this.cardData.uploadLogo);
      formData.append('logoSize', this.cardData.logoSize);
      formData.append('quantity', this.cardData.quantity);
      formData.append('deleteNfc', this.cardData.deleteNfc);
      formData.append('backColor', this.cardData.backColor);
      formData.append('backLogo', this.cardData.backLogo);
      formData.append('backLogoSize', this.cardData.backLogoSize);
      formData.append('customCardDesign', this.cardData.customCardDesign);
      formData.append('backCardDesign', this.cardData.backCardDesign);
      formData.append('deleteBackLogo', this.cardData.deleteBackLogo);
      formData.append('deleteFrontLogo', this.cardData.deleteFrontLogo);
      formData.append('frontCustomLogoMarginLeft', this.cardData.frontCustomLogoMarginLeft);
      formData.append('frontCustomLogoMarginTop', this.cardData.frontCustomLogoMarginTop);
      formData.append('frontCustomLogoMarginRight', this.cardData.frontCustomLogoMarginRight);
      formData.append('frontCustomLogoMarginBottom', this.cardData.frontCustomLogoMarginBottom);
      formData.append('backCustomLogoBottom', this.cardData.backCustomLogoBottom);
      formData.append('backCustomLogoRight', this.cardData.backCustomLogoRight);
      formData.append('type', 3);
    }
    else if (this.cardData.type == 4) {
      formData.append('cardId', this.cardData.cardId);
      formData.append('nfcColor', this.cardData.nfcColor);
      formData.append('frontColor', this.cardData.frontColor);
      formData.append('uploadLogo', this.cardData.uploadLogo);
      formData.append('logoSize', this.cardData.logoSize);
      formData.append('deleteNfc', this.cardData.deleteNfc);
      formData.append('backColor', this.cardData.backColor);
      formData.append('LDLogo', this.cardData.LDLogo);
      formData.append('data', JSON.stringify(this.cardData.excelData));
      formData.append('customCardDesign', this.cardData.customCardDesign);
      formData.append('backCardDesign', this.cardData.backCardDesign);
      formData.append('deleteQrCode', this.cardData.deleteQrCode);
      formData.append('backLogo', this.cardData.backLogo);
      formData.append('deleteBackLogo', this.cardData.deleteBackLogo);
      formData.append('deleteFrontLogo', this.cardData.deleteFrontLogo);
      formData.append('frontCustomLogoMarginLeft', this.cardData.frontCustomLogoMarginLeft);
      formData.append('frontCustomLogoMarginTop', this.cardData.frontCustomLogoMarginTop);
      formData.append('frontCustomLogoMarginRight', this.cardData.frontCustomLogoMarginRight);
      formData.append('frontCustomLogoMarginBottom', this.cardData.frontCustomLogoMarginBottom);
      formData.append('backCustomLogoBottom', this.cardData.backCustomLogoBottom);
      formData.append('backCustomLogoRight', this.cardData.backCustomLogoRight);
      formData.append('type', 4);
    }

    formData.append('fontStyle', this.cardData.fontStyle);
    formData.append('country', this.shippingForm.controls['country'].value);
    formData.append('email', this.shippingForm.controls['email'].value);
    formData.append('name', this.shippingForm.controls['name'].value);
    formData.append('company', this.shippingForm.controls['company'].value != null || undefined ? this.shippingForm.controls['company'].value : '');
    formData.append('address', this.shippingForm.controls['address'].value);
    formData.append('apartment', this.shippingForm.controls['appartment'].value != null || undefined ? this.shippingForm.controls['appartment'].value : '');
    formData.append('city', this.shippingForm.controls['city'].value);
    formData.append('postalCode', this.shippingForm.controls['postalCode'].value);
    formData.append('vatNumber', this.shippingForm.controls['vatNumber'].value != null || undefined ? this.shippingForm.controls['vatNumber'].value : '');
    formData.append('shippingMethod', this.shippingForm.controls['shippingMethod'].value);
    formData.append('cardHolderEmail', this.cardData.cardHolderEmail);
    formData.append('backQr', this.cardData.backQr);
    formData.append('backUploadLogo', this.cardData.backUploadLogo);

    //Coupon Deatils
    formData.append('couponCode', this.myForm.controls['textInput'].value);
    formData.append('discount', this.couponDiscount);
    formData.append('couponType', this.couponType);

    if (this.cardData.userId != undefined) {
      formData.append('userId', this.cardData.userId);
    }
    formData.append('shippingCharges', this.shippingCharges);
    formData.append('totalPrice', this.totalCharges);

    localStorage.setItem("totalPrice", this.totalCharges)

    this.cardDetails = formData;

    this.changeCard(1);

  }

  changeCard(index: any) {
    this.section = index;
    window.scrollTo(0, 0);
  }

  sendCardDetails() {
    this.spinner.show();
    this.service.postRequest(ApiUrl.buyCard, this.cardDetails).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this._id = res.data._id
          localStorage.setItem('_id', this._id)

          // calling payment API for payment
          this.payuPayment();

        } else {

        }
      },
      error: (err: any) => {

      }
    })
  }

  getLang() {
    var lang: any = this.svc.getLang();
    if (lang.langName == "English") {
      this.languageKey = 'en'
    } else if (lang.langName == "Polish") {
      this.languageKey = 'pl'
    }
  }

  // payment
  payuPayment() {

    var cardType;
    var quantity;
    if (this.cardData.type == 1) {
      cardType = 'Custom Products'
      quantity = 1
    } else if (this.cardData.type == 2) {
      cardType = 'Standard Products'
      quantity = 1
    } else if (this.cardData.type == 3) {
      cardType = 'Impersonal Products'
      quantity = 1
    } else if (this.cardData.type == 4) {
      cardType = 'Personal Products'
      quantity = 1
    }

    var obj = {
      "customerIp": this.ipAddress,
      "orderId": this._id,
      "description": "sample description",
      "currencyCode": this.currency,
      "totalAmount": parseFloat((this.totalCharges * 100).toFixed(2)),
      "email": this.shippingForm.controls['email'].value,
      "phone": this.shippingForm.controls['phone'].value,
      "firstName": this.shippingForm.controls['name'].value,
      "lastName": "",
      "language": this.languageKey,
      "name": cardType,
      "unitPrice": parseFloat((this.totalCharges * 100).toFixed(2)),
      "quantity": this.cardQuantity
    }

    // get current language and store this lang to localstorage because we want use this lang on order component for api
    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
    }

    this.service.postRequest(ApiUrl.payment, obj).subscribe({
      next: (res: any) => {
        if (res.status.statusCode == "SUCCESS") {
          this.spinner.hide();
          this.paymentRes = res;
          localStorage.setItem('orderId', res.orderId)
          localStorage.setItem('access_token', res.access_token)
          localStorage.setItem('extOrderId', res.extOrderId)
          localStorage.setItem('language', this.lang)
          window.open(res.redirectUri);
        }
      },
      error: (err: any) => {
      }
    })

  }

  // get ip address
  getIp() {
    this.spinner.show();
    this.token = localStorage.getItem('token');
    if (this.token) {
      localStorage.removeItem('token');
    }
    this.http.get('https://api.ipify.org/?format=json').subscribe({
      next: (res: any) => {
        this.ipAddress = res.ip;
        if (this.token) {
          localStorage.setItem('token', this.token);
        }
        this.spinner.hide();
      },
      error: (err: any) => {
        if (this.token) {
          localStorage.setItem('token', this.token);
        }
        this.spinner.hide();
      }
    })
  }




  saveFormCookies(field: any, event: any) {
    // checking user give permission to save cookies or not 
    if (this.saveCookies == 'true') {
      const controlValue = event.target.value;
      if (field == 'country') {
        this.cookieService.set('country', controlValue);
      }
      else if (field == 'name') {
        this.cookieService.set('name', controlValue);
      } else if (field == 'email') {
        this.cookieService.set('email', controlValue);
      } else if (field == 'company') {
        this.cookieService.set('company', controlValue);
      }
      else if (field == 'address') {
        this.cookieService.set('address', controlValue);
      }
      else if (field == 'appartment') {
        this.cookieService.set('appartment', controlValue);
      }
      else if (field == 'city') {
        this.cookieService.set('city', controlValue);
      }
      else if (field == 'postalCode') {
        this.cookieService.set('postalCode', controlValue);
      }
      else if (field == 'phone') {
        this.cookieService.set('phone', controlValue);
      }
      else if (field == 'vatNumber') {
        this.cookieService.set('vatNumber', controlValue);
      }
      else if (field == 'shippingMethod') {
        this.cookieService.set('shippingMethod', controlValue);
      }
    }
  }

  getCookiesAndFillShippingForm() {
    // checking user give permission to save cookies or not 
    if (this.saveCookies == 'true') {
      // get values from cookies
      var name = this.cookieService.get('name');
      var email = this.cookieService.get('email');
      var company = this.cookieService.get('company');
      var address = this.cookieService.get('address');
      var appartment = this.cookieService.get('appartment');
      var city = this.cookieService.get('city');
      var postalCode = this.cookieService.get('postalCode');
      var phone = this.cookieService.get('phone');
      var vatNumber = this.cookieService.get('vatNumber');
      var shippingMethod = this.cookieService.get('shippingMethod');

      // set form control values
      this.shippingForm.controls['name'].setValue(name);
      this.shippingForm.controls['email'].setValue(email);
      this.shippingForm.controls['company'].setValue(company);
      this.shippingForm.controls['address'].setValue(address);
      this.shippingForm.controls['appartment'].setValue(appartment);
      this.shippingForm.controls['city'].setValue(city);
      this.shippingForm.controls['postalCode'].setValue(postalCode);
      this.shippingForm.controls['phone'].setValue(phone);
      this.shippingForm.controls['vatNumber'].setValue(vatNumber);
      this.shippingForm.controls['shippingMethod'].setValue(shippingMethod);
    }
  }

  getCurrencyChange() {
    this.svc.currentCurrecy.subscribe({
      next: (res: any) => {
        this.currency = res;
        if (this.currency == 'PLN') {
          if (localStorage.getItem('cardPricePLN')) {
            this.cardPrice = localStorage.getItem('cardPricePLN');
          }
        } else if (this.currency == 'EUR') {
          if (localStorage.getItem('cardPriceEURO')) {
            this.cardPrice = localStorage.getItem('cardPriceEURO');
          }
        } else if (this.currency == 'USD') {
          if (localStorage.getItem('cardPriceUSD')) {
            this.cardPrice = localStorage.getItem('cardPriceUSD');
          }
        }

        // get shipping prices according to country and currency
        if (this.countryId?.length == 0) {
          this.shippingCharges = 0;
        }
        this.service.getRequest(ApiUrl.chargesById + this.countryId).subscribe({
          next: (res: any) => {
            if (res.success == true) {
              // console.log(res)
              if (this.currency == 'PLN') {
                if (this.cardQuantity < 5) {
                  this.shippingCharges = Number(res?.data?.plnCharges);
                } else {
                  this.shippingCharges = 0;
                }
              } else if (this.currency == 'USD') {
                if (this.cardQuantity < 5) {
                  this.shippingCharges = Number(res?.data?.usdCharges);
                } else {
                  this.shippingCharges = 0;
                }
              } else if (this.currency == 'EUR') {
                if (this.cardQuantity < 5) {
                  this.shippingCharges = Number(res?.data?.euroCharges);
                } else {
                  this.shippingCharges = 0;
                }
              }
              if (this.appliedCoupon) {
                var data = this.myForm.controls['textInput'].value
                this.applyCoupon(data);
              }


            } else {
            }
          },
          error: (err: any) => {
          }
        })

      },
      error: (err: any) => {
      }
    })
  }

  toggleTermsAndCondition() {
    this.checked = !this.checked
  }

  redirect() {

    var lang: any = this.svc.getLang();
    if (lang?.langName == "English") {
      this.lang = 'en';
    } else if (lang?.langName == "Polish") {
      this.lang = 'pl';
    }

    // set localstorage true to not show bottom sheet in only privacy policy component
    localStorage.setItem('bottom', 'true')
    this.router.navigateByUrl(`/termsAndCondition/${this.lang}/web`);
  }

  getCardPrice() {

    this.service.getRequest(ApiUrl.getCompanyCardPrices).subscribe({
      next: (res: any) => {

        if (this.cardQuantity <= 9) {
          this.companyCardPrice = res.data.priceOneNine;
        } else if (this.cardQuantity >= 10 && this.cardQuantity <= 50) {
          this.companyCardPrice = res.data.priceTenFifty;
        } else if (this.cardQuantity >= 51 && this.cardQuantity <= 100) {
          this.companyCardPrice = res.data.priceFiftyOneHundred;
        } else if (this.cardQuantity >= 101) {
          this.companyCardPrice = res.data.priceHundredAbove;
        }

      }, error: (err: any) => {
      }
    })
  }


  applyCoupon(data: any) {
    if (data.trim() !== '') {

      var obj = {
        code: data.trim()
      }
      
      this.service.postRequest(ApiUrl.getcoupon, obj).subscribe({
        next: (res: any) => {
          this.couponData = res.data
          if (res.data.length > 0) {
            Swal.fire({
              icon: 'success',
              title: 'Coupon Applied Successfully',
              confirmButtonColor: 'black',

            });

            this.appliedCoupon = true

            this.totalCharges = (this.cardQuantity * this.cardPrice) + this.shippingCharges;

            if (this.couponData[0].couponType == 'FLAT') {
              this.couponType = this.couponData[0].couponType
              this.couponDiscount = Number(this.couponData[0].discount);
              this.totalCharges = (this.totalCharges - this.couponDiscount).toFixed(2)
              if (this.totalCharges <= 0) {
                this.totalCharges = 0;
              }

            } else if (this.couponData[0].couponType == 'PERCENTAGE') {
              this.couponType = this.couponData[0].couponType
              var couponPercentage = Number(this.couponData[0].discount);
              this.couponDiscount = (this.totalCharges * (couponPercentage / 100)).toFixed(2)
              this.totalCharges = (this.totalCharges - (this.totalCharges * (couponPercentage / 100))).toFixed(2)
              if (this.totalCharges <= 0) {
                this.totalCharges = 0;
              }

            }

          } else {
            Swal.fire({
              icon: 'error',
              title: 'Coupon Invalid',
              text: 'No coupon found of this code',
              confirmButtonColor: 'black',

            });
            this.myForm.reset();
            this.couponDiscount = ''
            this.couponType = ''
            this.appliedCoupon = false
            this.totalCharges = (this.cardQuantity * this.cardPrice) + this.shippingCharges;


          }

        }, error: (err: any) => {
          this.myForm.reset();
          this.couponDiscount = ''
          this.couponType = ''
          var errorMessage = err.error.message;
          this.toastr.error(errorMessage);
          var messages1 = err;
          if (messages1.status == 404) {
            this.toastr.error('404 Page Not Found');
          }
          if (messages1.status == !404) {
            this.toastr.error('Unknown Error');
          }
        }
      })
    }
  }

  removeCouponValue() {
    this.myForm.reset();
    this.couponDiscount = ''
    this.couponType = ''
    this.appliedCoupon = false
  }


  ngOnDestroy() {
    if (this.token) {
      localStorage.setItem('token', this.token);
    }
  }

}
