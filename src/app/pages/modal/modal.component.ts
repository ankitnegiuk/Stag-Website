import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { DatasaveService } from 'src/app/shared/datasave.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent implements OnInit {

  lang: any;

  constructor(
    public dialogRef: MatDialogRef<ModalComponent>,
    private svc: DatasaveService,
    private translate: TranslateService,
  ) { }

  ngOnInit(): void {

    var ln: any = this.svc.getLang();
    if (ln.langName == "English") {
      this.lang = 'en'
    } else if (ln.langName == "Polish") {
      this.lang = 'pl'
    }
    this.translate.use(this.lang)

  }

  onClose(): void {
    this.dialogRef.close();
  }

}
