import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NegocierPageRoutingModule } from './negocier-routing.module';

import { NegocierPage } from './negocier.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NegocierPageRoutingModule
  ],
  declarations: [NegocierPage]
})
export class NegocierPageModule {}
