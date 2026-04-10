import { Component } from '@angular/core';
import { Faction } from './factions/faction.model';
import { FactionService } from './factions/faction.service';

@Component({
  selector: 'warhammer-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  factions: Faction[] = [];

  constructor(private factionService: FactionService) {}

  ngOnInit() {
    this.factionService.factionChangedEvent.subscribe(factions => {
      this.factions = factions;
    })

    this.factionService.getFactions();
  }
}
