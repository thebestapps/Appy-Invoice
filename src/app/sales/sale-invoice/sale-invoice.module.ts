import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SaleInvoicePageRoutingModule } from './sale-invoice-routing.module';

import { SaleInvoicePage } from './sale-invoice.page';
import { DxBoxModule, DxCheckBoxModule, DxDataGridModule, DxFormModule, DxResponsiveBoxModule, DxSelectBoxModule, DxTextAreaModule, DxTextBoxModule, DxTooltipModule } from 'devextreme-angular';



@NgModule({
  imports: [

    CommonModule, 
    FormsModule,
    IonicModule,
    SaleInvoicePageRoutingModule,
    ReactiveFormsModule,
    DxResponsiveBoxModule,
    DxBoxModule,
    DxFormModule,
    DxTooltipModule,
    DxTextBoxModule,
    DxSelectBoxModule,
    DxTextAreaModule,
    DxDataGridModule,
    DxCheckBoxModule
  ],
  declarations: [SaleInvoicePage]
})
export class SaleInvoicePageModule {}
