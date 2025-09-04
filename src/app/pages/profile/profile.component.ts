import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiUrl } from 'src/app/shared/apiUrl';
import { ServicesService } from 'src/app/shared/services.service';
import { environment } from 'src/environments/environment';
import { Clipboard } from '@angular/cdk/clipboard';
import { ToastrService } from 'ngx-toastr';
import { VCardEncoding } from 'ngx-vcard';
import { NgxSpinnerService } from 'ngx-spinner';
import { DatasaveService } from 'src/app/shared/datasave.service';
import { TranslateService } from '@ngx-translate/core';
import { PixelService } from 'ngx-pixel';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {

  imgUrl = environment.imgBaseUrl
  id: any
  userData: any;
  bio: any;
  location: any;
  openDay: any;
  openingTiming: any;
  pdfData: any;
  fileSize: any;
  data: any;
  emailProflieExists: any = true
  available: any;

  // social
  instagramLink: any = '';
  facebookLink: any = '';
  whatsappLink: any = '';
  tiktokLink: any = '';
  linkedin: any = '';
  paypal: any = '';
  twitter: any = '';
  spotify: any = '';
  pinterest: any = '';
  soundcloud: any = '';
  discord: any = '';
  twich: any = '';
  bookingcom: any = '';
  tripadvisor: any = '';
  airbnb: any = '';
  onlyfans: any = '';
  reddit: any = '';
  myspace: any = '';
  snapchat: any = '';
  socialMediaUrls: any;
  dataUrls: any = {};
  socialLinks: any = [];
  phoneNumber: any;
  alternatePhoneNumber: any;
  backgroundImageHeight: any;
  backgroundImageMarginTop: any;
  addContainer: boolean = false
  routeEmail: any
  ceva: any
  windowWidth: any

  Image60Width: boolean = false
  Image50Width: boolean = false
  Image40Width: boolean = false

  banner: any

  public vCardEncoding: typeof VCardEncoding = VCardEncoding;

  constructor(
    private router: ActivatedRoute,
    private service: ServicesService,
    private clipboard: Clipboard,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private svc: DatasaveService,
    private translate: TranslateService,
    private pixel: PixelService
  ) {

    localStorage.setItem('bottom', 'true')
    this.translate.use('en')

  }

  ngOnInit(): void {
    this.calculateBackgroundImageWidth();

    this.spinner.show();
    var routeData: any
    routeData = this.router.snapshot.params['id'];
    var emailExist: boolean = routeData.includes('@');
    if (emailExist) {
      this.routeEmail = routeData
      if (this.routeEmail.length > 0) {
        this.getProfileDataViaEmail()
      }
    } else {
      this.id = this.router.snapshot.params['id'];
      if (this.id.length > 0) {
        this.getProfileDataViaId()
      }

      this.TrackingAndCount();

    }

  }

  getProfileDataViaId() {
    this.service.getRequest(ApiUrl.getProfile + this.id).subscribe({
      next: (res: any) => {
        // console.log(res)
        this.userData = res.data[0];
        // console.log(this.userData)
        this.banner = res.banner
        this.bio = this.userData?.bio.trim();
        this.location = this.userData?.city.trim();
        this.phoneNumber = this.userData?.phoneNumber;
        this.alternatePhoneNumber = this.userData?.alternatePhoneNumber;

        if (this.userData?.ceva) {
          // this.userData.ceva = 1;
          this.ceva = 1;
        } else {
          this.ceva = 0;
          // this.userData.ceva=0
        }

        if (this.userData?.email != undefined) {
          this.data = true;
          this.emailProflieExists = true;
        } else {
          this.data = false;
          this.emailProflieExists = false;
        }
        this.spinner.hide();

        this.userData?.socialLinks.map((x: any) => {
          this.socialLinks[x.type] = x.link
        })
        this.userData?.websiteLinks.map((x: any) => {
          this.socialLinks[x.type] = x.link
        })

        var currentDay2: any;
        var currentDayNumber = new Date().getDay();

        if (currentDayNumber == 0) {
          currentDay2 = 'Sunday';
        }
        else if (currentDayNumber == 1) {
          currentDay2 = 'Monday';
        } else if (currentDayNumber == 2) {
          currentDay2 = 'Tuesday';
        } else if (currentDayNumber == 3) {
          currentDay2 = 'Wednesday';
        } else if (currentDayNumber == 4) {
          currentDay2 = 'Thursday';
        } else if (currentDayNumber == 5) {
          currentDay2 = 'Friday';
        } else if (currentDayNumber == 6) {
          currentDay2 = 'Saturday';
        }

        this.userData?.openingHour.map((x: any) => {
          if (currentDay2 == x.day) {
            if (x.from == 'Not available') {
              this.available = false
            } else {

              if (currentDay2 == x.day) {
                var currentHour = new Date().getHours()
                var currentMin = new Date().getMinutes()

                var fromHour = x.from.slice(0, 2);
                var fromMin = x.from.slice(3, 5);

                var toHour = x.to.slice(0, 2)
                var toMin = x.to.slice(3, 5);

                // current date and time
                const date = new Date();
                date.setHours(currentHour);
                date.setMinutes(currentMin);
                date.setSeconds(0);

                // api from date and time
                const date2 = new Date();
                date2.setHours(fromHour);
                date2.setMinutes(fromMin);
                date2.setSeconds(0);
                // console.log("from = ", date2);

                // api to date and time
                const date3 = new Date();
                date3.setHours(toHour);
                date3.setMinutes(toMin);
                date3.setSeconds(0);

                const today = new Date(date)
                const From = new Date(date2)
                const To = new Date(date3)

                if (today < From || today > To) {
                  this.available = false
                } else {
                  this.available = true
                }
              }
            }
          }

        })


        // available or not available end

        // sorting array of object day's wise
        const sorter: any = {
          "monday": 1,
          "tuesday": 2,
          "wednesday": 3,
          "thursday": 4,
          "friday": 5,
          "saturday": 6,
          "sunday": 7
        };

        var openingHours = this.userData?.openingHour;
        openingHours?.sort(function sortByDay(a: any, b: any) {
          let day1 = a.day.toLowerCase();
          let day2 = b.day.toLowerCase();
          return sorter[day1] - sorter[day2];
        });
        this.userData.openingHour = openingHours;

        var currentDay = new Date().getDay();

        if (currentDay == 0) {
          this.openDay = 'Sunday';
        }
        else if (currentDay == 1) {
          this.openDay = 'Monday';
        } else if (currentDay == 2) {
          this.openDay = 'Tuesday';
        } else if (currentDay == 3) {
          this.openDay = 'Wednesday';
        } else if (currentDay == 4) {
          this.openDay = 'Thursday';
        } else if (currentDay == 5) {
          this.openDay = 'Friday';
        } else if (currentDay == 6) {
          this.openDay = 'Saturday';
        }

        this.userData.openingHour.filter((x: any) => {
          if (x.day == this.openDay) {
            this.openingTiming = x;
          }
        })

        // setting social links
        this.userData.socialLinks.filter((x: any) => {
          if (x.type == 'Facebook') {
            this.facebookLink = x.link;
          }
          else if (x.type == 'WhatsApp') {
            this.whatsappLink = "https://wa.me/" + x.link;
          }
          else if (x.type == 'Instagram') {
            this.instagramLink = x.link;
          }
          else if (x.type == 'LinkedIn') {
            this.linkedin = x.link;
          }
          else if (x.type == 'PayPal') {
            this.paypal = x.link;
          }
          else if (x.type == 'Twitter') {
            this.twitter = x.link;
          }
          else if (x.type == 'Spotify') {
            this.spotify = x.link;
          }
          else if (x.type == 'Pinterest') {
            this.pinterest = x.link;
          }
          else if (x.type == 'Soundcloud') {
            this.soundcloud = x.link;
          }
          else if (x.type == 'Discord') {
            this.discord = x.link;
          }
          else if (x.type == 'Tiktok') {
            this.tiktokLink = x.link;
          }
          else if (x.type == 'Twich') {
            this.twich = x.link;
          }
          else if (x.type == 'Booking.com') {
            this.bookingcom = x.link;
          }
          else if (x.type == 'Tripadvisor') {
            this.tripadvisor = x.link;
          }
          else if (x.type == 'Airbnb') {
            this.airbnb = x.link;
          }
          else if (x.type == 'Onlyfans') {
            this.onlyfans = x.link;
          }
          else if (x.type == 'Reddit') {
            this.reddit = x.link;
          }
          else if (x.type == 'Myspace') {
            this.myspace = x.link;
          }
          else if (x.type == 'Snapchat') {
            this.snapchat = x.link;
          }
        })

        this.pdfData = this.userData.uploadedPdfs[0]

      },
      error: (err: any) => {
      }
    })
  }


  getProfileDataViaEmail() {
    this.service.getRequest(ApiUrl.emailWebProfile + this.routeEmail).subscribe({
      next: (res: any) => {
        if (res?.data.length > 0) {
          this.userData = res?.data[0];
          this.banner = res.banner
          this.id = this.userData._id
          this.bio = this.userData?.bio.trim();
          this.location = this.userData?.city.trim();
          this.phoneNumber = this.userData?.phoneNumber;
          this.alternatePhoneNumber = this.userData?.alternatePhoneNumber;
          if (this.userData?.ceva) {
            // this.userData.ceva = this.userData?.ceva;
            this.ceva = this.userData?.ceva;
          } else {
            // this.userData.ceva=0
            this.ceva = 0;
          }

          this.data = true;
          this.emailProflieExists = true
          this.spinner.hide();

          this.userData?.socialLinks.map((x: any) => {
            this.socialLinks[x.type] = x.link
          })
          this.userData?.websiteLinks.map((x: any) => {
            this.socialLinks[x.type] = x.link
          })
          // available or not available start

          var currentDay2: any;
          var currentDayNumber = new Date().getDay();

          if (currentDayNumber == 0) {
            currentDay2 = 'Sunday';
          }
          else if (currentDayNumber == 1) {
            currentDay2 = 'Monday';
          } else if (currentDayNumber == 2) {
            currentDay2 = 'Tuesday';
          } else if (currentDayNumber == 3) {
            currentDay2 = 'Wednesday';
          } else if (currentDayNumber == 4) {
            currentDay2 = 'Thursday';
          } else if (currentDayNumber == 5) {
            currentDay2 = 'Friday';
          } else if (currentDayNumber == 6) {
            currentDay2 = 'Saturday';
          }

          this.userData?.openingHour.map((x: any) => {
            if (currentDay2 == x.day) {
              if (x.from == 'Not available') {
                this.available = false
              } else {
                if (currentDay2 == x.day) {
                  var currentHour = new Date().getHours()
                  var currentMin = new Date().getMinutes()

                  var fromHour = x.from.slice(0, 2);
                  var fromMin = x.from.slice(3, 5);

                  var toHour = x.to.slice(0, 2)
                  var toMin = x.to.slice(3, 5);

                  // current date and time
                  const date = new Date();
                  date.setHours(currentHour);
                  date.setMinutes(currentMin);
                  date.setSeconds(0);

                  // api from date and time
                  const date2 = new Date();
                  date2.setHours(fromHour);
                  date2.setMinutes(fromMin);
                  date2.setSeconds(0);

                  // api to date and time
                  const date3 = new Date();
                  date3.setHours(toHour);
                  date3.setMinutes(toMin);
                  date3.setSeconds(0);

                  const today = new Date(date)
                  const From = new Date(date2)
                  const To = new Date(date3)

                  if (today < From || today > To) {
                    this.available = false
                  } else {
                    this.available = true
                  }
                }
              }
            }

          })


          // available or not available end

          // sorting array of object day's wise
          const sorter: any = {
            "monday": 1,
            "tuesday": 2,
            "wednesday": 3,
            "thursday": 4,
            "friday": 5,
            "saturday": 6,
            "sunday": 7
          };

          var openingHours = this.userData?.openingHour;
          openingHours?.sort(function sortByDay(a: any, b: any) {
            let day1 = a.day.toLowerCase();
            let day2 = b.day.toLowerCase();
            return sorter[day1] - sorter[day2];
          });
          this.userData.openingHour = openingHours;

          var currentDay = new Date().getDay();

          if (currentDay == 0) {
            this.openDay = 'Sunday';
          }
          else if (currentDay == 1) {
            this.openDay = 'Monday';
          } else if (currentDay == 2) {
            this.openDay = 'Tuesday';
          } else if (currentDay == 3) {
            this.openDay = 'Wednesday';
          } else if (currentDay == 4) {
            this.openDay = 'Thursday';
          } else if (currentDay == 5) {
            this.openDay = 'Friday';
          } else if (currentDay == 6) {
            this.openDay = 'Saturday';
          }

          this.userData.openingHour.filter((x: any) => {
            if (x.day == this.openDay) {
              this.openingTiming = x;
            }
          })

          // setting social links
          this.userData.socialLinks.filter((x: any) => {
            if (x.type == 'Facebook') {
              this.facebookLink = x.link;
            }
            else if (x.type == 'WhatsApp') {
              this.whatsappLink = "https://wa.me/" + x.link;
            }
            else if (x.type == 'Instagram') {
              this.instagramLink = x.link;
            }
            else if (x.type == 'LinkedIn') {
              this.linkedin = x.link;
            }
            else if (x.type == 'PayPal') {
              this.paypal = x.link;
            }
            else if (x.type == 'Twitter') {
              this.twitter = x.link;
            }
            else if (x.type == 'Spotify') {
              this.spotify = x.link;
            }
            else if (x.type == 'Pinterest') {
              this.pinterest = x.link;
            }
            else if (x.type == 'Soundcloud') {
              this.soundcloud = x.link;
            }
            else if (x.type == 'Discord') {
              this.discord = x.link;
            }
            else if (x.type == 'Tiktok') {
              this.tiktokLink = x.link;
            }
            else if (x.type == 'Twich') {
              this.twich = x.link;
            }
            else if (x.type == 'Booking.com') {
              this.bookingcom = x.link;
            }
            else if (x.type == 'Tripadvisor') {
              this.tripadvisor = x.link;
            }
            else if (x.type == 'Airbnb') {
              this.airbnb = x.link;
            }
            else if (x.type == 'Onlyfans') {
              this.onlyfans = x.link;
            }
            else if (x.type == 'Reddit') {
              this.reddit = x.link;
            }
            else if (x.type == 'Myspace') {
              this.myspace = x.link;
            }
            else if (x.type == 'Snapchat') {
              this.snapchat = x.link;
            }
          })

          this.pdfData = this.userData.uploadedPdfs[0]

          this.TrackingAndCount();
        } else {
          this.data = false;
          this.emailProflieExists = false
          this.spinner.hide()
        }

      },
      error: (err: any) => {
      }
    })
  }

  TrackingAndCount() {
    if (this.id == "647890d811a481536659b223" || this.id == "647f6644abccd165a6d3f69a" || this.id == "647f6859abccd165a6d3f6c9" || this.id == "64806cafd53271f4220cde1a" || this.id == "647f8376abccd165a6d3f964" || this.id == "647f6b55abccd165a6d3f753") {
      // call pixels fn's
      this.startPixel();

    }

    // backend requirement api for increase count
    var obj = {}
    this.service.postRequest(ApiUrl.increaseCount + this.id, obj).subscribe({
      next: (res: any) => {
      },
      error: (err: any) => {
      }
    })

  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.calculateBackgroundImageWidth();

  }

  calculateBackgroundImageWidth() {
    const windowWidth = window.innerWidth;
    this.windowWidth = window.innerWidth;
    if (windowWidth >= 800) {
      this.addContainer = true;
    } else {
      this.addContainer = false;
    }
  }

  onImageLoad(event: any) {
    const imgElement = event.target as HTMLImageElement;
    if (imgElement == undefined) {
      var height = event
      var integer = String(height)
      var float = parseFloat(integer)
      if (float >= 600 && float < 800) {
        this.Image60Width = true
      } else if (float >= 800 && float < 1000) {
        this.Image50Width = true
      } else if (float >= 1000) {
        this.Image40Width = true
      }

    } else {
      const imgElement = event.target as HTMLImageElement;
      const aspectRatio = imgElement.height / imgElement.width;
      this.backgroundImageHeight = `calc(${(aspectRatio * 100)}vw - 1px)`;
      var aspectRatiooo = aspectRatio
      if (imgElement.height >= 600 && imgElement.height < 800) {
        this.Image60Width = true
      } else if (imgElement.height >= 800 && imgElement.height < 1000) {
        this.Image50Width = true
      } else if (imgElement.height >= 1000) {
        this.Image40Width = true
      }
    }
  }


  // function to save contact in mobile with social media url and email and number
  saveContact(): void {

    const vcardText = this.generateVCard();
    // console.log(vcardText)
    this.downloadVCard(vcardText);
  }

  // generateVCard(): string {
  //   const vcard = `BEGIN:VCARD
  //   VERSION:3.0
  //   N:${this.userData?.lastName};${this.userData?.firstName};;;
  //   FN:${this.userData?.firstName} ${this.userData?.lastName}
  //   TEL;TYPE=CELL:${this.userData?.phoneNumber}
  //   TEL;TYPE=CELL:${this.userData?.alternatePhoneNumber}
  //   EMAIL;TYPE=Email:${this.userData?.alternateEmail}
  //   ${this.generateSocialLinks()}
  //   END:VCARD`;

  //   return vcard;
  // }

  generateVCard(): string {
    if (this.userData?.alternatePhoneNumber) {



      if (this.userData?.companyName && this.userData?.companyName?.length) {
        var vcard = `BEGIN:VCARD\nVERSION:3.0\nREV:2022-12-30T05:56:13Z\nN;CHARSET=utf-8:${this.userData?.lastName};${this.userData?.firstName};;;\nFN;CHARSET=utf-8:${this.userData?.firstName} ${this.userData?.lastName}\nEMAIL;INTERNET:${this.userData?.alternateEmail ? this.userData?.alternateEmail : this.userData?.email}\nTEL:${this.userData?.phoneNumber}\nTEL:${this.userData?.alternatePhoneNumber}\n${this.generateSocialLinks()}\nADR:${this.userData?.city}\nEND:VCARD`;
      } else {
        var vcard = `BEGIN:VCARD\nVERSION:3.0\nREV:2022-12-30T05:56:13Z\nN;CHARSET=utf-8:${this.userData?.lastName};${this.userData?.firstName};;;\nFN;CHARSET=utf-8:${this.userData?.firstName} ${this.userData?.lastName}\nORG;CHARSET=utf-8:${this.userData?.companyName}\nEMAIL;INTERNET:${this.userData?.alternateEmail ? this.userData?.alternateEmail : this.userData?.email}\nTEL:${this.userData?.phoneNumber}\nTEL:${this.userData?.alternatePhoneNumber}\n${this.generateSocialLinks()}\nADR:${this.userData?.city}\nEND:VCARD`;
      }

      // var vcard = `BEGIN:VCARD\nVERSION:3.0\nREV:2022-12-30T05:56:13Z\nN;CHARSET=utf-8:${this.userData?.firstName} ${this.userData?.lastName}\nEMAIL;INTERNET:${this.userData?.alternateEmail ? this.userData?.alternateEmail : this.userData?.email}\nTEL:${this.userData?.phoneNumber}\nTEL:${this.userData?.alternatePhoneNumber}\n${this.generateSocialLinks()}\nADR:${this.userData?.city}\nEND:VCARD`;
    }
    else {

      if (this.userData?.companyName && this.userData?.companyName?.length) {
        var vcard = `BEGIN:VCARD\nVERSION:3.0\nREV:2022-12-30T05:56:13Z\nN;CHARSET=utf-8:${this.userData?.lastName};${this.userData?.firstName};;;\nFN;CHARSET=utf-8:${this.userData?.firstName} ${this.userData?.lastName}\nORG;CHARSET=utf-8:${this.userData?.companyName}\nEMAIL;INTERNET:${this.userData?.alternateEmail ? this.userData?.alternateEmail : this.userData?.email}\nTEL:${this.userData?.phoneNumber}\n${this.generateSocialLinks()}\nADR:${this.userData?.city}\nEND:VCARD`;
      } else {
        var vcard = `BEGIN:VCARD\nVERSION:3.0\nREV:2022-12-30T05:56:13Z\nN;CHARSET=utf-8:${this.userData?.lastName};${this.userData?.firstName};;;\nFN;CHARSET=utf-8:${this.userData?.firstName} ${this.userData?.lastName}\nEMAIL;INTERNET:${this.userData?.alternateEmail ? this.userData?.alternateEmail : this.userData?.email}\nTEL:${this.userData?.phoneNumber}\n${this.generateSocialLinks()}\nADR:${this.userData?.city}\nEND:VCARD`;
      }


      // var vcard = `BEGIN:VCARD\nVERSION:3.0\nREV:2022-12-30T05:56:13Z\nN;CHARSET=utf-8:${this.userData?.firstName} ${this.userData?.lastName}\nEMAIL;INTERNET:${this.userData?.alternateEmail ? this.userData?.alternateEmail : this.userData?.email}\nTEL:${this.userData?.phoneNumber}\n${this.generateSocialLinks()}\nADR:${this.userData?.city}\nEND:VCARD`;
    }



    // var vcard = `BEGIN:VCARD\nVERSION:4.0\nREV:2022-12-30T05:56:13Z\nN;CHARSET=utf-8:${this.userData?.firstName} ${this.userData?.lastName}\nEMAIL;INTERNET:${this.userData?.alternateEmail}\nTEL:${this.userData?.phoneNumber}\nTEL:${this.userData?.alternatePhoneNumber}\n${this.generateSocialLinks()}\nADR:${this.userData?.city}\nEND:VCARD`;
    return vcard;
    // var vcard = `BEGIN:VCARD\nVERSION:3.0\nREV:2022-12-30T05:56:13Z\nFN;CHARSET=utf-8:${this.userData?.firstName} ${this.userData?.lastName}\nN;CHARSET=utf-8:${this.userData?.lastName} ${this.userData?.firstName}\nEMAIL;INTERNET:${this.userData?.alternateEmail}\nTEL:${this.userData?.phoneNumber}\nTEL:${this.userData?.alternatePhoneNumber}\n${this.generateSocialLinks()}\nADR:${this.userData?.city}\nEND:VCARD`;
  }

  generateSocialLinks(): string {
    let socialLinksText = '';

    this.userData?.socialLinks.forEach((x: any) => {
      socialLinksText += `URL;TYPE=${x.type};VALUE=URI:${x.link}\n`;
    });
    // console.log("socialLinksText = ", socialLinksText)
    return socialLinksText;
  }

  downloadVCard(vcardText: any): void {
    //thisisold
    // const blob = new Blob([vcardText], { type: 'text/vcard;charset=utf-8' });
    // const url = URL.createObjectURL(blob);
    // const link = document.createElement('a');
    // link.href = url;
    // link.download = 'contact.vcf';
    // link.click();

    //this is working 
    // console.log(vcardText, 'vcardText')
    var blob = new Blob([vcardText], { type: 'text/vcard;charset=utf-8' });
    // var blob = new Blob([vcardText], { type: 'text/x-vcard;charset=utf-8' });
    var downloadUrl = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = downloadUrl;
    a.download = "contact.vcf";
    document.body.appendChild(a);
    a.click();

    //testing
    // build data url
    //     var url = 'data:text/x-vcard;charset=utf-8,' + encodeURIComponent(vcardText);
    // console.log(url)
    //     // ask the browser to download it
    //     document.location.href = url;
  }

  Email(email: any) {
    const url = `mailto:${email}`;
    window.open(url, '_blank');
  }

  Facebook() {
    window.open(this.facebookLink)
  }

  WhatsApp() {
    window.open(this.whatsappLink)
  }

  Instagram() {
    window.open(this.instagramLink)
  }

  linkedIn() {
    window.open(this.linkedin)
  }

  payPal() {
    window.open(this.paypal)
  }

  Twitter1() {
    window.open(this.twitter)
  }

  Spotify1() {
    window.open(this.spotify)
  }

  Pinterest() {
    window.open(this.pinterest)
  }

  Soundcloud() {
    window.open(this.soundcloud)
  }

  Discord() {
    window.open(this.discord)
  }

  Tiktok() {
    window.open(this.tiktokLink)
  }

  Twich() {
    window.open(this.twich)
  }

  Booking() {
    window.open(this.bookingcom)
  }

  Tripadvisor() {
    window.open(this.tripadvisor)
  }

  Airbnb() {
    window.open(this.airbnb)
  }

  Onlyfans() {
    window.open(this.onlyfans)
  }

  Reddit() {
    window.open(this.reddit)
  }

  Myspace() {
    window.open(this.myspace)
  }

  Snapchat() {
    window.open(this.snapchat)
  }

  downloadPdf() {
    var pdf = this.imgUrl + this.userData.uploadedPdfs[0].file
    window.open(pdf)
  }

  website(link: any) {
    window.open(link)
  }

  copyText(text: string) {
    this.clipboard.copy(text);
    this.toastr.success("Text Copied")
  }

  ngOnDestroy() {
    // deleting localstorage 'bottom' to show bottom sheet
    localStorage.removeItem('bottom')
  }

  // Enabling ngx-pixel
  onConsent(): void {
    this.pixel.initialize();
  }

  // Disabling ngx-pixel
  onRevokeConsent(): void {
    this.pixel.remove();
  }

  // start pixel
  startPixel() {
    this.pixel.track('InitiateCheckout');
  }

}
