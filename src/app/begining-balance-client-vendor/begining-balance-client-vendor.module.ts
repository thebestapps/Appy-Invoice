import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BeginingBalanceClientVendorRoutingModule } from './begining-balance-client-vendor-routing.module';
import { BeginingBalanceClientVendorComponent } from './begining-balance-client-vendor.component';
import { IonicModule } from '@ionic/angular';
import { BeginingBalanceComponent } from './components/begining-balance/begining-balance.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  DxButtonModule,
  DxCheckBoxModule,
  DxDateBoxModule,
  DxNumberBoxModule,
  DxSelectBoxModule,
  DxTextAreaModule,
  DxTextBoxModule,
} from 'devextreme-angular';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [
    BeginingBalanceClientVendorComponent,
    BeginingBalanceComponent,
  ],
  imports: [
    CommonModule,
    BeginingBalanceClientVendorRoutingModule,
    IonicModule,
    ReactiveFormsModule,
    FormsModule,
    DxNumberBoxModule,
    DxTextBoxModule,
    DxTextAreaModule,
    DxDateBoxModule,
    DxCheckBoxModule,
    DxSelectBoxModule,
    DxButtonModule,
    FontAwesomeModule,
    TranslateModule,
  ],
})
export class BeginingBalanceClientVendorModule {}
