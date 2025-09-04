import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ServicesService } from 'src/app/shared/services.service';

@Component({
  selector: 'app-otp-modal',
  templateUrl: './otp-modal.component.html',
  styleUrls: ['./otp-modal.component.scss']
})
export class OtpModalComponent implements OnInit {

  otpForm!: FormGroup;
  submitted: boolean = false;
  otp: any;
  showOtp: boolean = false;

  constructor(
    private spinner: NgxSpinnerService,
    private service: ServicesService,
    private toaster: ToastrService,
    public dialogRef: MatDialogRef<OtpModalComponent>,
  ) { }

  ngOnInit(): void {
    this.otpForm = new FormGroup({
      "email": new FormControl('', [Validators.required, Validators.email]),
      "cardType": new FormControl('', [Validators.required]),
    })
  }

  // validation
  get f(): { [key: string]: AbstractControl } {
    return this.otpForm.controls;
  }

  sendOtp() {
    this.spinner.show();
    this.submitted = true;
    if (this.otpForm.invalid) {
      for (const control of Object.keys(this.otpForm.controls)) {
        this.otpForm.controls[control].markAsTouched();
      }
      return;
    }
    var obj = {
      "email": this.otpForm.controls['email'].value,
      "cardType": Number(this.otpForm.controls['cardType'].value)
    }
    this.service.postRequest(ApiUrl.resendImpersonalOtp, obj).subscribe({
      next: (res: any) => {
        if (res.success == false) {
          this.toaster.error(res.message);
          this.spinner.hide();
        } else if (res.success == true) {
          this.toaster.success(res.message)
          this.otp = res.otp;
          this.showOtp = true;
          this.spinner.hide();
        }
      },
      error: (err: any) => {
        this.spinner.hide();
      }
    })

  }

  closeModal(): void {
    this.dialogRef.close();
  }

}
