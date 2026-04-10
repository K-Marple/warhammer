import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header.component';
import { DropdownDirective } from './dropdown.directive';
import { AppRoutingModule } from './app-routing.module';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MiniatureComponent } from './miniatures/miniature.component';
import { MiniatureDetailComponent } from './miniatures/miniature-detail/miniature-detail.component';
import { MiniatureListComponent } from './miniatures/miniature-list/miniature-list.component';
import { MiniatureEditComponent } from './miniatures/miniature-edit/miniature-edit.component';
import { MiniatureItemComponent } from './miniatures/miniature-item/miniature-item.component';
import { FactionComponent } from './factions/faction.component';
import { FactionListComponent } from './factions/faction-list/faction-list.component';
import { FactionEditComponent } from './factions/faction-edit/faction-edit.component';
import { FactionDetailComponent } from './factions/faction-detail/faction-detail.component';
import { FactionItemComponent } from './factions/faction-item/faction-item.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    MiniatureComponent,
    MiniatureDetailComponent,
    MiniatureListComponent,
    MiniatureEditComponent,
    MiniatureItemComponent,
    FactionComponent,
    FactionListComponent,
    FactionEditComponent,
    FactionDetailComponent,
    FactionItemComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    DropdownDirective
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
