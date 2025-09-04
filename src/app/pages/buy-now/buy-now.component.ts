import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl } from '@angular/forms';
import { DomSanitizer, Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { ExcelService } from 'src/app/shared/excel.service';
import { ServicesService } from 'src/app/shared/services.service';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ToastrService } from 'ngx-toastr';
import * as _ from 'lodash';
import * as XLSX from 'XLSX'
import { DatasaveService } from 'src/app/shared/datasave.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-buy-now',
  templateUrl: './buy-now.component.html',
  styleUrls: ['./buy-now.component.scss']
})
export class BuyNowComponent implements OnInit {

  currency: any;
  logoPos: boolean = false;
  logoPos2: boolean = false;
  uploadApprove = false;
  passData = true;
  type: any = 1;
  side = 1;
  cardColor: any = '#FFFFFF';
  cardColorBack: any = '#FFFFFF';
  name: string = 'Your Name';
  cardForm!: FormGroup;
  quantity = 1;
  fontSize: any = 1;
  logoSize: any = '100px';
  logoSize3: any = '50px';
  logoSize4: any = 'auto';
  backlogoSize: any = '100px';
  backlogoSize1: any = '50px';
  backlogoSize2: any = '40px';
  showQR: boolean = true;
  showBackQR: boolean = false;
  showNFC: boolean = true;
  showClose: boolean = false;
  backshowClose: boolean = false;
  showCustom: boolean = false;
  showCustomBack: boolean = false;
  hideBackLogo: boolean = false;
  showLogo: boolean = true;
  showLogoFront: boolean = true;
  customCardFileName: any;
  customCardBackFileName: any;
  frontlogoShadeType: any = 2;
  backlogoShadeType: any = 2;
  frontUploadCustomCard: any;
  backUploadCustomCard: any;
  formData: any;
  fsize: any
  frontLogoSize: any
  BackLogoSize: any
  qr: any
  nfc: any
  cardPrice: any;
  cardDescription: any;

  imageURL = "assets/buy now/demo logo.webp";
  imageURL2 = "assets/buy now/demo logo.webp";
  customCardUrl: any = '';
  customCardUrlBack: any = '';
  svgPath: any;
  fillColor = '#B5986B';

  uploadFrontLogo: any;
  uploadBackLogo: any;
  frontLogo: any;
  backLogo: any;
  submitted = false;
  cardId: any;
  cardDetails: any = '';
  stagCardFrontLogoUrl: any = 'assets/buy now/stag 2.webp'
  stagCardBackLogoUrl: any = 'assets/buy now/stag 2.webp'
  logoShade: boolean = false;
  logoShade1: boolean = false;
  loggedIn: boolean = false;
  userData: any;
  loggedInKey: any;
  excelData: any = []
  personalCards: any = [{}]
  excelName: any = '';
  // cardposition
  cardposition: any = 'bottomLeft'

  // logo direction
  frontMarginLeft: any = '0px';
  frontMarginTop: any = '0px';
  frontMarginRight: any = '0px';
  frontMarginBottom: any = '0px';
  backRight: any = '0px';
  backBottom: any = '0px';

  selectedFont: string = 'unset';
  // font options
  fontOptions: string[] = [
    'unset',
    'Roboto',
    'Open Sans',
    'Montserrat',
    'Lato',
    'Raleway',
    'Ubuntu',
    'Poppins',
    'Playfair Display',
    'Nunito',
    'Source Sans Pro',
    'Merriweather',
    'Oswald',
    'Roboto Condensed',
    'Quicksand',
    'Lora',
    'Titillium Web',
    'Hind',
    'Exo',
    'Roboto Slab',
    'Rubik',
    'Cabin',
    'PT Sans',
    'Muli',
    'cursive',
    'emoji',
    'fangsong',
    'fantasy',
    'initial',
    'math',
    'monospace',
    'revert',
    'sans-serif',
    'serif',
    'system-ui',
    'ui-serif'
    // Add more font options here...
  ];

  constructor(
    private route: ActivatedRoute,
    private excelService: ExcelService,
    private sanitizer: DomSanitizer,
    private service: ServicesService,
    private toastr: ToastrService,
    private router: Router,
    private svc: DatasaveService,
    private spinner: NgxSpinnerService,
    private titleService: Title,
    private metaService: Meta
  ) {
    this.spinner.show();
  }

  ngOnInit(): void {

    this.getCurrencyChange();

    this.metaService.updateTag({ name: 'keywords', content: 'Buy NFC card for individual client - Stag Cards' })
    this.metaService.updateTag({ name: 'description', content: 'Buy an NFC card for an individual customer - showcase yourself in a modern way.' })

    this.cardDescription = localStorage.getItem('cardDescription')

    this.cardForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email])
    })
    this.loggedInKey = localStorage.getItem('loggedIn');
    if (this.loggedInKey == 'true') {
      this.loggedIn = true;
      this.userData = JSON.parse(localStorage.getItem('userData') || '{}');
      this.cardForm.controls['email'].setValue(this.userData.email);
    }

    var id = this.route.snapshot.paramMap.get('id');
    this.type = id?.toString().slice(0, 1);
    this.cardId = id?.toString().slice(2);
    // if someone try to open buy now page without any id then redirect to home NOTE: THIS IS NOT PERMANENT SOLUTION
    if (this.cardId.length == 0) {
      this.router.navigateByUrl('/')
    }
    this.getCardDetails();
    this.svgPath = this.sanitizer.bypassSecurityTrustResourceUrl('assets/buy now/wifi2.svg');



  }

  getCardDetails() {
    this.service.getRequest(ApiUrl.getCard + this.cardId).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          // console.log(res.data)
          this.cardDetails = res.data;
          this.spinner.hide();
        }
      },
      error: (err: any) => {
        // console.log(err)
      }
    })
  }

  // validation
  get f(): { [key: string]: AbstractControl } {
    return this.cardForm.controls;
  }

  flipCard(index: any) {
    this.side = index;
  }

  changeCardColor(color: any) {
    if (this.side == 1) {
      if (color == 'dot1') {
        this.cardColor = '#2B2B2B'
      } else if (color == 'dot2') {
        this.cardColor = '#000000';
      } else if (color == 'dot3') {
        this.cardColor = '#FFFFFF';
      } else if (color == 'dot4') {
        this.cardColor = '#FF0000';
      } else if (color == 'dot5') {
        this.cardColor = '#D52263';
      }
    } else if (this.side == 2) {
      if (color == 'dot1') {
        this.cardColorBack = '#2B2B2B'
      } else if (color == 'dot2') {
        this.cardColorBack = '#000000';
      } else if (color == 'dot3') {
        this.cardColorBack = '#FFFFFF';
      } else if (color == 'dot4') {
        this.cardColorBack = '#FF0000';
      } else if (color == 'dot5') {
        this.cardColorBack = '#D52263';
      }
    }
  }

  checkQuantity() {
    if (this.quantity < 1) {
      this.toastr.error("Enter valid quantity");
      this.quantity = 1;
    }
  }

  increaseQuantity() {
    this.quantity = this.quantity + 1;
  }

  decreaseQuantity() {
    this.quantity = this.quantity - 1;
  }

  changeFontSize(size: any) {
    this.fontSize = size
    // console.log(this.fontSize)
  }

  changeLogoSize(size: any) {
    this.logoSize = size + "px";
  }

  changeLogoColor(type: any) {
    if (this.side == 1) {
      this.frontlogoShadeType = type;
      if (type == 1) {
        this.stagCardFrontLogoUrl = "assets/buy now/stag.webp";
        this.logoShade = true;
      } else if (type == 2) {
        this.stagCardFrontLogoUrl = "assets/buy now/stag 2.webp";
        this.logoShade = false;
      }
    } else if (this.side == 2) {
      this.backlogoShadeType = type;
      if (type == 1) {
        this.stagCardBackLogoUrl = "assets/buy now/stag.webp";
        this.logoShade1 = true;
      } else if (type == 2) {
        this.stagCardBackLogoUrl = "assets/buy now/stag 2.webp";
        this.logoShade1 = false;
      }
      this.backLogo = this.stagCardBackLogoUrl;
    }
  }

  resizeLogo(size: any) {
    if (this.side == 1) {
      if (!this.showClose) {
        this.logoSize = size + "px";
      } else if (this.showClose) {
        var width = size
        var height = size - 10
        this.logoSize3 = width + "px";
        // this.logoSize4 = height + "px";
        this.logoSize4 = "auto";
      }
    } else if (this.side == 2) {
      if (!this.backshowClose) {
        this.backlogoSize = size + "px";
      } else if (this.backshowClose) {
        var width = size;
        var height = size - 10;
        this.backlogoSize1 = width + "px";
        this.backlogoSize2 = height + "px";
      }
    }
  }

  moveLeft(marginLeft: any) {
    if (this.side == 1) {
      this.frontMarginLeft = marginLeft + "px";
    } else if (this.side == 2) {
      this.backRight = marginLeft + "px";
    }
  }

  moveRight(marginRight: any) {
    if (this.side == 1) {
      this.frontMarginRight = marginRight + "px";
    } else if (this.side == 2) {
      this.backRight = marginRight + "px";
    }
  }


  moveTop(marginTop: any) {
    if (this.side == 1) {
      this.frontMarginTop = marginTop + "px";
    } else if (this.side == 2) {
      this.backBottom = marginTop + "px";
    }
  }

  moveBottom(marginBottom: any) {
    if (this.side == 1) {
      this.frontMarginBottom = marginBottom + "px";
    } else if (this.side == 2) {
      this.backBottom = marginBottom + "px";
    }
  }


  deleteQr() {
    this.showQR = false;
  }

  showQrCode() {
    this.showQR = true;
  }
  deleteBackQr() {
    this.showBackQR = false;
  }

  showBackQrCode() {
    this.showBackQR = true;
  }

  toggleNFC() {
    this.showNFC = !this.showNFC;
  }

  toggleLogo() {
    this.showLogo = !this.showLogo;
  }

  toggleLogoFront() {
    this.showLogoFront = !this.showLogoFront;
  }

  // Image Preview
  onSelectFile(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.frontLogo = event.target.files[0];

      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop()
      if (extension == 'PNG' || extension == 'png') {
        reader.readAsDataURL(event.target.files[0]); // read file as data url

        reader.onload = (event: any) => { // called once readAsDataURL is completed
          // ******** checking dimentions of image ********
          // const img = new Image();
          // img.onload = () => {
          //   console.log('Image dimensions:', img.width, 'x', img.height);
          // };
          // img.src = reader.result as string;
          // if (img.width <= img.height) {
          //   this.toastr.error('Image width must greater than height');
          //   return;
          // }

          this.imageURL = event.target.result;
          this.showClose = true;
          // console.log(this.showClose)
          if (this.backshowClose == false) {
            this.imageURL2 = event.target.result;
            this.backLogo = this.frontLogo;
            // console.log(this.backLogo)
            this.backlogoSize = 50;
            this.backlogoSize1 = '50px';
            this.backlogoSize2 = '40px';
          }
          this.backshowClose = true;

          if (this.side == 1) {
            this.logoSize = 50;
            this.logoSize3 = '50px';
            // this.logoSize4 = '40px';
            this.logoSize4 = "auto";
          } else if (this.side == 2) {
            this.backlogoSize = 50;
            this.backlogoSize1 = '50px';
            this.backlogoSize2 = '40px';
          }
        }
      } else {
        this.toastr.error("Only PNG file is required")
        return
      }

    }
  }

  removeLogo() {


    if (this.side == 1) {
      this.showClose = false;
      this.imageURL = '';

      // reset margin
      this.frontMarginLeft = '0px';
      this.frontMarginTop = '0px';
      this.frontMarginRight = '0px';
      this.frontMarginBottom = '0px';

      if (!this.showClose) {
        this.logoSize = 100;
        this.resizeLogo(this.logoSize);
      } else {
        this.logoSize = 100;
        this.logoSize3 = 50 + "px";
        // this.logoSize4 = 40 + "px";
        this.logoSize4 = "auto";


      }
    } else if (this.side == 2) {
      this.backshowClose = false;
      this.imageURL2 = '';
      this.backLogo = this.stagCardFrontLogoUrl;

      // reset margin
      this.backRight = '0px';
      this.backBottom = '0px';

      if (!this.backshowClose) {
        this.backlogoSize = 100;
        this.resizeLogo(this.backlogoSize);
      } else {
        this.backlogoSize = 100;
        this.backlogoSize1 = 50 + "px";
        this.backlogoSize2 = 40 + "px";
      }
    }
  }

  // back side logo

  // Image Preview
  onSelectFile2(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.backLogo = event.target.files[0];
      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop()
      if (extension == 'PNG' || extension == 'png') {
        reader.readAsDataURL(event.target.files[0]); // read file as data url
        reader.onload = (event: any) => { // called once readAsDataURL is completed
          this.imageURL2 = event.target.result;
          this.backshowClose = true;

          if (this.side == 1) {
            this.logoSize = 50;
            this.logoSize3 = '50px';
            // this.logoSize4 = '40px';
            this.logoSize4 = "auto";
          } else if (this.side == 2) {
            this.backlogoSize = 50;
            this.backlogoSize1 = '50px';
            this.backlogoSize2 = '40px';
          }
        }
      } else {
        this.toastr.error("Only PNG file is required")
        return
      }
    }
  }



  uploadCustomCard(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.frontUploadCustomCard = event.target.files[0];
      // console.log(this.frontUploadCustomCard)
      var reader = new FileReader();
      this.customCardFileName = event.target.files[0].name;
      reader.readAsDataURL(event.target.files[0]); // read file as data url

      reader.onload = (event: any) => { // called once readAsDataURL is completed
        this.customCardUrl = event.target.result;
        this.showCustom = true;

      }
    }
  }

  uploadCustomCardBack(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.backUploadCustomCard = event.target.files[0];
      // console.log(this.backUploadCustomCard)
      var reader = new FileReader();
      this.customCardBackFileName = event.target.files[0].name;
      reader.readAsDataURL(event.target.files[0]); // read file as data url

      reader.onload = (event: any) => { // called once readAsDataURL is completed
        this.customCardUrlBack = event.target.result;
        this.showCustomBack = true;

      }
    }
  }

  removeCustomCard() {
    if (this.side == 1) {
      this.customCardFileName = '';
      this.customCardUrl = '';
      this.showCustom = false;
      this.showBackQR = false;
    } else if (this.side == 2) {
      this.customCardBackFileName = '';
      this.customCardUrlBack = '';
      this.showCustomBack = false;
    }
  }

  downloadDummyFile() {
    // console.log("download")
    this.excelService.exportAsExcelFile(this.workbookData, "Sample");
  }

  data1 = [
    {
      name: "Sample", //sheet1 with name data1
      values: [
        { header: "Name", value: "" },
        { header: "Email", value: '' },
        { header: "Role", value: [{ name: "User" }, { name: "Manager" }] },
      ]
    }
  ];

  workbookData = this.transform(this.data1)

  transform(data: { name: any; values: any; }[]) {
    const noOfRowaToGenerate = 1000;
    return data.map(({ name, values }) => {
      const headers = values.reduce((prev: any, next: { header: any; value: { name: any; }[]; }) =>
      ({
        ...prev, [next.header]: Array.isArray
          (next.value) ? next.value.map(({ name }) => name) : next.value
      }), {})
      return {
        workSheet: name,
        rows: Array(noOfRowaToGenerate).fill(headers)
      }
    })
  }


  // ======================================
  CheckPosition(i: number, item: string, data: any) {
    let pos
    let classes = ['leftPosition', 'centerPosition', 'rightPosition']
    // let classes = ['leftPosition', 'text-center', 'rightPosition']
    if (i == 1) {
      pos = ['topLeft', 'topCenter', 'topRight']
    } else if (i == 2) {
      pos = ['midLeft', 'midCenter', 'midRight']
    }
    else if (i == 3) {
      if (data.logoPosition == 'bottomRight') {
        this.logoPos = true;
      } else if (data.logoPosition == 'bottomLeft') {
        this.logoPos2 = true;
      }
      pos = ['bottomLeft', 'bottomCenter', 'bottomRight']
    }

    let itempos: any = pos?.indexOf(data[item])

    if (itempos >= 0) return classes[itempos]
    else return ''
  }

  getOuterClass(i: number) {
    if (i > 1) return 'linehgt'
    else return ''

  }


  // buy card api integration
  buyCard() {

    var getToken = localStorage.getItem('token');

    // check if user is logged in or not if not logged in then redirect to login page
    // if (getToken == null && (this.type == 3 || this.type == 4)) {
    //   this.router.navigateByUrl('/login')
    //   this.toastr.error('Login first to purchase card')
    //   return
    // }

    if (this.cardForm.controls['email'].value.length == 0) {
      var lang: any = this.svc.getLang()
      if (lang?.langName == 'English') {
        this.toastr.error('Card holder email is required');
      } else if (lang?.langName == 'Polish') {
        this.toastr.error('Adres e-mail posiadacza karty jest wymagany');
      }
    }

    // if card holder email is empty
    this.submitted = true;
    if (this.cardForm.invalid) {
      for (const control of Object.keys(this.cardForm.controls)) {
        this.cardForm.controls[control].markAsTouched();
      }
      return;
    }

    // get font size
    if (this.fontSize == 1) {
      this.fsize = 'Standard'
    } else if (this.fontSize == 2) {
      this.fsize = 'Small'
    }

    // get logo size

    if (!this.showClose) {
      this.frontLogoSize = this.logoSize;
    } else if (this.showClose) {
      this.frontLogoSize = this.logoSize3;
    }

    if (!this.backshowClose) {
      this.BackLogoSize = this.backlogoSize;
    } else if (this.backshowClose) {
      this.BackLogoSize = this.backlogoSize1;
    }

    // get qr
    if (this.showQR == true) {
      this.qr = 1;
    } else if (this.showQR == false) {
      this.qr = 0;
    }

    // for personal card if front side custom design is present then we have to delete QR "this.qr == 0"
    if (this.showCustom && this.type == 4) {
      this.qr = 0;
    }

    // get nfc 
    if (this.showNFC == true) {
      this.nfc = 1;
    } else if (this.showNFC == false) {
      this.nfc = 0;
    }

    // front logo
    if (this.frontLogo == undefined) {
      this.frontLogo = ''
    }

    // back logo
    if (this.backLogo == undefined) {
      this.backLogo = ''
    }

    // check custom logo or default logo
    if (this.frontLogo.length == 0) {
      this.uploadFrontLogo = this.stagCardFrontLogoUrl;
    } else {
      this.uploadFrontLogo = this.frontLogo;
    }
    // console.log(this.backLogo)
    if (this.backLogo.length == 0) {
      this.uploadBackLogo = this.stagCardBackLogoUrl;
    } else {
      this.uploadBackLogo = this.backLogo;
    }

    // this.formData = new FormData();
    var obj;
    if (this.type == 1) {
      obj = {
        'cardId': this.cardId,
        'nfcColor': this.fillColor,
        'frontColor': this.cardColor,
        'LDLogo': this.frontlogoShadeType,
        'yourName': this.name,
        'fontSize': this.fsize,
        'logoSize': this.frontLogoSize,
        'deleteQrCode': this.qr,
        'deleteNfc': this.nfc,
        'backColor': this.cardColorBack,
        'backLDLogo': this.backlogoShadeType,
        'backLogo': this.uploadBackLogo,
        'backLogoSize': this.BackLogoSize,
        'customCardDesign': this.frontUploadCustomCard,
        'backCardDesign': this.backUploadCustomCard,
        'fontStyle': this.selectedFont,
        'type': 1
      }
    }
    else if (this.type == 2) {
      obj = {
        'cardId': this.cardId,
        'nfcColor': this.fillColor,
        'frontColor': this.cardColor,
        'LDLogo': this.frontlogoShadeType,
        'backColor': this.cardColorBack,
        'backLogo': this.uploadBackLogo,
        'backLDLogo': this.backlogoShadeType,
        'logoSize': this.frontLogoSize,
        'backLogoSize': this.BackLogoSize,
        'fontStyle': this.selectedFont,
        'type': 2
      }
    }
    else if (this.type == 3) {
      obj = {
        'cardId': this.cardId,
        'nfcColor': this.fillColor,
        'frontColor': this.cardColor,
        'logoSize': this.frontLogoSize,
        'quantity': this.quantity,
        'deleteNfc': this.nfc,
        'backColor': this.cardColorBack,
        'backLogo': this.uploadBackLogo,
        'backLogoSize': this.BackLogoSize,
        'customCardDesign': this.frontUploadCustomCard,
        'backCardDesign': this.backUploadCustomCard,
        'LDLogo': 2,
        'backLDLogo': 2,
        'fontStyle': this.selectedFont,
        'type': 3
      }
    }
    else if (this.type == 4) {
      obj = {
        'cardId': this.cardId,
        'nfcColor': this.fillColor,
        'frontColor': this.cardColor,
        'logoSize': this.frontLogoSize,
        'deleteNfc': this.nfc,
        'backColor': this.cardColorBack,
        'LDLogo': 2,
        'excelData': this.excelData,
        'customCardDesign': this.frontUploadCustomCard,
        'backCardDesign': this.backUploadCustomCard,
        'quantity': this.quantity,
        'deleteQrCode': this.qr,
        'backLDLogo': 2,
        'fontStyle': this.selectedFont,
        'type': 4
      }
    }

    this.formData = obj;
    // console.log(this.formData)
    // if front custom logo is uploaded
    if (this.showClose == true) {
      this.formData['uploadLogo'] = this.uploadFrontLogo;
      this.formData['frontCustomLogoMarginLeft'] = this.frontMarginLeft;
      this.formData['frontCustomLogoMarginTop'] = this.frontMarginTop;
      this.formData['frontCustomLogoMarginRight'] = this.frontMarginRight;
      this.formData['frontCustomLogoMarginBottom'] = this.frontMarginBottom;
    }

    // if show back qr is true then send
    if (this.showBackQR == true) {
      this.formData['backQr'] = 1;
    }
    else if (this.showBackQR == false) {
      this.formData['backQr'] = 0;
    }

    // sending card price , cardHolderEmail & userId
    this.formData['cardPrice'] = this.cardPrice;
    this.formData['cardHolderEmail'] = this.cardForm.controls['email'].value;
    if (this.userData != undefined) {
      this.formData['userId'] = this.userData._id;
    }

    // if card back logo is deleted
    if (this.showLogo == false) {
      this.formData['deleteBackLogo'] = 0
    }
    // if card back logo is NOT deleted
    else if (this.showLogo == true) {
      this.formData['deleteBackLogo'] = 1;
      this.formData['backLogo'] = this.uploadBackLogo;
      this.formData['backLogoSize'] = this.BackLogoSize;
      this.formData['backCustomLogoBottom'] = this.backBottom;
      this.formData['backCustomLogoRight'] = this.backRight;
    }

    // if card front logo not deleted 
    if (this.showLogoFront == true) {
      this.formData['deleteFrontLogo'] = 1
    }
    // if card front logo deleted
    else if (this.showLogoFront == false) {
      this.formData['deleteFrontLogo'] = 0
    }

    // admin panel requirement
    if (this.backshowClose == false) {
      this.formData['backUploadLogo'] = 2;
    } else if (this.backshowClose == true) {
      this.formData['backUploadLogo'] = 1;
    }

    // console.log(Object.fromEntries(this.formData))
    // console.log(this.formData)

    // saving data into servie
    this.svc.saveData(this.formData);

    // localStorage.setItem('cardData', JSON.stringify(this.formData))
    this.router.navigateByUrl('/shipping-card')

  }

  // check if file is selected or not
  checkUpload() {
    if (this.uploadApprove == false) {
      this.toastr.error("Please Select File")
    } else {
      this.toastr.success("Excel uploaded Successfully")
      this.buyCard();
    }
  }


  // upload excel
  addFile(ev: any) {
    this.excelName = ''
    let workBook: any;
    let jsonData: any;
    const reader = new FileReader();
    const file = ev.target.files[0];


    // console.log(file)
    reader.onload = (event) => {
      const data = reader.result;
      workBook = XLSX.read(data, { type: 'binary' });
      jsonData = workBook.SheetNames.reduce((initial: any, name: any) => {
        const sheet = workBook.Sheets[name];
        initial[name] = XLSX.utils.sheet_to_json(sheet);
        return initial;
      }, {});
      const dataString = JSON.stringify(jsonData);

      // console.log(jsonData.Sample)
      if (jsonData.Sample == undefined) {
        this.toastr.error('Please upload valid excel sheet or you can download dummy excel sheet from the link given below')
      }
      const requiredKeys = ['Name', 'Email', 'Role'];
      this.personalCards = []

      jsonData.Sample.map((arr: any) => {

        if (arr?.Name != undefined && arr?.Email != undefined && arr?.Role != undefined && arr?.Name?.trim().length != 0 && arr?.Email?.trim().length != 0 && arr?.Role?.trim().length != 0) {



          this.personalCards.push({
            name: arr?.Name,
            email: arr?.Email.trim().toLowerCase(),
            role: arr?.Role == 'User' ? 1 : 2
          })
        }

      })

      if (this.passData == false) {
        this.personalCards = []
        this.passData = true;
      }

      // if (this.personalCards.length == jsonData.Sample.length) {
      if (this.personalCards.length > 0) {
        this.excelName = ev.target.files[0].name;
        this.excelData = {
          ['personalCards']: this.personalCards
        };
        this.quantity = this.excelData.personalCards.length;
        this.uploadApprove = true;
      } else {
        this.toastr.error('Please upload valid excel sheet or you can download dummy excel sheet from the link given below');
      }
    }

    reader.readAsBinaryString(file);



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
        }
        else if (this.currency == 'USD') {
          if (localStorage.getItem('cardPriceUSD')) {
            this.cardPrice = localStorage.getItem('cardPriceUSD');
          }
        }
      },
      error: (err: any) => {
      }
    })
  }

  onFontSelectionChange(font: any) {
    this.selectedFont = font;
  }

  ngOnDestroy() {

  }

}


