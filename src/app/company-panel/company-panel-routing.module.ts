import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PanelComponent } from './panel/panel.component';
import { MyCardsComponent } from './my-cards/my-cards.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { AddUserComponent } from './add-user/add-user.component';
import { CompanyProfileComponent } from './company-profile/company-profile.component';

const routes: Routes = [
  {
    path: '', component: PanelComponent,
    children: [
      {
        path: 'dashboard', component: DashboardComponent, pathMatch: 'full'
      },
      {
        path: 'myCards', component: MyCardsComponent
      },
      {
        path: 'contactUs', component: ContactUsComponent
      },
      {
        path: 'addUser', component: AddUserComponent
      },
      {
        path: 'editUser/:id', component: AddUserComponent
      },
      {
        path: 'companyProfile', component: CompanyProfileComponent
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CompanyPanelRoutingModule { }
