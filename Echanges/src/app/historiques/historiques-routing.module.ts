import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HistoriquesPage } from './historiques.page';

const routes: Routes = [
  {
    path: '',
    component: HistoriquesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HistoriquesPageRoutingModule {}
