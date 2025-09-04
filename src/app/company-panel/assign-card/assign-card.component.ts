import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup, AbstractControl, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ModalComponent } from 'src/app/pages/modal/modal.component';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-assign-card',
  templateUrl: './assign-card.component.html',
  styleUrls: ['./assign-card.component.scss']
})
export class AssignCardComponent implements OnInit {

  assignForm!: FormGroup;
  submitted2 = false;
  lang: any;

  constructor(
    private service: ServicesService,
    private toastr: ToastrService,
    private translate: TranslateService,
    private dialog: MatDialog,
    private datePipe: DatePipe,
    private svc: DatasaveService,
    private spinner: NgxSpinnerService,
    public dialogRef: MatDialogRef<AssignCardComponent>,
  ) { }

  ngOnInit(): void {

    var ln: any = this.svc.getLang();
    if (ln.langName == "English") {
      this.lang = 'en'
    } else if (ln.langName == "Polish") {
      this.lang = 'pl'
    }

    this.assignForm = new FormGroup({
      "email": new FormControl('', [Validators.required, Validators.email]),
      "role": new FormControl('', [Validators.required])
    })

  }

  openDialog() {
    const dialogRef = this.dialog.open(ModalComponent, {
      width: '500px',
      height: 'auto'
    });
  }

  onClose(): void {
    this.dialogRef.close();
  }

  // validation
  get f1(): { [key: string]: AbstractControl } {
    return this.assignForm.controls;
  }

  assignRole() {
    this.spinner.show();
    this.submitted2 = true;
    if (this.assignForm.invalid) {
      for (const control of Object.keys(this.assignForm.controls)) {
        this.assignForm.controls[control].markAsTouched();
      }
      return;
    }
    var obj = {
      "email": this.assignForm.controls['email'].value,
      "role": Number(this.assignForm.controls['role'].value),
      "language": this.lang
    }
    this.service.postRequest(ApiUrl.assignCards, obj).subscribe({
      next: (res: any) => {
        if (res.success == true) {
          this.toastr.success(res.message)
          this.openDialog();
          this.assignForm.reset();
          this.onClose();
          this.spinner.hide();
        } else {
          this.toastr.error(res.message)
          this.resetAssignForm();
          this.spinner.hide();
        }
      },
      error: (err: any) => {
        this.resetAssignForm();
        this.spinner.hide();
      },
    })
  }

  resetAssignForm() {
    this.assignForm = new FormGroup({
      "email": new FormControl('', [Validators.required, Validators.email]),
      "role": new FormControl('', [Validators.required])
    })
  }

}
