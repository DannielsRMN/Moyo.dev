import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MenuBar } from './menu-bar/menu-bar';
import { Home } from './home/home';
import { StatsGame } from './stats-game/stats-game';
import { Menu } from './menu/menu';
import { Games } from './games/games';
import { BioMusic } from './bio-music/bio-music';

const routes: Routes = [

  {path: '', redirectTo: '/home', pathMatch: 'full'},

  {path: '', component: Menu, children: [
    {path: 'home', component: Home},
    {path: 'stats-game', component: StatsGame},
    {path: 'game', component: Games},
    {path: 'music', component: BioMusic},
  ]},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
