import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { ServicesService } from 'src/app/shared/services.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-my-cards',
  templateUrl: './my-cards.component.html',
  styleUrls: ['./my-cards.component.scss'],
})
export class MyCardsComponent implements OnInit {
  imgUrl = environment.imgBaseUrl;

  // company details
  companyLogo = 'assets/profile2.webp';
  companyName = '';
  companyBanner = 'assets/myCardBg.webp';
  companyData: any;

  pageNo = 1;
  total: any;
  dashBoardData: any;
  filterType = 1;
  section: any = 1;
  showModal1: boolean = false;
  showModal2: boolean = false;
  contactUsForm!: FormGroup;
  submitted = false;
  submitted2 = false;
  assignForm!: FormGroup;
  activeCards: any;
  userData: any;
  // graph
  currentDate: any;
  toDayDate: any;
  firstDate: any;
  secondDate: any;
  firstD: any;
  lastD: any;
  currentMonth: any;
  currentYear: any;
  graphData: any;
  resdata: any;
  category: any = [];
  data: any = [];
  maxDate: any;
  // date range picker
  dateRange: any;
  dateFilter: boolean = false;
  startDate: any;
  endDate: any;
  lang: any;
  cardId: any;

  constructor(
    private service: ServicesService,
    private toastr: ToastrService,
    private translate: TranslateService,
    private dialog: MatDialog,
    private datePipe: DatePipe,
    private svc: DatasaveService,
    private spinner: NgxSpinnerService,
    private router: Router
  ) {
    this.spinner.show();

    this.getCompanyDetails();
    // this.getActiveCards();

    var ln: any = this.svc.getLang();
    if (ln.langName == 'English') {
      this.lang = 'en';
    } else if (ln.langName == 'Polish') {
      this.lang = 'pl';
    }
    this.translate.use(this.lang);

    localStorage.setItem('section', '2');
  }

  ngOnInit(): void {
    // this.getActiveCards();
  }

  getActiveCards() {
    this.spinner.show();
    var obj = {
      page: this.pageNo,
    };
    // console.log(obj)

    this.service.postRequest(ApiUrl.getActiveCards, obj).subscribe({
      next: (res: any) => {
        // console.log(res, 'ACTIVE CARDS');
        // console.log(res)
        if (res.success == true) {
          this.activeCards = res.data;
          this.total = res.total;

          // console.log(this.activeCards)
          // Adding a new key-value pair to each object which is showFullBio default false value for read more
          this.activeCards = this.activeCards.map((obj: any) => ({
            ...obj,
            showFullBio: false,
          }));
          // console.log(this.activeCards)
        }
        this.spinner.hide();
      },
      error: (err: any) => {
        // console.log(err)
        this.spinner.hide();
      },
    });
  }

  makeManagerAsManager(id: any, role: any) {
    this.spinner.show();
    var role1 = role;
    if (role1 == 1) {
      role1 = 2;
    } else if (role1 == 2) {
      role1 = 1;
    }
    var obj = {
      role: role1,
    };
    // console.log(obj)

    this.service.putRequest(ApiUrl.makeManager + id, obj).subscribe({
      next: (res: any) => {
        // console.log(res)
        if (res.success == true) {
          this.toastr.success(res.message);
          this.getActiveCards();
        } else {
          this.toastr.error(res.message);
          this.spinner.hide();
        }
      },
      error: (err: any) => {
        // console.log(err)
      },
    });
  }

  // confirm delete card modal saving cardId
  confirmDelete(id: any) {
    this.cardId = id;
  }

  deleteCard(id: any) {
    this.spinner.show();
    this.service.deleteRequest(ApiUrl.deleteAssignCard + id).subscribe({
      next: (res: any) => {
        // console.log(res)
        if (res.success == true) {
          this.toastr.success(res.message);
          this.spinner.hide();
          this.getActiveCards();
        } else {
          this.toastr.error(res.message);
          this.spinner.hide();
        }
      },
      error: (err: any) => {
        // console.log(err)
      },
    });
  }

  // dynamic links
  openLink(link: any) {
    window.open(link, '_blank');
  }

  pageChange(pageno: any) {
    // console.log(pageno)
    this.spinner.show();
    this.pageNo = pageno;
    window.scrollTo(0, 0);
    this.getActiveCards();
  }

  redirectToEditUser(id: any) {
    this.router.navigateByUrl('/companyPanel/editUser/' + id);
  }

  // get company details
  getCompanyDetails() {
    this.spinner.show();
    this.service.getRequest(ApiUrl.getCompanyDetails).subscribe({
      next: (res: any) => {
        // console.log(res, 'RES');
        if (res.success == true) {
          this.companyData = res?.data;
          // console.log(this.companyData);
          //  by default null is not company data is added
          if (this.companyData == null) {
            // default company banner and logo
            this.companyLogo = 'assets/profile2.webp';
            this.companyBanner = 'assets/myCardBg.webp';
          }
    
          // if we have company logo then show company logo coming from api
          if (this.companyData?.logo?.length) {
            this.companyLogo = this.imgUrl + this.companyData?.logo;
          } else if (!this.companyData?.logo && this.companyData?.ceva == 1) {
            // this.companyLogo = 'assets/images/CEVALogo.webp';
            this.companyLogo = 'assets/images/CEVALogo.png';
          } else if(!this.companyData?.logo && ( !this.companyData?.ceva || this.companyData?.ceva.length  <=0 || this.companyData?.ceva == 0 )) {
            this.companyBanner = 'assets/myCardBg.webp';
          }

          


          if (this.companyData?.bannerImage) {
            this.companyBanner = this.imgUrl + this.companyData?.bannerImage;
          } else if(!this.companyData?.bannerImage && this.companyData?.ceva == 1) {
            this.companyBanner = 'assets/profile/cevaImage.webp';
          }
            else if(!this.companyData?.bannerImage && ( !this.companyData?.ceva || !this.companyData?.ceva.length  || this.companyData?.ceva == 0 )) {
            this.companyBanner = 'assets/myCardBg.webp';
          }

   
        

          this.getActiveCards();
          this.spinner.hide();
        } else if (res.success == false) {
          this.toastr.error(res.message);
          this.spinner.hide();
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

  // **************** read more functionality code on the basic of CHARACTERS (START) *********************
  // getShortBio(item: any): string {
  //   if (item?.userDetails[0]?.bio.length <= 20) {
  //     return item?.userDetails[0]?.bio;
  //   } else {
  //     return item?.userDetails[0]?.bio.substring(0, 20) + '...';
  //   }
  // }

  // showFullBio(item: any): void {
  //   item.showFullBio = true;
  // }

  // hideFullBio(item: any): void {
  //   item.showFullBio = false;
  // }
  // **************** read more functionality code on the basic of CHARACTERS (END) *********************

  // **************** read more functionality code on the basic of LINES (START) *********************
  maxBioLines = 2;

  getFormattedBio(item: any): string {
    if (item.showFullBio) {
      return item?.userDetails[0]?.bio; // Display full bio if showFullBio is true
    } else {
      // Truncate the bio to a maximum number of lines
      const bioLines = item?.userDetails[0]?.bio.split('\n');
      if (bioLines.length <= this.maxBioLines) {
        return item?.userDetails[0]?.bio; // Display full bio if it's less than or equal to maxBioLines
      } else {
        return bioLines.slice(0, this.maxBioLines).join('\n') + '...'; // Truncate and add ellipsis
      }
    }
  }

  shouldShowReadMore(item: any): boolean {
    // Determine whether to show the Read More button
    const bioLines = item?.userDetails[0]?.bio.split('\n');
    return bioLines.length > this.maxBioLines;
  }

  toggleShowFullBio(item: any): void {
    // Toggle the value of showFullBio for the clicked item
    item.showFullBio = !item.showFullBio;
  }

  // **************** read more functionality code on the basic of LINES (END) *********************
}
