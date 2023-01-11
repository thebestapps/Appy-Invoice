import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { InvoiceDetailRoutingModule } from './invoice-detail-routing.module';
import { InvoiceDetailComponent } from './invoice-detail';



@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    InvoiceDetailRoutingModule
  ],
  declarations: [InvoiceDetailComponent]
})
export class InvoiceDetailModule {}
