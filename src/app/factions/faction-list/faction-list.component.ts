import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { Faction } from '../faction.model';
import { FactionService } from '../faction.service';

@Component({
  selector: 'warhammer-faction-list',
  standalone: false,
  templateUrl: './faction-list.component.html',
  styleUrl: './faction-list.component.css',
})
export class FactionListComponent {
  factions: Faction[];
  private subscription: Subscription;
  
  constructor(private factionService: FactionService) {}
  
  ngOnInit() {
    this.subscription = this.factionService.factionChangedEvent.subscribe(
      (factions: Faction[]) => {
        this.factions = factions;
      }
    )
    this.factionService.getFactions();
  }
  
  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
