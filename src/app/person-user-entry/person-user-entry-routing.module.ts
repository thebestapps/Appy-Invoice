import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PersonUserEntryFormComponent } from './components/person-user-entry-form/person-user-entry-form.component';
import { PersonUserEntryComponent } from './person-user-entry.component';

const routes: Routes = [
  {
    path: '',
    component: PersonUserEntryComponent,children: [
      {
        path: '', redirectTo: 'person-user-entry-form', pathMatch: 'full'
      },
      {
        path: 'person-user-entry-form', component: PersonUserEntryFormComponent
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PersonUserEntryPageRoutingModule {}
