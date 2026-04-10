import { Component } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Miniature } from '../miniature.model';
import { MiniatureService } from '../miniature.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'warhammer-miniature-edit',
  standalone: false,
  templateUrl: './miniature-edit.component.html',
  styleUrl: './miniature-edit.component.css',
})
export class MiniatureEditComponent {
  id: number;
  orginalMiniature: Miniature;
  miniature: Miniature;
  editMode: boolean = false;

  constructor(private miniatureService: MiniatureService,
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
        this.orginalMiniature = this.miniatureService.getMiniature(this.id);
        if (!this.orginalMiniature) {
          return;
        }
        this.editMode = true;
        this.miniature = JSON.parse(JSON.stringify(this.orginalMiniature));
      }
    )
  }

  onSubmit(form: NgForm) {
    const value = form.value;
    const newMiniature = new Miniature(
      value.id,
      value.factionId,
      value.name,
      value.img, 
      value.own,
      value.points_value, 
      value.movement, 
      value.weapon_skill, 
      value.ballistic_skill, 
      value.strength, 
      value.toughness, 
      value.wounds, 
      value.attacks, 
      value.leadership, 
      value.save
    );
    if (this.editMode == true) {
      this.miniatureService.updateMiniature(this.orginalMiniature, newMiniature)
    } else {
      this.miniatureService.addMiniature(newMiniature)
    }
    this.router.navigate(["/miniatures"]);
  }

  onCancel() {
    this.router.navigate(["/miniatures"]);
  }
}
