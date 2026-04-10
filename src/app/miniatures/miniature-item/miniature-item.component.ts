import { Component, Input } from '@angular/core';
import { Miniature } from '../miniature.model';

@Component({
  selector: 'warhammer-miniature-item',
  standalone: false,
  templateUrl: './miniature-item.component.html',
  styleUrl: './miniature-item.component.css',
})
export class MiniatureItemComponent {
  @Input() miniature: Miniature;
  @Input() index: number;

  constructor() {}

  ngOnInit() {}
}
