import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'historiques',
    canActivate: [AuthGuard],
    loadChildren: () => import('./historiques/historiques.module').then( m => m.HistoriquesPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'proposition/:id',
    canActivate: [AuthGuard],
    loadChildren: () => import('./proposition/proposition.module').then( m => m.PropositionPageModule)
  },
  {
    path: 'negocier/:id',
    canActivate: [AuthGuard],
    loadChildren: () => import('./negocier/negocier.module').then( m => m.NegocierPageModule)
  }


];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
