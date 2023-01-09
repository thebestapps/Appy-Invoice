import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { InvoiceSaleComponent } from './Invoice-sale';

const routes: Routes = [
  {
    path: '',
    component:InvoiceSaleComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InvoiceSaleRoutingModule {}
