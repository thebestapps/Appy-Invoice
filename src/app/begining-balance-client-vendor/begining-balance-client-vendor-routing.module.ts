import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BeginingBalanceClientVendorComponent } from './begining-balance-client-vendor.component';
import { BeginingBalanceComponent } from './components/begining-balance/begining-balance.component';

const routes: Routes = [
  {
    path: '', component: BeginingBalanceClientVendorComponent, children: [
      {
        path: '', redirectTo: 'clientVendorBeginingBalance',pathMatch:'full'
      },
      {
        path: 'clientVendorBeginingBalance', component: BeginingBalanceComponent
      },
      {
        path: 'clientVendorBeginingBalance/:id', component: BeginingBalanceComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BeginingBalanceClientVendorRoutingModule { }
