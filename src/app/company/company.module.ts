import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { DxAccordionModule, DxBoxModule, DxButtonModule, DxCheckBoxModule, DxDateBoxModule, DxNumberBoxModule, DxSelectBoxModule, DxTabPanelModule, DxTemplateModule, DxTextAreaModule, DxTextBoxModule } from 'devextreme-angular';
import { CompanyRoutingModule } from './company-routing.module';
import { CompanyComponent } from './company.component';
import { CompanyFormComponent } from './components/company-form/company-form.component';
import { GaztInformationComponent } from './components/gazt-information/gazt-information.component';
import { GeneralFormTwoComponent } from './components/general-form-two/general-form-two.component';
import { GeneralFormComponent } from './components/general-form/general-form.component';


@NgModule({
  declarations: [
    CompanyComponent,
    CompanyFormComponent,
    GeneralFormComponent,
    GeneralFormTwoComponent,
    GaztInformationComponent
  ],
  imports: [
    CommonModule,
    CompanyRoutingModule,
    IonicModule,
    ReactiveFormsModule,
    FormsModule,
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
  ]
})
export class CompanyModule { }
