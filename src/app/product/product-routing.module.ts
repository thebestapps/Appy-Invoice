import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductFormComponent } from './product-form/product-form.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductComponent } from './product.component';

const routes: Routes = [
  {
    path: '', component: ProductComponent, children: [
      {
        path: '', redirectTo: 'productList', pathMatch: 'full'
      },
      {
        path: 'productForm', component: ProductFormComponent
      },
      {
        path: 'productForm/:id', component: ProductFormComponent
      },
      {
        path: 'productList', component: ProductListComponent
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule { }
