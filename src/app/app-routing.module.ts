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
    loadChildren: () => import('./invoices/invoices.module').then(m => m.InvoicesModule)
  },
    /*{
      path: 'sale-invoice',
      loadChildren: () => import('./Invoice-sale/Invoice-sale.module').then( m => m.InvoiceSaleModule)
    }, */
  {
    path: 'cart-modal',
    loadChildren: () => import('./pages/cart-modal/cart-modal.module').then(m => m.CartModalPageModule)
  },
  {
    path: 'invoice-detail/:id',
    loadChildren: () => import('./invoice-detail/invoice-detail-routing.module').then(m => m.InvoiceDetailRoutingModule)
  },
  {
    path: 'product',
    loadChildren: () => import('./product/product.module').then(m => m.ProductModule)
  },
  {
    path: 'company',
    loadChildren: () => import('./company/company.module').then(m => m.CompanyModule)
  },
  {
    path: 'sale-invoice',
    loadChildren: () => import('./sales/sale-invoice/sale-invoice.module').then(m => m.SaleInvoicePageModule)
  },
  {
    path: 'client-vendor-begining-balance',
    loadChildren: () => import('./begining-balance-client-vendor/begining-balance-client-vendor.module').then(m => m.BeginingBalanceClientVendorModule)
  },
  {
    path: 'client-vendor',
    loadChildren: () => import('./client-vendor/client-vendor.module').then(m => m.ClientVendorModule)
  },
  {
    path: 'purchase-invoice',
    loadChildren: () => import('./purchase-invoice/purchase-invoice.module').then(m => m.PurchaseInvoiceModule)
  },
  {
    path: 'person-user-entry',
    loadChildren: () => import('./person-user-entry/person-user-entry.module').then( m => m.PersonUserEntryPageModule)
  },
  {
    path: 'building-store',
    loadChildren: () => import('./building-store/building-store/building-store.module').then( m => m.BuildingStorePageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
