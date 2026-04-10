import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { MiniatureComponent } from "./miniatures/miniature.component";
import { MiniatureDetailComponent } from "./miniatures/miniature-detail/miniature-detail.component";
import { MiniatureEditComponent } from "./miniatures/miniature-edit/miniature-edit.component";
import { FactionComponent } from "./factions/faction.component";
import { FactionDetailComponent } from "./factions/faction-detail/faction-detail.component";
import { FactionEditComponent } from "./factions/faction-edit/faction-edit.component";

const appRoutes: Routes = [
    { path: "", redirectTo: "/factions", pathMatch: "full"},
    { path: "factions", component: FactionComponent, children: [
        { path: "new", component: FactionEditComponent },
        { path: ":id", component: FactionDetailComponent },
        { path: ":id/edit", component: FactionEditComponent }
    ]},
    { path: "miniatures", component: MiniatureComponent, children: [
        { path: "new", component: MiniatureEditComponent },
        { path: ":id", component: MiniatureDetailComponent },
        { path: ":id/edit", component: MiniatureEditComponent }
    ]}
];

@NgModule({
    imports: [RouterModule.forRoot(appRoutes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}