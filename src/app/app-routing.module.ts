import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BecomeComponent } from './become/become.component';
import { HowitComponent } from './howit/howit.component';
import { PopularComponent } from './popular/popular.component';
import { RentalComponent } from './rental/rental.component';
import { WhychooseComponent } from './whychoose/whychoose.component';
const routes: Routes = [
  {path: '', redirectTo: 'HowitComponent', pathMatch: 'full'},
{path: 'Become', component: BecomeComponent,title: 'Become a host'},
{path: 'Howit', component: HowitComponent,title: 'How it works'},
{path: 'popular', component: PopularComponent,title: 'Popular cars'},
{path: 'rental', component: RentalComponent,title: 'Rental deals'}
,{path: 'whychoose', component: WhychooseComponent,title: 'Why choose us'},
{path: '**', component: HowitComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
