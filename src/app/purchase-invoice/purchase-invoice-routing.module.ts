import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InvoicedetailsComponent } from './components/invoicedetails/invoicedetails.component';
import { PurchaseInvoiceFormComponent } from './components/purchase-invoice-form/purchase-invoice-form.component';
import { PurchaseMainlistComponent } from './components/purchase-mainlist/purchase-mainlist.component';
import { PurchaseInvoiceComponent } from './purchase-invoice.component';

const routes: Routes = [
  {
    path: '', component: PurchaseInvoiceComponent, children: [
      {
        path: '', redirectTo: 'purchase-list', pathMatch: 'full'
      },
      {
        path: 'purchase-list', component: PurchaseMainlistComponent
      },
      {
        path: 'invoice-form', component: PurchaseInvoiceFormComponent
      },
      {
        path: 'detail-invoice', component: InvoicedetailsComponent
      },
      {
        path: 'detail-invoice/:id', component: InvoicedetailsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PurchaseInvoiceRoutingModule { }
