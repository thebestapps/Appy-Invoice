import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'Invoices',
    pathMatch: 'full'
  },
  {
    path: 'Invoices',
    loadChildren: () => import('./invoices/invoices.module').then( m => m.InvoicesModule)
  },
  {
    path: 'sale-invoice',
    loadChildren: () => import('./Invoice-sale/Invoice-sale.module').then( m => m.InvoiceSaleModule)
  },
  {
    path: 'cart-modal',
    loadChildren: () => import('./pages/cart-modal/cart-modal.module').then( m => m.CartModalPageModule)
  },
  {
    path: 'invoice-detail/:id',
    loadChildren: () => import('./invoice-detail/invoice-detail-routing.module').then( m => m.InvoiceDetailRoutingModule)
  },
 


];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
