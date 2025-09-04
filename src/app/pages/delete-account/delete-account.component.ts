import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';
import Swal from 'sweetalert2';
import { CookiesPageComponent } from '../cookies-page/cookies-page.component';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-delete-account',
  templateUrl: './delete-account.component.html',
  styleUrls: ['./delete-account.component.scss']
})
export class DeleteAccountComponent implements OnInit {

  lang: any
  data: any;
  id: any;
  device: any;
  showPanel: any;
  tm: any;
  deleteForm!: FormGroup;
  submitted = false;

  constructor(
    private svc: DatasaveService,
    private service: ServicesService,
    private translate: TranslateService,
    private location: Location,
    private route: ActivatedRoute,
    private router: Router,
    private toaster: ToastrService,
    private spinner: NgxSpinnerService,
    private bottomSheet: MatBottomSheet
  ) { }

  ngOnInit(): void {

    this.translate.use('en');

    // this is used to remove bottom sheet in this component
    let sheetRef = this.bottomSheet.open(CookiesPageComponent);
    sheetRef.dismiss();


    this.deleteForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,3}$')]),
    });



  }

  get f(): { [key: string]: AbstractControl } {
    return this.deleteForm.controls;
  }



  backBtn() {
    this.location.back()
  }


  submit() {
    this.submitted = true;

    if (this.deleteForm.invalid) {
      for (const controls of Object.keys(this.deleteForm.controls)) {
        this.deleteForm.controls[controls].markAsTouched();
      }
      return;
    }

    var word = this.deleteForm.value['email']

    if (word != null || word != undefined) {
      word = word.trim()
    }
    this.confirmDeleteBox(word)

  }

  confirmDeleteBox(email: any) {
    Swal.fire({
      title: 'Are you sure you want to delete your account permanently ?',
      text: "After deleting your account, you won't longer be able to use STAG products.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      cancelButtonText: 'No',
      confirmButtonColor: '#000000',

    }).then((result) => {
      if (result.value) {
        this.Delete(email);
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }


  Delete(email: any) {
    var obj = {
      email: email
    }
    this.spinner.show();
    this.service.deleteAccountReq(ApiUrl.deleteAccount, obj).subscribe((res: any) => {
      this.spinner.hide();
      if (res.message == 'Deleted Successfully') {
        this.toaster.success(res.message);
      } else {
        this.toaster.error(res.message);
        return
      }
    });
    // this.closeModal();

  }

  ngOnDestroy() {

    // deleting localstorage 'bottom' to show bottom sheet
    localStorage.removeItem('bottom')
    this.svc.callApp();

  }


}

