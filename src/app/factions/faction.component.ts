import { Component } from '@angular/core';
import { Faction } from "./faction.model";
import { FactionService } from "./faction.service";

@Component({
  selector: 'warhammer-faction',
  standalone: false,
  templateUrl: './faction.component.html',
  styleUrl: './faction.component.css',
})
export class FactionComponent {
  selectedFaction: Faction;

  constructor(private factionService: FactionService) {}

  ngOnInit() {
    this.factionService.factionSelectedEvent.subscribe(
      (faction: Faction) => {
        this.selectedFaction = faction;
      }
    )
  }
}
