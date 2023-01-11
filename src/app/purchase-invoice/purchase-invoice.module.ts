import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PurchaseInvoiceRoutingModule } from './purchase-invoice-routing.module';

import { SharedModule } from '../shared Modules/shared/shared.module';
import { InvoicedetailsComponent } from './components/invoicedetails/invoicedetails.component';
import { PurchaseInvoiceFormComponent } from './components/purchase-invoice-form/purchase-invoice-form.component';
import { PurchaseInvoiceTableComponent } from './components/purchase-invoice-table/purchase-invoice-table.component';
import { PurchaseMainlistComponent } from './components/purchase-mainlist/purchase-mainlist.component';
import { PurchaseInvoiceComponent } from './purchase-invoice.component';


@NgModule({
  declarations: [
    PurchaseInvoiceComponent,
    PurchaseInvoiceFormComponent,
    PurchaseInvoiceTableComponent,
    InvoicedetailsComponent,
    PurchaseMainlistComponent
  ],
  imports: [
    CommonModule,
    PurchaseInvoiceRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    SharedModule
  ]
})
export class PurchaseInvoiceModule { }
