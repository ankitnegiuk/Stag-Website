import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ServicesService } from 'src/app/shared/services.service';
import { environment } from 'src/environments/environment';
import { PanelComponent } from '../panel/panel.component';
import { DatasaveService } from 'src/app/shared/datasave.service';

@Component({
  selector: 'app-company-profile',
  templateUrl: './company-profile.component.html',
  styleUrls: ['./company-profile.component.scss']
})
export class CompanyProfileComponent implements OnInit {

  imgUrl = environment.imgBaseUrl;
  companyData: any;
  showApiBanner: boolean = false;
  showApiLogo: boolean = false;
  companyName: any;
  // logo
  companyLogo: any = '';
  logoURL: any = '';
  showCloseLogo: boolean = false;
  // banner
  companyBanner: any = '';
  bannerURL: any = '';
  showCloseBanner: boolean = false;

  constructor(
    private spinner: NgxSpinnerService,
    private toastr: ToastrService,
    private service: ServicesService,
    private svc: DatasaveService
  ) {

  }

  ngOnInit(): void {
    this.getCompanyDetails();
  }

  getCompanyDetails() {
    this.spinner.show();
    this.service.getRequest(ApiUrl.getCompanyDetails).subscribe({
      next: (res: any) => {
        // console.log(res)
        if (res.success == true) {
          this.companyData = res?.data;
          if (this.companyData != null && this.companyData != undefined) {
            this.companyName = this.companyData.companyName;
            if (this.companyData?.bannerImage?.length > 0) {
              this.showCloseBanner = true;
              this.showApiBanner = true;
            }
            if (this.companyData?.logo?.length > 0) {
              this.showCloseLogo = true;
              this.showApiLogo = true;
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

  // Logo Image Preview
  onSelectFile(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.companyLogo = event.target.files[0];

      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop()
      if (extension == 'JPG' || extension == 'jpg' || extension == 'jpeg' || extension == 'JPEG' || extension == 'PNG' || extension == 'png') {
        reader.readAsDataURL(event.target.files[0]); // read file as data url

        reader.onload = (event: any) => { // called once readAsDataURL is completed
          this.logoURL = event.target.result;
          this.showCloseLogo = true;
        }
      } else {
        this.toastr.error("Only JPG/jpg/JPEG/jpeg/PNG/png file is required")
        return
      }

    }
  }

  // remove logo
  removeCompanyLogo() {
    this.showCloseLogo = false;
    this.logoURL = '';
    this.companyLogo = '';
    this.showApiLogo = false;
  }


  // Banner Image Preview
  onSelectFile2(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.companyBanner = event.target.files[0];
      // console.log(this.companyBanner)

      var reader = new FileReader();
      var extension = event.target.files[0].name.split('.').pop()
      if (extension == 'JPG' || extension == 'jpg' || extension == 'jpeg' || extension == 'JPEG' || extension == 'PNG' || extension == 'png') {
        reader.readAsDataURL(event.target.files[0]); // read file as data url
        // console.log(reader)

        reader.onload = (event: any) => { // called once readAsDataURL is completed
          this.bannerURL = event.target.result;
          this.showCloseBanner = true;
          // console.log(this.bannerURL)

        }
      } else {
        this.toastr.error("Only JPG/jpg/JPEG/jpeg/PNG/png file is required")
        return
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

  submit() {
    this.spinner.show();
    const formData: any = new FormData();

    // if banner is added or updated then send new banner image else send api banner image path
    if (this.showApiBanner == false) {
      formData.append('bannerImage', this.companyBanner);
    } else {
      formData.append('bannerImage', this.companyData?.bannerImage);
    }

    // if logo is added or updated then send new logo image else send api logo image path
    if (this.showApiLogo == false) {
      formData.append('logo', this.companyLogo);
    } else {
      formData.append('logo', this.companyData?.logo);
    }

    formData.append('companyName', this.companyName ? this.companyName.trim() : '');
    this.service.postRequest(ApiUrl.addCompanyDetails, formData).subscribe({
      next: (res: any) => {
        // console.log(res)
        if (res.success == true) {
          this.toastr.success(res.message);
          this.getCompanyDetails();
          // calling panel component to refresh
          this.svc.callPanelComponent();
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
}
