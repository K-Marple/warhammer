import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { Miniature } from "../miniature.model";
import { MiniatureService } from '../miniature.service';

@Component({
  selector: 'warhammer-miniature-list',
  standalone: false,
  templateUrl: './miniature-list.component.html',
  styleUrl: './miniature-list.component.css',
})
export class MiniatureListComponent {
  miniatures: Miniature[];
  private subscription: Subscription;

  constructor(private miniatureService: MiniatureService) {}

  ngOnInit() {
    this.subscription = this.miniatureService.miniatureChangedEvent.subscribe(
      (miniatures: Miniature[]) => {
        this.miniatures = miniatures;
      }
    )
    this.miniatureService.getMiniatures();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
