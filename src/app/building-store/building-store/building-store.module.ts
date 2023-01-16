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
import { BuildingStorePageRoutingModule } from './building-store-routing.module';

import { BuildingStoreComponent } from './building-store.component';
import { ClientVendorcommunicationService } from 'src/app/client-vendor/services/client-vendorcommunication.service';
import { ApiClientVendorService } from 'src/app/client-vendor/services/api-client-vendor.service';
import { BuildingStoreFormComponent } from './components/building-store-form/building-store-form.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BuildingStorePageRoutingModule,
    ReactiveFormsModule,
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
  ],
  declarations: [BuildingStoreComponent,BuildingStoreFormComponent],
  providers: [ApiClientVendorService, ClientVendorcommunicationService],
})
export class BuildingStorePageModule {}
