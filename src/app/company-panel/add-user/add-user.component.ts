import { Component, ElementRef, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';
import * as _ from 'lodash';
import * as XLSX from 'XLSX';
import { ExcelService } from 'src/app/shared/excel.service';
import Swal from 'sweetalert2';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.scss'],
})
export class AddUserComponent implements OnInit {
  imgUrl = environment.imgBaseUrl;

  update: boolean = false;
  lang: any;
  userForm!: FormGroup;
  submitted: boolean = false;
  id: any;
  // excel
  uploadApprove = false;
  excelData: any = [];
  personalCards: any = [{}];
  excelName: any = '';
  passData = true;
  userDetails: any;
  undefinedRows: number[] = []; // Array to store row numbers of undefined fields
  dissableUploadButton: boolean = false;

  // user details
  userData: any;

  // social link
  linksGetArray: any;
  faceBookLink: any = '';
  whatsAppLink: any = '';
  instagramLink: any = '';
  linkedInLink: any = '';
  payPalLink: any = '';
  twitterLink: any = '';
  spotifyLink: any = '';
  pinterestLink: any = '';
  soundcloudLink: any = '';
  discordLink: any = '';
  tiktokLink: any = '';
  twitchLink: any = '';
  bookingComLink: any = '';
  tripadvisorLink: any = '';
  airBnbLink: any = '';
  // onlyFansLink: any = '';
  redditLink: any = '';
  mySpaceLink: any = '';
  snapChatLink: any = '';
  websiteLink: any = '';

  // images
  showApiBanner: boolean = false;
  showApiProfileImage: boolean = false;
  // profile image
  profileImage: any = '';
  profileImageUrl: any = '';
  showCloseProfileImage: boolean = false;
  // banner image
  companyBanner: any = '';
  bannerURL: any = '';
  showCloseBanner: boolean = false;

  constructor(
    private spinner: NgxSpinnerService,
    private service: ServicesService,
    private toastr: ToastrService,
    private translate: TranslateService,
    private svc: DatasaveService,
    private route: ActivatedRoute,
    private excelService: ExcelService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    if (this.id != undefined) {
      this.update = true;
      this.getUserDetails();
    }

    var ln: any = this.svc.getLang();
    if (ln.langName == 'English') {
      this.lang = 'en';
    } else if (ln.langName == 'Polish') {
      this.lang = 'pl';
    }
    this.translate.use(this.lang);
    localStorage.setItem('section', '4');

    this.userForm = new FormGroup({
      firstName: new FormControl('', [Validators.required]),
      lastName: new FormControl('', [Validators.required]),
      companyName: new FormControl(''),
      jobPosition: new FormControl(''),
      city: new FormControl(''),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,3}$'),
      ]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\+?[0-9]{8,16}$/),
      ]),
      bio: new FormControl(''),
      faceBook: new FormControl(''),
      whatsApp: new FormControl(''),
      instagram: new FormControl(''),
      linkedIn: new FormControl(''),
      payPal: new FormControl(''),
      twitter: new FormControl(''),
      spotify: new FormControl(''),
      pinterest: new FormControl(''),
      soundcloud: new FormControl(''),
      discord: new FormControl(''),
      tiktok: new FormControl(''),
      twitch: new FormControl(''),
      bookingCom: new FormControl(''),
      tripadvisor: new FormControl(''),
      airBnb: new FormControl(''),
      reddit: new FormControl(''),
      mySpace: new FormControl(''),
      snapChat: new FormControl(''),
      website: new FormControl(''),
    });
  }

  // validation
  get f(): { [key: string]: AbstractControl } {
    return this.userForm.controls;
  }

  addUser() {
    this.submitted = true;
    if (this.userForm.invalid) {
      for (const control of Object.keys(this.userForm.controls)) {
        this.userForm.controls[control].markAsTouched();
      }
      return;
    }
    // this.spinner.show();
    const formData: any = new FormData();

    var links = [
      {
        type: 'Facebook',
        link: this.userForm.controls['faceBook'].value
          ? this.userForm.controls['faceBook']?.value.trim()
          : '',
      },
      {
        type: 'WhatsApp',
        link: this.userForm.controls['whatsApp'].value
          ? this.userForm.controls['whatsApp']?.value.trim()
          : '',
      },
      {
        type: 'Instagram',
        link: this.userForm.controls['instagram'].value
          ? this.userForm.controls['instagram']?.value.trim()
          : '',
      },
      {
        type: 'LinkedIn',
        link: this.userForm.controls['linkedIn'].value
          ? this.userForm.controls['linkedIn']?.value.trim()
          : '',
      },
      {
        type: 'PayPal',
        link: this.userForm.controls['payPal'].value
          ? this.userForm.controls['payPal']?.value.trim()
          : '',
      },
      {
        type: 'Twitter',
        link: this.userForm.controls['twitter'].value
          ? this.userForm.controls['twitter']?.value.trim()
          : '',
      },
      {
        type: 'Spotify',
        link: this.userForm.controls['spotify'].value
          ? this.userForm.controls['spotify']?.value.trim()
          : '',
      },
      {
        type: 'Pinterest',
        link: this.userForm.controls['pinterest'].value
          ? this.userForm.controls['pinterest']?.value.trim()
          : '',
      },
      {
        type: 'Soundcloud',
        link: this.userForm.controls['soundcloud'].value
          ? this.userForm.controls['soundcloud']?.value.trim()
          : '',
      },
      {
        type: 'Discord',
        link: this.userForm.controls['discord'].value
          ? this.userForm.controls['discord']?.value.trim()
          : '',
      },
      {
        type: 'Tiktok',
        link: this.userForm.controls['tiktok'].value
          ? this.userForm.controls['tiktok']?.value.trim()
          : '',
      },
      {
        type: 'Twitch',
        link: this.userForm.controls['twitch'].value
          ? this.userForm.controls['twitch']?.value.trim()
          : '',
      },
      {
        type: 'Booking.com',
        link: this.userForm.controls['bookingCom'].value
          ? this.userForm.controls['bookingCom']?.value.trim()
          : '',
      },
      {
        type: 'Tripadvisor',
        link: this.userForm.controls['tripadvisor'].value
          ? this.userForm.controls['tripadvisor']?.value.trim()
          : '',
      },
      {
        type: 'Airbnb',
        link: this.userForm.controls['airBnb'].value
          ? this.userForm.controls['airBnb']?.value.trim()
          : '',
      },
      {
        type: 'Reddit',
        link: this.userForm.controls['reddit'].value
          ? this.userForm.controls['reddit']?.value.trim()
          : '',
      },
      {
        type: 'Myspace',
        link: this.userForm.controls['mySpace'].value
          ? this.userForm.controls['mySpace']?.value.trim()
          : '',
      },
      {
        type: 'Snapchat',
        link: this.userForm.controls['snapChat'].value
          ? this.userForm.controls['snapChat']?.value.trim()
          : '',
      },
      {
        type: 'Website',
        link: this.userForm.controls['website'].value
          ? this.userForm.controls['website']?.value.trim()
          : '',
      },
    ];

    links.forEach((link, index) => {
      formData.append(`links[${index}][type]`, link.type);
      formData.append(`links[${index}][link]`, link.link);
    });

    formData.append(
      'firstName',
      this.userForm.controls['firstName'].value.trim()
    );
    formData.append(
      'lastName',
      this.userForm.controls['lastName'].value.trim()
    );
    formData.append(
      'companyName',
      this.userForm.controls['companyName']?.value
        ? this.userForm.controls['companyName'].value.trim()
        : ''
    );
    formData.append(
      'jobPosition',
      this.userForm.controls['jobPosition'].value
        ? this.userForm.controls['jobPosition'].value.trim()
        : ''
    );
    formData.append(
      'city',
      this.userForm.controls['city'].value
        ? this.userForm.controls['city']?.value.trim()
        : ''
    );
    formData.append('phoneNumber', this.userForm.controls['phone'].value);
    formData.append('email', this.userForm.controls['email'].value.trim());
    formData.append(
      'bio',
      this.userForm.controls['bio'].value
        ? this.userForm.controls['bio']?.value.trim()
        : ''
    );
    formData.append('language', this.lang);

    // if banner is added or updated then send new banner image else send api banner image path
    if (this.showApiBanner == false) {
      formData.append('bannerImage', this.companyBanner);
    } else {
      formData.append('bannerImage', this.userData?.bannerImage);
    }

    // if logo is added or updated then send new logo image else send api logo image path
    if (this.showApiProfileImage == false) {
      formData.append('profileImage', this.profileImage);
    } else {
      formData.append('profileImage', this.userData?.profileImage);
    }

    // console.log(Object.fromEntries(formData))
    // return

    // ***************** if update is false then add api called else edit api called *****************
    if (this.update == false) {
      this.service.postRequest(ApiUrl.addUser, formData).subscribe({
        next: (res: any) => {
          // console.log(res, 'respone')
          if (res.success == true) {
            this.toastr.success(res.message);
            this.userForm.reset();
            this.spinner.hide();
            this.showPopUp();
          } else if (res.success == false) {
            this.toastr.error(res.message, '', { timeOut: 8000 });
            this.userForm.reset();

            this.showApiBanner = false;
            this.showApiProfileImage = false;
            // profile image
            this.profileImage = '';
            this.profileImageUrl = '';
            this.showCloseProfileImage = false;
            // banner image
            this.companyBanner = '';
            this.bannerURL = '';
            this.showCloseBanner = false;

            this.spinner.hide();
          }
        },
        error: (err: any) => {
          this.spinner.hide();
          if (err.error) {
            var errorMessage = err.error.message;
            this.toastr.error(errorMessage, '', { timeOut: 8000 });
          } else {
            var messages1 = err;
            if (messages1.status == 404) {
              this.toastr.error('HttpErrorResponse 404 Page Not Found', '', {
                timeOut: 8000,
              });
            }
            if (messages1.status == !404) {
              this.toastr.error('Unknown Error', '', { timeOut: 8000 });
            }
          }
        },
      });
    } else if (this.update == true) {
      this.service.putRequest(ApiUrl.updateUser + this.id, formData).subscribe({
        next: (res: any) => {
          // console.log(res, 'update res');
          if (res.success == true) {
            this.toastr.success(res.message);
            this.router.navigateByUrl('/companyPanel/myCards');
            this.spinner.hide();
          } else if (res.success == false) {
            this.toastr.error(res.message, '', { timeOut: 8000 });
            this.spinner.hide();
          }
        },
        error: (err: any) => {
          this.spinner.hide();
          if (err.error) {
            var errorMessage = err.error.message;
            this.toastr.error(errorMessage, '', { timeOut: 8000 });
          } else {
            var messages1 = err;
            if (messages1.status == 404) {
              this.toastr.error('HttpErrorResponse 404 Page Not Found', '', {
                timeOut: 8000,
              });
            }
            if (messages1.status == !404) {
              this.toastr.error('Unknown Error', '', { timeOut: 8000 });
            }
          }
        },
      });
    }
  }

  // check if file is selected or not
  checkUpload() {
    if (this.uploadApprove == false) {
      this.toastr.error('Please Select File');
    } else {
      if (this.undefinedRows.length > 0) {
        this.confirmUploadExcel();
      }
      // call api to upload excel
      else this.SubmitUsersExcel();
    }
  }

  // ********** download sample excel file code below **********
  downloadDummyFile() {
    this.excelService.exportAsExcelFile(this.workbookData, 'Sample');
  }

  data1 = [
    {
      name: 'Sample', //sheet1 with name data1
      values: [
        { header: 'Serial No.', value: '' },
        { header: 'First Name', value: '' },
        { header: 'Last Name', value: '' },
        { header: 'Company Name (Optional)', value: '' },
        { header: 'Job Position (Optional)', value: '' },
        { header: 'City (Optional)', value: '' },
        { header: 'Email', value: '' },
        { header: 'Phone Number', value: '' },
        { header: 'Bio (Optional)', value: '' },
        { header: 'Facebook', value: '' },
        { header: 'WhatsApp', value: '' },
        { header: 'Instagram', value: '' },
        { header: 'LinkedIn', value: '' },
        { header: 'PayPal', value: '' },
        { header: 'Twitter', value: '' },
        { header: 'Spotify', value: '' },
        { header: 'Pinterest', value: '' },
        { header: 'Soundcloud', value: '' },
        { header: 'Discord', value: '' },
        { header: 'Tiktok', value: '' },
        { header: 'Twitch', value: '' },
        { header: 'Booking.com', value: '' },
        { header: 'Tripadvisor', value: '' },
        { header: 'Airbnb', value: '' },
        { header: 'Reddit', value: '' },
        { header: 'Myspace', value: '' },
        { header: 'Snapchat', value: '' },
        { header: 'Website', value: '' },
      ],
    },
  ];

  workbookData = this.transform(this.data1);

  transform(data: { name: any; values: any }[]) {
    const noOfRowaToGenerate = 1;
    return data.map(({ name, values }) => {
      const headers = values.reduce(
        (prev: any, next: { header: any; value: { name: any }[] }) => ({
          ...prev,
          [next.header]: Array.isArray(next.value)
            ? next.value.map(({ name }) => name)
            : next.value,
        }),
        {}
      );
      return {
        workSheet: name,
        rows: Array(noOfRowaToGenerate).fill(headers),
      };
    });
  }

  // ********** download sample excel file code above **********

  // ************ select excel and validate code below *************
  addFile(ev: any) {
    this.excelName = '';
    let workBook: any;
    let jsonData: any;
    const reader = new FileReader();
    const file = ev.target.files[0];
    this.undefinedRows = [];
    reader.onload = (event) => {
      const data = reader.result;
      workBook = XLSX.read(data, { type: 'binary' });
      jsonData = workBook.SheetNames.reduce((initial: any, name: any) => {
        const sheet = workBook.Sheets[name];
        initial[name] = XLSX.utils.sheet_to_json(sheet);
        return initial;
      }, {});
      const dataString = JSON.stringify(jsonData);
      if (jsonData.Sample == undefined) {
        this.toastr.error(
          'Please upload valid excel sheet or you can download dummy excel sheet from the link given below'
        );
      }
      this.userDetails = [];
      jsonData.Sample.map((arr: any, index: number) => {
        let ValidFields = false;
        if (
          arr?.['Serial No.'] == undefined ||
          (String(arr?.['Serial No.'])?.trim().length == 0 &&
            arr?.['First Name'] != undefined &&
            arr?.['Last Name'] != undefined &&
            arr?.Email != undefined &&
            arr?.['Phone Number'] != undefined &&
            arr?.['First Name']?.trim().length != 0 &&
            arr?.['Last Name']?.trim().length != 0 &&
            arr?.Email?.trim().length != 0 &&
            String(arr?.['Phone Number'])?.trim().length != 0 &&
            String(arr?.['Phone Number'])?.trim().length >= 8 &&
            // String(arr?.['Phone Number'])?.trim().length <= 16 &&
            arr?.Email?.trim().match('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,3}$') !== null)
        ) {
          this.toastr.error('serial number is not present');
          this.dissableUploadButton = true;
          return;
        } else {
          if (
            arr?.['First Name'] != undefined &&
            arr?.['Last Name'] != undefined &&
            arr?.Email != undefined &&
            arr?.['Phone Number'] != undefined &&
            arr?.['First Name']?.trim().length != 0 &&
            arr?.['Last Name']?.trim().length != 0 &&
            arr?.Email?.trim().length != 0 &&
            String(arr?.['Phone Number'])?.trim().length != 0 &&
            String(arr?.['Phone Number'])?.trim().length >= 8 &&
            String(arr?.['Phone Number'])?.trim().length <= 16 &&
            arr?.Email?.trim().match('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,3}$') != null
          ) {
            var modifiedEmail: any = arr?.Email;
            modifiedEmail = modifiedEmail?.trim().toLowerCase()

            this.userDetails.push({
              firstName: arr?.['First Name'] ? arr?.['First Name'] : '',
              lastName: arr?.['Last Name'] ? arr?.['Last Name'] : '',
              companyName: arr?.['Company Name (Optional)']
                ? arr?.['Company Name (Optional)']
                : '',
              jobPosition: arr?.['Job Position (Optional)']
                ? arr?.['Job Position (Optional)']
                : '',
              city: arr?.['City (Optional)'] ? arr?.['City (Optional)'] : '',
              phoneNumber: String(arr?.['Phone Number'])?.trim()
                ? String(arr?.['Phone Number'])?.trim()
                : '',
              email: modifiedEmail ? modifiedEmail : '',
              // email: arr.Email ? arr.Email : '',
              bio: arr?.['Bio (Optional)'] ? arr?.['Bio (Optional)'] : '',
              language: this.lang,
              links: [
                {
                  type: 'Facebook',
                  link:
                    arr?.['Facebook'] == undefined
                      ? ''
                      : arr?.['Facebook'].trim()
                        ? arr?.['Facebook'].trim()
                        : '',
                },
                {
                  type: 'WhatsApp',
                  link:
                    arr?.['WhatsApp'] == undefined
                      ? ''
                      : arr?.['WhatsApp'].trim()
                        ? arr?.['WhatsApp'].trim()
                        : '',
                },
                {
                  type: 'Instagram',
                  link:
                    arr?.['Instagram'] == undefined
                      ? ''
                      : arr?.['Instagram'].trim()
                        ? arr?.['Instagram'].trim()
                        : '',
                },
                {
                  type: 'LinkedIn',
                  link:
                    arr?.['LinkedIn'] == undefined
                      ? ''
                      : arr?.['LinkedIn'].trim()
                        ? arr?.['LinkedIn'].trim()
                        : '',
                },
                {
                  type: 'PayPal',
                  link:
                    arr?.['PayPal'] == undefined
                      ? ''
                      : arr?.['PayPal'].trim()
                        ? arr?.['PayPal'].trim()
                        : '',
                },
                {
                  type: 'Twitter',
                  link:
                    arr?.['Twitter'] == undefined
                      ? ''
                      : arr?.['Twitter'].trim()
                        ? arr?.['Twitter'].trim()
                        : '',
                },
                {
                  type: 'Spotify',
                  link:
                    arr?.['Spotify'] == undefined
                      ? ''
                      : arr?.['Spotify'].trim()
                        ? arr?.['Spotify'].trim()
                        : '',
                },
                {
                  type: 'Pinterest',
                  link:
                    arr?.['Pinterest'] == undefined
                      ? ''
                      : arr?.['Pinterest'].trim()
                        ? arr?.['Pinterest'].trim()
                        : '',
                },
                {
                  type: 'Soundcloud',
                  link:
                    arr?.['Soundcloud'] == undefined
                      ? ''
                      : arr?.['Soundcloud'].trim()
                        ? arr?.['Soundcloud'].trim()
                        : '',
                },
                {
                  type: 'Discord',
                  link:
                    arr?.['Discord'] == undefined
                      ? ''
                      : arr?.['Discord'].trim()
                        ? arr?.['Discord'].trim()
                        : '',
                },
                {
                  type: 'Tiktok',
                  link:
                    arr?.['Tiktok'] == undefined
                      ? ''
                      : arr?.['Tiktok'].trim()
                        ? arr?.['Tiktok'].trim()
                        : '',
                },
                {
                  type: 'Twitch',
                  link:
                    arr?.['Twitch'] == undefined
                      ? ''
                      : arr?.['Twitch'].trim()
                        ? arr?.['Twitch'].trim()
                        : '',
                },
                {
                  type: 'Booking.com',
                  link:
                    arr?.['Booking.com'] == undefined
                      ? ''
                      : arr?.['Booking.com'].trim()
                        ? arr?.['Booking.com'].trim()
                        : '',
                },
                {
                  type: 'Tripadvisor',
                  link:
                    arr?.['Tripadvisor'] == undefined
                      ? ''
                      : arr?.['Tripadvisor'].trim()
                        ? arr?.['Tripadvisor'].trim()
                        : '',
                },
                {
                  type: 'Airbnb',
                  link:
                    arr?.['Airbnb'] == undefined
                      ? ''
                      : arr?.['Airbnb'].trim()
                        ? arr?.['Airbnb'].trim()
                        : '',
                },
                {
                  type: 'Reddit',
                  link:
                    arr?.['Reddit'] == undefined
                      ? ''
                      : arr?.['Reddit'].trim()
                        ? arr?.['Reddit'].trim()
                        : '',
                },
                {
                  type: 'Myspace',
                  link:
                    arr?.['Myspace'] == undefined
                      ? ''
                      : arr?.['Myspace'].trim()
                        ? arr?.['Myspace'].trim()
                        : '',
                },
                {
                  type: 'Snapchat',
                  link:
                    arr?.['Snapchat'] == undefined
                      ? ''
                      : arr?.['Snapchat'].trim()
                        ? arr?.['Snapchat'].trim()
                        : '',
                },
                {
                  type: 'Website',
                  link:
                    arr?.['Website'] == undefined
                      ? ''
                      : arr?.['Website'].trim()
                        ? arr?.['Website'].trim()
                        : '',
                },
              ],
            });
          } else {
            if (
              String(arr?.['Serial No.']).trim()?.length > 0 &&
              arr?.['Serial No.'] != undefined
            ) {
              this.undefinedRows.push(arr?.['Serial No.']); // Adding row number (+2 because array index starts at 0 and row number starts at 2)
            }
          }
        }
      });
      if (this.passData == false) {
        this.userDetails = [];
        this.passData = true;
      }
      if (this.userDetails.length > 0) {
        this.excelName = ev.target.files[0].name;
        this.excelData = {
          ['userDetails']: this.userDetails,
        };
        this.uploadApprove = true;
      } else {
        this.toastr.error(
          'Please upload valid excel sheet or you can download dummy excel sheet from the link given below'
        );
      }
    };
    reader.readAsBinaryString(file);
  }
  // ************ select excel and validate code above *************

  confirmUploadExcel() {
    if (this.lang == 'en') {
      Swal.fire({
        title: 'Are you sure want to Submit this Excel ?',
        text:
          'These rows' +
          ' ' +
          this.undefinedRows +
          ' ' +
          'have incorrect data and these users will not be created.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, Submit it!',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#000000',
      }).then((result) => {
        if (result.value) {
          this.excelName = '';
          this.SubmitUsersExcel();
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          this.excelName = '';
          return;
        }
      });
    } else if (this.lang == 'pl') {
      Swal.fire({
        title: 'Czy na pewno chcesz przesłać ten program Excel?',
        text:
          'Te rzędy' +
          ' ' +
          this.undefinedRows +
          ' ' +
          'mają nieprawidłowe dane i ci użytkownicy nie zostaną utworzeni.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Tak, prześlij!',
        cancelButtonText: 'Anulować',
        confirmButtonColor: '#000000',
      }).then((result) => {
        if (result.value) {
          this.excelName = '';
          this.SubmitUsersExcel();
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          this.excelName = '';
          return;
        }
      });
    }
  }

  // upload excel api
  SubmitUsersExcel() {
    var obj = {
      data: this.userDetails,
    };
    // console.log(obj);

    this.service.postRequest(ApiUrl.addExcelUser, obj).subscribe({
      next: (res: any) => {
        // console.log(res);
        if (res.success == true) {
          this.toastr.success(res.message);
          this.excelName = '';
          this.userDetails = [];
          this.spinner.hide();
          this.showPopUp();
        } else if (res.success == false) {
          this.toastr.error(res.message, '', { timeOut: 8000 });
          this.excelName = '';
          this.userDetails = [];
          this.spinner.hide();
        }
      },
      error: (err: any) => {
        this.spinner.hide();
        if (err.error) {
          var errorMessage = err.error.message;
          this.toastr.error(errorMessage, '', { timeOut: 8000 });
        } else {
          var messages1 = err;
          if (messages1.status == 404) {
            this.toastr.error('HttpErrorResponse 404 Page Not Found', '', {
              timeOut: 8000,
            });
          }
          if (messages1.status == !404) {
            this.toastr.error('Unknown Error', '', { timeOut: 8000 });
          }
        }
      },
    });
  }

  getUserDetails() {
    this.spinner.show();
    this.service.getRequest(ApiUrl.getAddedUser + this.id).subscribe({
      next: (res: any) => {
        // console.log(res, 'res');
        if (res.success == true) {
          this.userData = res.data[0];
          // console.log(this.userData, 'user-data')
          this.linksGetArray = this.userData?.socialLinks?.map((x: any) => {
            var type = x.type;
            var link = x.link;
            if (type == 'Facebook') {
              this.faceBookLink = link ? link : '';
            } else if (type == 'WhatsApp') {
              this.whatsAppLink = link ? link : '';
            } else if (type == 'Instagram') {
              this.instagramLink = link ? link : '';
            } else if (type == 'LinkedIn') {
              this.linkedInLink = link ? link : '';
            } else if (type == 'PayPal') {
              this.payPalLink = link ? link : '';
            } else if (type == 'Twitter') {
              this.twitterLink = link ? link : '';
            } else if (type == 'Spotify') {
              this.spotifyLink = link ? link : '';
            } else if (type == 'Pinterest') {
              this.pinterestLink = link ? link : '';
            } else if (type == 'Soundcloud') {
              this.soundcloudLink = link ? link : '';
            } else if (type == 'Discord') {
              this.discordLink = link ? link : '';
            } else if (type == 'Tiktok') {
              this.tiktokLink = link ? link : '';
            } else if (type == 'Twitch') {
              this.twitchLink = link ? link : '';
            } else if (type == 'Booking.com') {
              this.bookingComLink = link ? link : '';
            } else if (type == 'Tripadvisor') {
              this.tripadvisorLink = link ? link : '';
            } else if (type == 'Airbnb') {
              this.airBnbLink = link ? link : '';
            }
            //  else if (type == 'Onlyfans') {
            //   this.onlyFansLink = link ? link : '';
            // }
            else if (type == 'Reddit') {
              this.redditLink = link ? link : '';
            } else if (type == 'Myspace') {
              this.mySpaceLink = link ? link : '';
            } else if (type == 'Snapchat') {
              this.snapChatLink = link ? link : '';
            }
          });

          this.websiteLink = this.userData?.websiteLink[0]?.link;

          this.userForm.controls['firstName'].setValue(
            this.userData?.firstName
          );
          this.userForm.controls['lastName'].setValue(this.userData?.lastName);

          if (this.userData?.companyName) {
            this.userForm.controls['companyName'].setValue(
              this.userData?.companyName
            );
          } else {
            this.userForm.controls['companyName'].setValue('');
          }

          if (this.userData?.jobPosition) {
            this.userForm.controls['jobPosition'].setValue(
              this.userData?.jobPosition
            );
          } else {
            this.userForm.controls['jobPosition'].setValue('');
          }

          if (this.userData?.city) {
            this.userForm.controls['city'].setValue(this.userData?.city);
          } else {
            this.userForm.controls['city'].setValue('');
          }
          this.userForm.controls['email'].setValue(this.userData?.email);
          this.userForm.controls['phone'].setValue(this.userData?.phoneNumber);
          this.userForm.controls['bio'].setValue(this.userData?.bio);
          this.userForm.controls['faceBook'].setValue(this.faceBookLink);
          this.userForm.controls['whatsApp'].setValue(this.whatsAppLink);
          this.userForm.controls['instagram'].setValue(this.instagramLink);
          this.userForm.controls['linkedIn'].setValue(this.linkedInLink);
          this.userForm.controls['payPal'].setValue(this.payPalLink);
          this.userForm.controls['twitter'].setValue(this.twitterLink);
          this.userForm.controls['spotify'].setValue(this.spotifyLink);
          this.userForm.controls['pinterest'].setValue(this.pinterestLink);
          this.userForm.controls['soundcloud'].setValue(this.soundcloudLink);
          this.userForm.controls['discord'].setValue(this.discordLink);
          this.userForm.controls['tiktok'].setValue(this.tiktokLink);
          this.userForm.controls['twitch'].setValue(this.twitchLink);
          this.userForm.controls['bookingCom'].setValue(this.bookingComLink);
          this.userForm.controls['tripadvisor'].setValue(this.tripadvisorLink);
          this.userForm.controls['airBnb'].setValue(this.airBnbLink);
          // this.userForm.controls['onlyFans'].setValue(this.onlyFansLink);
          this.userForm.controls['reddit'].setValue(this.redditLink);
          this.userForm.controls['mySpace'].setValue(this.mySpaceLink);
          this.userForm.controls['snapChat'].setValue(this.snapChatLink);
          this.userForm.controls['website'].setValue(this.websiteLink);

          if (
            this.userData?.profileImage &&
            this.userData?.profileImage?.length > 0
          ) {
            this.showApiProfileImage = true;
            this.showCloseProfileImage = true;
          } else {
            this.showApiProfileImage = false;
          }
          if (
            this.userData?.bannerImage &&
            this.userData?.bannerImage?.length > 0
          ) {
            this.showApiBanner = true;
            this.showCloseBanner = true;
          } else {
            this.showApiBanner = false;
          }

          this.spinner.hide();
        } else if (res.success == false) {
          // this.toastr.error(res.message);
        }
      },
      error: (err: any) => {
        this.spinner.hide();
        if (err.error) {
          var errorMessage = err.error.message;
          this.toastr.error(errorMessage);
        } else {
          var messages1 = err;
          if (messages1.status == 404) {
            this.toastr.error('HttpErrorResponse 404 Page Not Found');
          }
          if (messages1.status == !404) {
            this.toastr.error('Unknown Error');
          }
        }
      },
    });
  }

  // Profile Image Preview
  onSelectFile(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.profileImage = event.target.files[0];

      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop();
      if (
        extension == 'JPG' ||
        extension == 'jpg' ||
        extension == 'jpeg' ||
        extension == 'JPEG' ||
        extension == 'PNG' ||
        extension == 'png'
      ) {
        reader.readAsDataURL(event.target.files[0]); // read file as data url

        reader.onload = (event: any) => {
          // called once readAsDataURL is completed
          this.profileImageUrl = event.target.result;
          this.showCloseProfileImage = true;
        };
      } else {
        this.toastr.error('Only JPG/jpg/JPEG/jpeg/PNG/png file is required');
        return;
      }
    }
  }

  // remove profile image
  removeProfileImage() {
    this.showCloseProfileImage = false;
    this.profileImageUrl = '';
    this.profileImage = '';
    this.showApiProfileImage = false;
  }

  // Banner Image Preview
  onSelectFile2(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.companyBanner = event.target.files[0];

      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop();
      if (
        extension == 'JPG' ||
        extension == 'jpg' ||
        extension == 'jpeg' ||
        extension == 'JPEG' ||
        extension == 'PNG' ||
        extension == 'png'
      ) {
        reader.readAsDataURL(event.target.files[0]); // read file as data url

        reader.onload = (event: any) => {
          // called once readAsDataURL is completed
          this.bannerURL = event.target.result;
          this.showCloseBanner = true;
        };
      } else {
        this.toastr.error('Only JPG/jpg/JPEG/jpeg/PNG/png file is required');
        return;
      }
    }
  }

  // remove banner
  removeCompanyBanner() {
    this.showCloseBanner = false;
    this.bannerURL = '';
    this.companyBanner = '';
    this.showApiBanner = false;
  }

  showPopUp() {
    if (this.lang == 'en') {
      Swal.fire({
        title: '',
        text: 'Success! The user profile has been successfully created. The associated STAG card is now active and ready for use. You can manage and update details anytime through your company panel. Happy networking!',
        icon: 'success',
        confirmButtonColor: '#B6996C',
      });
    } else if (this.lang == 'pl') {
      Swal.fire({
        title: '',
        text: 'Powodzenie! Profil użytkownika został pomyślnie utworzony. Powiązana karta STAG jest teraz aktywna i gotowa do użycia. W każdej chwili możesz zarządzać i aktualizować dane poprzez panel firmowy. Miłego networkingu!',
        icon: 'success',
        confirmButtonColor: '#B6996C',
      });
    }
  }
  // onPhoneInputChange(event: Event) {
  //   const inputElement = event.target as HTMLInputElement;
  //   inputElement.value = inputElement.value.replace(/[^0-9+]/g, ''); // Allow only numbers and plus sign
  // }
  onPhoneInputChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const inputValue = inputElement.value;

    // Validate the input manually
    if (/^\+?[0-9]{8,16}$/.test(inputValue)) {
      this.userForm.controls['phone'].setErrors(null); // Clear any previous errors
    } else {
      this.userForm.controls['phone'].setErrors({ invalidInput: true });
    }
  }
}
