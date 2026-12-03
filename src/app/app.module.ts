import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { BecomeComponent } from './become/become.component';
import { RentalComponent } from './rental/rental.component';
import { HowitComponent } from './howit/howit.component';
import { WhychooseComponent } from './whychoose/whychoose.component';
import { FooterComponent } from './footer/footer.component';
import { PopularComponent } from './popular/popular.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    BecomeComponent,
    RentalComponent,
    HowitComponent,
    WhychooseComponent,
    FooterComponent,
    PopularComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
