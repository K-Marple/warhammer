import { Component } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Faction } from '../faction.model';
import { FactionService } from '../faction.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'warhammer-faction-edit',
  standalone: false,
  templateUrl: './faction-edit.component.html',
  styleUrl: './faction-edit.component.css',
})
export class FactionEditComponent {
  id: number;
  originalFaction: Faction;
  faction: Faction;
  editMode: boolean = false;

  affiliations = [
    "Imperium of Man",
    "Chaos",
    "Xenos"
  ]

  constructor(private factionService: FactionService,
                private router: Router,
                private route: ActivatedRoute
    ) {}
  
  ngOnInit() {
    this.route.params.subscribe(
      (params: Params) => {
        this.id = +params["id"];
        if (!this.id) {
          this.editMode = false;
          return;
        }
        this.originalFaction = this.factionService.getFaction(this.id);
        if (!this.originalFaction) {
          return;
        }
        this.editMode = true;
        this.faction = JSON.parse(JSON.stringify(this.originalFaction));
      }
    )
  }
  
  onSubmit(form: NgForm) {
    const value = form.value;
    const newFaction = new Faction(
      value.id,
      value.name,
      value.img, 
      value.affiliation,
    );
    if (this.editMode == true) {
      this.factionService.updateFaction(this.originalFaction, newFaction)
    } else {
      this.factionService.addFaction(newFaction)
    }
    this.router.navigate(["/factions"]);
  }
  
  onCancel() {
    this.router.navigate(["/factions"]);
  }
}
