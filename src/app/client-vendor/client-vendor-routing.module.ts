import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientVendorComponent } from './client-vendor.component';
import { ClientVendorFormComponent } from './components/client-vendor-form/client-vendor-form.component';

const routes: Routes = [
  {
    path: '', component: ClientVendorComponent, children: [
      {
        path: '', redirectTo: 'client-vendor-form', pathMatch: 'full'
      },
      {
        path: 'client-vendor-form', component: ClientVendorFormComponent
      },
      {
        path: 'client-vendor-form/:id', component: ClientVendorFormComponent
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClientVendorRoutingModule { }
