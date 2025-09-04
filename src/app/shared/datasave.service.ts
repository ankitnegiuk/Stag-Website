import { HttpClient, HttpHeaders } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { Subscription } from 'rxjs/internal/Subscription';
@Injectable({
  providedIn: 'root'
})
export class DatasaveService {

  callFn = new EventEmitter();
  subsVar: Subscription | undefined;
  invokeFirstComponentFunction = new EventEmitter();
  subsVar2: Subscription | undefined;
  invokeHeaderLangCngFn = new EventEmitter();

  change: boolean = false;
  selectedLanguage: any;
  langChange: any = [];
  private storedData: any;
  cardData: any;
  public valuechanged: any = '';
  public valuechanged1: any = 'PLN';
  public subject = new Subject<any>();
  private messageSource = new BehaviorSubject(this.valuechanged);
  currentMessage = this.messageSource.asObservable();

  private currecySource = new BehaviorSubject(this.valuechanged1);
  currentCurrecy = this.currecySource.asObservable();

  // company profile
  private companyProfile = new Subject<void>();
  abc$ = this.companyProfile.asObservable();


  constructor(private http: HttpClient) {
    this.language()
  }

  saveData(data: any[]) {
    this.storedData = data;
  }

  getData(): any[] {
    return this.storedData;
  }

  emptyData() {
    this.storedData = []
  }

  getLang(): any[] {
    return this.selectedLanguage;
  }

  changeLang(data: any[]) {
    this.langChange = data;
    this.change = true;
    this.language();
  }

  language() {
    if (this.change == false) {
      this.selectedLanguage = {
        img: './../../../assets/uk-flag.webp',
        langName: 'English'
      }
    } else if (this.change == true) {
      this.selectedLanguage = {
        img: this.langChange.img,
        langName: this.langChange.langName
      }
    }
  }

  callApp() {
    this.callFn.emit();
  }

  changeMessage(message: string) {
    this.messageSource.next(message)
  }

  changeLangFromTAM() {
    this.invokeHeaderLangCngFn.emit();
  }

  changeCurrency(currency: any) {
    this.currecySource.next(currency)
  }

  // company profile
  callPanelComponent(): void {
    this.companyProfile.next();
  }

}
