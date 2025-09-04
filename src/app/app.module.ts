import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DatePipe } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './common/header/header.component';
import { FooterComponent } from './common/footer/footer.component';
import { LoginComponent } from './pages/login/login.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { ToastrModule } from 'ngx-toastr';
import { NgxPaginationModule } from 'ngx-pagination';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { HomeComponent } from './pages/home/home.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { CompatibilityListComponent } from './pages/compatibility-list/compatibility-list.component';
import { ContactUsComponent } from './pages/contact-us/contact-us.component';
import { ShopNowComponent } from './pages/shop-now/shop-now.component';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule, HttpClient, HTTP_INTERCEPTORS, HttpRequest } from '@angular/common/http';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ShippingCardComponent } from './pages/shipping-card/shipping-card.component';
import { BuyNowComponent } from './pages/buy-now/buy-now.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { NgApexchartsModule } from "ng-apexcharts";
import { ProfileComponent } from './pages/profile/profile.component';
import { ResetPasswordComponent } from './pages/mobile/reset-password/reset-password.component';
import { AuthGuard } from './shared/AuthGuard/auth.guard';
import { HttpInterceptorsService } from './shared/InterceptorService/http-interceptors.service';
import { LoggedInAuthGuard } from './shared/loginGuard/logged-in-auth.guard';
import { OrderModalComponent } from './pages/order-modal/order-modal.component';
import { ReadMoreModule } from 'ng-readmore';
import { ModalComponent } from './pages/modal/modal.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatDialogModule } from '@angular/material/dialog';
import { NgxVcardModule } from "ngx-vcard";
import { NgxSpinnerModule } from "ngx-spinner";
import { OwlDateTimeModule, OwlNativeDateTimeModule } from 'ng-pick-datetime';
import { TermsAndConditionComponent } from './pages/terms-and-condition/terms-and-condition.component';
import { PrivacyPolicyComponent } from './pages/mobile/privacy-policy/privacy-policy.component';
import { CookiesPageComponent } from './pages/cookies-page/cookies-page.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DeleteAccountComponent } from './pages/delete-account/delete-account.component';
import { BlogsComponent } from './pages/blogs/blogs.component';
import { BlogPageComponent } from './pages/blog-page/blog-page.component';
import { AccordionModule } from 'primeng/accordion';
import { OtpModalComponent } from './pages/otp-modal/otp-modal.component';
import { PixelModule } from 'ngx-pixel';
import { DatasaveService } from './shared/datasave.service';
import { PrivacyPolicyWebsiteComponent } from './pages/privacy-policy-website/privacy-policy-website.component';
@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    LoginComponent,
    ForgotPasswordComponent,
    HomeComponent,
    AboutUsComponent,
    CompatibilityListComponent,
    ContactUsComponent,
    ShopNowComponent,
    ShippingCardComponent,
    BuyNowComponent,
    ProfileComponent,
    ResetPasswordComponent,
    OrderModalComponent,
    ModalComponent,
    TermsAndConditionComponent,
    PrivacyPolicyComponent,
    CookiesPageComponent,
    DeleteAccountComponent,
    BlogsComponent,
    BlogPageComponent,
    OtpModalComponent,
    PrivacyPolicyWebsiteComponent,


  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    ReadMoreModule,
    MatDialogModule,
    NgxVcardModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    HttpClientModule,
    CarouselModule,
    NgApexchartsModule,
    ToastrModule.forRoot({
      timeOut: 5000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    NgxSpinnerModule,
    OwlDateTimeModule,
    OwlNativeDateTimeModule,
    NgxPaginationModule,
    MatBottomSheetModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule,
    AccordionModule,
    PixelModule.forRoot({ enabled: true, pixelId: '525659606305773' })
  ],
  exports: [
    NgxSpinnerModule,
  ],
  providers: [AuthGuard, LoggedInAuthGuard, DatasaveService,

    { provide: HTTP_INTERCEPTORS, useClass: HttpInterceptorsService, multi: true }, DatePipe
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

// AoT requires an exported function for factories
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}