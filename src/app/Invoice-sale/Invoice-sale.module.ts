import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { InvoiceSaleRoutingModule } from './Invoice-sale-routing.module';

import { InvoiceSaleComponent } from './Invoice-sale';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    InvoiceSaleRoutingModule
  ],
  declarations: [InvoiceSaleComponent]
})
export class InvoiceSaleModule {}
