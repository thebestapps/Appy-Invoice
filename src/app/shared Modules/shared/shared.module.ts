import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DxButtonModule, DxCheckBoxModule, DxDateBoxModule, DxNumberBoxModule, DxSelectBoxModule, DxTemplateModule, DxTextAreaModule, DxTextBoxModule } from 'devextreme-angular';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslateModule } from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    IonicModule,
    DxTextBoxModule,
    DxSelectBoxModule,
    DxNumberBoxModule,
    DxTemplateModule,
    DxCheckBoxModule,
    DxButtonModule,
    FontAwesomeModule,
    DxTextAreaModule,
    TranslateModule,
    DxDateBoxModule
  ],
  exports: [
    IonicModule,
    DxTextBoxModule,
    DxSelectBoxModule,
    DxNumberBoxModule,
    DxTemplateModule,
    DxCheckBoxModule,
    DxButtonModule,
    FontAwesomeModule,
    DxTextAreaModule,
    TranslateModule,
    DxDateBoxModule
  ]
})
export class SharedModule { }
