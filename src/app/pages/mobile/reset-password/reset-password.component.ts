import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validator, Validators, AbstractControl } from '@angular/forms';
import { ServicesService } from 'src/app/shared/services.service';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent implements OnInit {

  constructor(
    private service: ServicesService,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) { }

  userId: any
  changePassForm!: FormGroup;
  show1: boolean = false;
  show2: boolean = false;

  ngOnInit(): void {

    this.userId = this.route.snapshot.params['id']
    this.changePassForm = new FormGroup({
      password: new FormControl('', [Validators.required]),
      newPassword: new FormControl('', [Validators.required])
    })
  }

  changePassword() {
    if (this.changePassForm.invalid) {
      for (const control of Object.keys(this.changePassForm.controls)) {
        this.changePassForm.controls[control].markAsTouched();
      }
      return;
    }

    if (this.changePassForm.controls['password'].value == this.changePassForm.controls['newPassword'].value) {
      var obj = {
        "id": this.userId,
        "password": this.changePassForm.controls['newPassword'].value
      }
      this.service.putRequest(ApiUrl.changePassMobile, obj).subscribe({
        next: (res: any) => {
          if (res.success == true) {
            this.toastr.success(res.message, '', {
              positionClass: 'toast-top-right'
            });
            this.changePassForm.reset();
          } else if (res.success == false) {
            this.toastr.error(res.message, '', {
              positionClass: 'toast-top-right'
            });
            this.changePassForm.reset();
          }
        },
        error: (err: any) => {
        }
      })
    } else {
      this.toastr.error('New password and confirm password must be same', '', {
        positionClass: 'toast-top-right'
      });
    }
  }

  // validation
  get f1(): { [key: string]: AbstractControl } {
    return this.changePassForm.controls;
  }

  togglePassword1() {
    this.show1 = !this.show1
  }

  togglePassword2() {
    this.show2 = !this.show2
  }

}
