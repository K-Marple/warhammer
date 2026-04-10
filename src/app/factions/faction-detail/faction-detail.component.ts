import { Component } from '@angular/core';
import { Faction } from '../faction.model';
import { FactionService } from '../faction.service';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'warhammer-faction-detail',
  standalone: false,
  templateUrl: './faction-detail.component.html',
  styleUrl: './faction-detail.component.css',
})
export class FactionDetailComponent {
  faction: Faction;
  id: number;

  constructor(private factionService: FactionService,
              private route: ActivatedRoute,
              private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(
      (params: Params) => {
        this.id = +params["id"];
        this.faction = this.factionService.getFaction(this.id);
      }
    )
  }

  onDelete() {
    this.factionService.deleteFaction(this.faction);
    this.router.navigate(["/factions"]);
  }
}
