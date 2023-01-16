import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BuildingStoreComponent} from './building-store.component';
import { BuildingStoreFormComponent } from './components/building-store-form/building-store-form.component';

const routes: Routes = [
  {
    path: '',
    component: BuildingStoreComponent,children: [
      {
        path: '', redirectTo: 'building-store-form', pathMatch: 'full'
      },
      {
        path: 'building-store-form', component: BuildingStoreFormComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BuildingStorePageRoutingModule {}
