import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { DxButtonModule, DxCheckBoxModule, DxNumberBoxModule, DxSelectBoxModule, DxTemplateModule, DxTextAreaModule, DxTextBoxModule } from 'devextreme-angular';
import { ProductFormComponent } from './product-form/product-form.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductRoutingModule } from './product-routing.module';
import { ProductComponent } from './product.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ProductDataManupilationService } from './service/product-data-manupilation.service';
import { ProductCommunicationService } from './service/product-communication.service';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [
    ProductComponent,
    ProductFormComponent,
    ProductListComponent
  ],
  imports: [
    CommonModule,
    ProductRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    IonicModule,
    DxTextBoxModule,
    DxSelectBoxModule,
    DxNumberBoxModule,
    DxTemplateModule,
    DxCheckBoxModule,
    DxButtonModule,
    FontAwesomeModule,
    DxTextAreaModule,
    TranslateModule
  ],
  providers: [
    ProductDataManupilationService,
    ProductCommunicationService
  ]
})
export class ProductModule { }
