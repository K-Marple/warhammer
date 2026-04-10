import { Component } from '@angular/core';
import { Miniature } from "./miniature.model";
import { MiniatureService } from "./miniature.service";

@Component({
  selector: 'warhammer-miniature',
  standalone: false,
  templateUrl: './miniature.component.html',
  styleUrl: './miniature.component.css',
  providers: [MiniatureService]
})
export class MiniatureComponent {
  selectedMiniature: Miniature;

  constructor(private miniatureService: MiniatureService) {}

  ngOnInit() {
    this.miniatureService.miniatureSelectedEvent.subscribe(
      (miniature: Miniature) => {
        this.selectedMiniature = miniature;
      }
    )
  }
}
