import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-game-info-modal',
  templateUrl: './game-info-modal.component.html',
  styleUrls: ['./game-info-modal.component.scss']
})
export class GameInfoModalComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) { }
}
