import { Component, DoCheck, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ServicesService } from 'src/app/shared/services.service';
import { environment } from 'src/environments/environment';

import { DatasaveService } from 'src/app/shared/datasave.service';

import { NgxSpinnerService } from 'ngx-spinner';
import { OtpModalComponent } from 'src/app/pages/otp-modal/otp-modal.component';
import { ModalComponent } from 'src/app/pages/modal/modal.component';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { AssignCardComponent } from '../assign-card/assign-card.component';
import { CookiesPageComponent } from 'src/app/pages/cookies-page/cookies-page.component';
import { MatBottomSheet } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-panel',
  templateUrl: './panel.component.html',
  styleUrls: ['./panel.component.scss']
})

export class PanelComponent implements OnInit, DoCheck {

  imgUrl = environment.imgBaseUrl;

  section: any;
  userData: any;
  lang: any;
  // company details
  companyLogo = "assets/company panel/logo.webp";
  companyName = "";
  companyBanner = "";
  companyData: any;
  showTopLogo: boolean = false;

  subscription: any;
  constructor(
    private service: ServicesService,
    private toastr: ToastrService,
    private translate: TranslateService,
    private dialog: MatDialog,
    private svc: DatasaveService,
    private spinner: NgxSpinnerService,
    private router: Router,
    private bottomSheet: MatBottomSheet
  ) {

    this.spinner.show();
    var ln: any = this.svc.getLang();
    if (ln.langName == "English") {
      this.lang = 'en'
    } else if (ln.langName == "Polish") {
      this.lang = 'pl'
    }
    this.translate.use(this.lang)
    // console.log(this.lang)
    // Subscribe to abc$ and execute abc() when it emits a value
    this.subscription = this.svc.abc$.subscribe(() => {
      this.getCompanyDetails();
    });

  }

  ngOnInit(): void {

    // this is used to remove bottom sheet in this component
    localStorage.setItem('bottom', 'true');
    let sheetRef = this.bottomSheet.open(CookiesPageComponent);
    sheetRef.dismiss();

    this.getCompanyDetails();
    this.userData = localStorage.getItem('userData');
    this.userData = JSON.parse(this.userData)

    this.section = localStorage.getItem('section')

  }

  ngDoCheck() {
    this.section = localStorage.getItem('section');
  }

  // get company details
  getCompanyDetails() {
    this.spinner.show();

    this.service.getRequest(ApiUrl.getCompanyDetails).subscribe({
      next: (res: any) => {
        // console.log(res);
        if (res.success == true) {
          this.companyData = res?.data;
          // console.log(this.companyData);
          //  by default null is not company data is added
          if (this.companyData == null) {
            this.companyLogo = "assets/company panel/logo.webp";
            this.showTopLogo = true;
          }
          if (this.companyData?.companyName) {
            this.companyName = this.companyData?.companyName;
            if (this.companyData?.logo) {
              this.showTopLogo = true;
            } else {
              this.showTopLogo = false;
            }
          } else {
            this.showTopLogo = true;
          }

          if (this.companyData?.logo) {
            this.showTopLogo = true;
            this.companyLogo = this.imgUrl + this.companyData?.logo;
          } else {
            if (this.companyData?.companyName && this.companyData?.companyName?.length > 0) {
              this.showTopLogo = false;
            } else {
              this.showTopLogo = true;
              this.companyLogo = "assets/company panel/logo.webp";
            }
          }

          this.spinner.hide();
        } else if (res.success == false) {
          this.toastr.error(res.message);
          this.spinner.hide();
        }
      }, error: (err: any) => {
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
      }
    })
  }

  // resend OTP
  resendOTP() {
    this.openOtpModal();
  }
  // resend OTP Modal
  openOtpModal() {
    const dialogRef = this.dialog.open(OtpModalComponent, {
      width: '500px',
      height: 'auto'
    });
  }

  openDialog() {
    const dialogRef = this.dialog.open(ModalComponent, {
      width: '500px',
      height: 'auto'
    });
  }

  redirectToAddUser() {
    this.router.navigateByUrl('/companyPanel/addUser')
  }

  openAssignCardModal() {
    const dialogRef = this.dialog.open(AssignCardComponent, {
      width: '500px',
      height: 'auto'
    });
  }

}

