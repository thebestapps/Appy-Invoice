import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslateModule } from '@ngx-translate/core';
import {
  DxAccordionModule,
  DxBoxModule,
  DxButtonModule,
  DxCheckBoxModule,
  DxDateBoxModule,
  DxNumberBoxModule,
  DxSelectBoxModule,
  DxTabPanelModule,
  DxTemplateModule,
  DxTextAreaModule,
  DxTextBoxModule,
} from 'devextreme-angular';
import { ClientVendorcommunicationService } from '../client-vendor/services/client-vendorcommunication.service';
import { ApiClientVendorService } from '../client-vendor/services/api-client-vendor.service';
import { PersonUserEntryFormComponent } from './components/person-user-entry-form/person-user-entry-form.component';
import { PersonUserEntryPageRoutingModule } from './person-user-entry-routing.module';
import { PersonUserEntryComponent } from './person-user-entry.component';
import { AgGridModule } from 'ag-grid-angular';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PersonUserEntryPageRoutingModule,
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
    TranslateModule,
    AgGridModule,
  ],
  declarations: [PersonUserEntryComponent, PersonUserEntryFormComponent],
  providers: [ApiClientVendorService, ClientVendorcommunicationService],
})
export class PersonUserEntryPageModule {
}
