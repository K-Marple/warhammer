import { Component, Input } from '@angular/core';
import { Faction } from '../faction.model';

@Component({
  selector: 'warhammer-faction-item',
  standalone: false,
  templateUrl: './faction-item.component.html',
  styleUrl: './faction-item.component.css',
})
export class FactionItemComponent {
  @Input() faction: Faction;
  @Input() index: number;

  constructor() {}

  ngOnInit() {}
}
