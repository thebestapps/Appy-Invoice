import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { DxAccordionModule, DxBoxModule, DxButtonModule, DxCheckBoxModule, DxDateBoxModule, DxNumberBoxModule, DxSelectBoxModule, DxTabPanelModule, DxTemplateModule, DxTextAreaModule, DxTextBoxModule } from 'devextreme-angular';
import { ClientVendorRoutingModule } from './client-vendor-routing.module';
import { ClientVendorComponent } from './client-vendor.component';
import { BalanceComponent } from './components/balance/balance.component';
import { BasicFormComponent } from './components/basic-form/basic-form.component';
import { ClientVendorFormComponent } from './components/client-vendor-form/client-vendor-form.component';
import { GaztInfoComponent } from './components/gazt-info/gazt-info.component';
import { GeneralComponent } from './components/general/general.component';
import { OptionsComponent } from './components/options/options.component';
import { ApiClientVendorService } from './services/api-client-vendor.service';
import { ClientVendorcommunicationService } from './services/client-vendorcommunication.service';


@NgModule({
  declarations: [
    ClientVendorComponent,
    ClientVendorFormComponent,
    BalanceComponent,
    GeneralComponent,
    OptionsComponent,
    GaztInfoComponent,
    BasicFormComponent
  ],
  imports: [
    CommonModule,
    ClientVendorRoutingModule,
    IonicModule,
    ReactiveFormsModule,
    FormsModule,
    FontAwesomeModule,
    DxAccordionModule,
    DxTemplateModule,
    DxTabPanelModule,
    DxNumberBoxModule,
    DxTextBoxModule,
    DxTextAreaModule,
    DxDateBoxModule,
    DxCheckBoxModule,
    DxSelectBoxModule,
    DxButtonModule,
    DxBoxModule,
    TranslateModule
  ],
  providers: [
    ApiClientVendorService,
    ClientVendorcommunicationService
  ]
})
export class ClientVendorModule { }
