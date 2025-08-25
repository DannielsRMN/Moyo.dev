import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MenuBar } from './menu-bar/menu-bar';
import { Home } from './home/home';
import { StatsGame } from './stats-game/stats-game';
import { Menu } from './menu/menu';
import { Games } from './games/games';
import { BioMusic } from './bio-music/bio-music';

@NgModule({
  declarations: [
    App,
    MenuBar,
    Home,
    StatsGame,
    Menu,
    Games,
    BioMusic,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
