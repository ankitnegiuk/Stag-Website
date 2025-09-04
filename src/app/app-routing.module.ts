import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { BuyNowComponent } from './pages/buy-now/buy-now.component';
import { CompatibilityListComponent } from './pages/compatibility-list/compatibility-list.component';
import { ContactUsComponent } from './pages/contact-us/contact-us.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { ResetPasswordComponent } from './pages/mobile/reset-password/reset-password.component';
import { OrderModalComponent } from './pages/order-modal/order-modal.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ShippingCardComponent } from './pages/shipping-card/shipping-card.component';
import { ShopNowComponent } from './pages/shop-now/shop-now.component';
import { TermsAndConditionComponent } from './pages/terms-and-condition/terms-and-condition.component';
import { AuthGuard } from './shared/AuthGuard/auth.guard';
import { LoggedInAuthGuard } from './shared/loginGuard/logged-in-auth.guard';
import { PrivacyPolicyComponent } from './pages/mobile/privacy-policy/privacy-policy.component';
import { DeleteAccountComponent } from './pages/delete-account/delete-account.component';
import { BlogsComponent } from './pages/blogs/blogs.component';
import { BlogPageComponent } from './pages/blog-page/blog-page.component';
import { PrivacyPolicyWebsiteComponent } from './pages/privacy-policy-website/privacy-policy-website.component';

const routes: Routes = [
  // { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: '', component: HomeComponent
  },
  {
    path: 'login', component: LoginComponent, canActivate: [LoggedInAuthGuard]
  },
  {
    path: 'forgot-password', component: ForgotPasswordComponent
  },
  {
    path: 'aboutUs', component: AboutUsComponent,
  },
  {
    path: 'onas', component: AboutUsComponent
  },
  {
    path: 'compatibility-list', component: CompatibilityListComponent
  },
  {
    path: 'kombatybilnsc', component: CompatibilityListComponent
  },
  {
    path: 'contact-us', component: ContactUsComponent
  },
  {
    path: 'Kontakt', component: ContactUsComponent
  },
  {
    path: 'shop-now/:id', component: ShopNowComponent
  },
  {
    path: 'individuals/:id', component: ShopNowComponent
  },
  {
    path: 'klientindywidualny/:id', component: ShopNowComponent
  },
  {
    path: 'companies/:id', component: ShopNowComponent
  },
  {
    path: 'klientkorporacyjny/:id', component: ShopNowComponent
  },
  {
    path: 'shipping-card', component: ShippingCardComponent
  },
  {
    path: 'buy-now/:id', component: BuyNowComponent
  },
  {
    path: 'profile/:id', component: ProfileComponent
  },
  {
    path: 'reset-password/:id', component: ResetPasswordComponent
  },
  {
    path: 'order', component: OrderModalComponent
  },
  {
    path: 'termsAndCondition/:id/:id', component: TermsAndConditionComponent
  },
  {
    path: 'privacyPolicy/:id/:id', component: PrivacyPolicyComponent
  },
  {
    path: 'privacyPolicy', component: PrivacyPolicyWebsiteComponent
  },
  {
    path: 'deleteAccount', component: DeleteAccountComponent
  },
  {
    path: 'blog', component: BlogsComponent
  },
  {
    path: 'blog/:id', component: BlogPageComponent
  },
  {
    path: 'companyPanel', loadChildren: () => import('./company-panel/company-panel.module').then(m => m.CompanyPanelModule), canActivate: [AuthGuard]
  },
  // { path: '**', redirectTo: '' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true, scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
