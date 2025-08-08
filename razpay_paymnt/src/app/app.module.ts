import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PamntRazrpayComponent } from './pamnt-razrpay/pamnt-razrpay.component';

@NgModule({
  declarations: [
    AppComponent,
    PamntRazrpayComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
  
})
export class AppModule { };
