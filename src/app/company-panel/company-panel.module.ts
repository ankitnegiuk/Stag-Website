import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CompanyPanelRoutingModule } from './company-panel-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PanelComponent } from './panel/panel.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { OwlDateTimeModule, OwlNativeDateTimeModule } from 'ng-pick-datetime';
import { NgxSpinnerModule } from 'ngx-spinner';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ToastrModule } from 'ngx-toastr';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { MyCardsComponent } from './my-cards/my-cards.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AddUserComponent } from './add-user/add-user.component';
import { CompanyProfileComponent } from './company-profile/company-profile.component';
import { AssignCardComponent } from './assign-card/assign-card.component';
import { DatasaveService } from '../shared/datasave.service';


@NgModule({
  declarations: [
    DashboardComponent,
    PanelComponent,
    MyCardsComponent,
    ContactUsComponent,
    AddUserComponent,
    CompanyProfileComponent,
    AssignCardComponent,
  ],
  imports: [
    CommonModule,
    CompanyPanelRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    NgxSpinnerModule,
    OwlDateTimeModule,
    OwlNativeDateTimeModule,
    NgxPaginationModule,
    NgApexchartsModule,
    MatDialogModule,
    NgxPaginationModule,
    MatBottomSheetModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule,
    ToastrModule.forRoot({
      timeOut: 2500,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
  ],
  // providers: [DatasaveService],

})
export class CompanyPanelModule { }
// AoT requires an exported function for factories
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}
