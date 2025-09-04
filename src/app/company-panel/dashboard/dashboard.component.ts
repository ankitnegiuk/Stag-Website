import { Component, OnInit, ViewChild } from '@angular/core';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexTooltip,
  ApexStroke
} from "ng-apexcharts";
import { DatePipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ServicesService } from 'src/app/shared/services.service';
import { environment } from 'src/environments/environment';
import * as moment from 'moment';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { FormControl, FormGroup, Validators } from '@angular/forms';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  dataLabels: ApexDataLabels;
};

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  imgUrl = environment.imgBaseUrl
  @ViewChild("chart")
  chart: any = ChartComponent;
  public chartOptions: any = <ChartOptions>{};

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
  graphData: any
  resdata: any;
  category: any = []
  data: any = []
  maxDate: any;
  // date range picker
  dateRange: any;
  dateFilter: boolean = false;
  startDate: any;
  endDate: any;
  lang: any;

  constructor(
    private service: ServicesService,
    private translate: TranslateService,
    private datePipe: DatePipe,
    private svc: DatasaveService,
    private spinner: NgxSpinnerService
  ) {
    this.spinner.show();
    var ln: any = this.svc.getLang();
    if (ln.langName == "English") {
      this.lang = 'en'
    } else if (ln.langName == "Polish") {
      this.lang = 'pl'
    }
    this.translate.use(this.lang);

    localStorage.setItem('section', '1');

    // setting default value of date range picker
    // Get the current date
    const currentDate = moment();
    // Get the first day of the current month
    this.startDate = currentDate.startOf('month').toDate();
    // Get the last day of the current month
    this.endDate = new Date();

    this.dateRange = [
      this.startDate,
      this.endDate
    ];

    this.getDashboardData();
    this.maxDate = new Date();


    // console.log(this.maxDate)
  }

  ngOnInit(): void {
    this.setGraph()
  }

  getDashboardData() {

    // converting date 
    this.startDate = this.datePipe.transform(this.startDate, 'yyyy-MM-dd');
    this.endDate = this.datePipe.transform(this.endDate, 'yyyy-MM-dd');

    var obj = {
      "firstDate": this.startDate,
      "secondDate": this.endDate
    }
    // console.log(obj)
    this.service.postRequest(ApiUrl.companyDashboard, obj).subscribe({
      next: (res: any) => {
        // console.log(res)
        // console.log(res.cardUsing?.companyUsedCards)
        this.graphData = res.cardUsing?.companyUsedCards;
        if (res.success == true) {
          this.dashBoardData = res;
          this.resdata = res.cardUsing;
          this.spinner.hide();
          this.setGraph();
        }
      },
      error: (err: any) => {
        // console.log(err)
      }
    })
  }

  setGraph() {
    this.spinner.show();
    // console.log(this.startDate)
    // console.log(this.endDate)

    // console.log(this.resdata)
    this.category = []
    this.data = []
    var m: any;
    var date: any;
    var month: any;
    var year: any;
    var fullDate: any;

    this.resdata?.map((x: any) => {
      // console.log(x)

      m = new Date(x.date).getMonth() + 1;
      // console.log(m)
      date = new Date(x.date).getDate();
      year = new Date(x.date).getFullYear();
      if (m == 1) {
        month = 'Jan'
      } else if (m == 2) {
        month = 'Feb'
      } else if (m == 3) {
        month = 'Mar'
      } else if (m == 4) {
        month = 'Apr'
      } else if (m == 5) {
        month = 'May'
      } else if (m == 6) {
        month = 'Jun'
      } else if (m == 7) {
        month = 'Jul'
      } else if (m == 8) {
        month = 'Aug'
      } else if (m == 9) {
        month = 'Sep'
      } else if (m == 10) {
        month = 'Oct'
      } else if (m == 11) {
        month = 'Nov'
      } else if (m == 12) {
        month = 'Dec'
      }

      // fullDate = date + ',' + month + ' ' + year
      fullDate = date + ' ' + month
      // console.log(fullDate)
      this.category.push(fullDate)
      this.data.push(x.count)
      this.spinner.hide();
    })


    // console.log(this.category)
    // console.log(this.data)
    this.chartOptions = {
      series: [
        {
          name: "Views",
          data: this.data
        },

      ],
      toolbar: {
        show: false
      },
      chart: {
        height: 350,
        type: "area",
        zoom: {
          enabled: false
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: "smooth",
        show: true,
        lineCap: 'butt',
        colors: ['#2D5BE4'],
        // background: [('linear-gradient 180deg, #2D5BE4 0%, #FFFFFF 103.37%')],
        width: 3,
        dashArray: 0,
      },
      colors: ['#2E93fA', '#66DA26', '#546E7A', '#E91E63', '#FF9800'],
      fill: {
        type: "gradient",
        gradient: {
          shade: ['#2D5BE4', '#FFFFFF'],
          // gradientToColors: ['linear-gradient 180deg, #2D5BE4 0%', '#FFFFFF 103.37%'],
          shadeIntensity: 15,
          opacityFrom: 0.7,
          opacityTo: 19,
          // stops: [0, 90, 100]
        }
      },
      xaxis: {
        type: "auto",
        categories: this.category
      },
      tooltip: {

      }
    };
  }

  resetDateFilter() {
    this.dateRange = '';
  }

  dateSearchFilter(daterange: any) {
    this.dateRange = daterange
    // console.log(this.dateRange)
    if (this.dateRange && this.dateRange.length) {
      var start = this.dateRange[0];
      var e = new Date(this.dateRange[1]).setHours(23, 59, 59);
      var end = new Date(e);
      this.startDate = start;
      this.endDate = end;
      this.getDashboardData();
      // console.log(this.startDate)
      // console.log(this.endDate)
    }
  }

}
