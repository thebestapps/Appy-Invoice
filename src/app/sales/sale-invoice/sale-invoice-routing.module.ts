import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SaleInvoicePage } from './sale-invoice.page';

const routes: Routes = [
  {
    path: '',
    component: SaleInvoicePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SaleInvoicePageRoutingModule {}
