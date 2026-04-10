import { Component } from '@angular/core';
import { Miniature } from '../miniature.model';
import { MiniatureService } from '../miniature.service';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'warhammer-miniature-detail',
  standalone: false,
  templateUrl: './miniature-detail.component.html',
  styleUrl: './miniature-detail.component.css',
})
export class MiniatureDetailComponent {
  miniature: Miniature;
  id: number;

  constructor(private miniatureService: MiniatureService,
              private route: ActivatedRoute,
              private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(
      (params: Params) => {
        this.id = +params["id"];
        this.miniature = this.miniatureService.getMiniature(this.id);
      }
    )
  }

  onDelete() {
    this.miniatureService.deleteMiniature(this.miniature);
    this.router.navigate(["/miniatures"]);
  }
}
