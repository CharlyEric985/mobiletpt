import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NegocierPage } from './negocier.page';

const routes: Routes = [
  {
    path: '',
    component: NegocierPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NegocierPageRoutingModule {}
