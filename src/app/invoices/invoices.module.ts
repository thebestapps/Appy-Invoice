import { ModuleWithProviders, NgModule, Type } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { InvoicesRoutingModule } from './invoices-routing.module';

import { InvoicesComponent } from './invoices';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    InvoicesRoutingModule
  ],
  declarations: [InvoicesComponent]
})
export class InvoicesModule {
  static SaleInvoiceModule: any[] | Type<any> | ModuleWithProviders<{}>;
}
