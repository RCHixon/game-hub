import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { GameInfoModalComponent } from '../game-info-modal/game-info-modal.component';

@Component({
  selector: 'app-game-dashboard',
  templateUrl: './game-dashboard.component.html',
  styleUrls: ['./game-dashboard.component.scss']
})
export class GameDashboardComponent {
  games = [
    {
      name: 'Elite Dangerous',
      imageUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/359320/header.jpg?t=1623920626',
      info: 'Elite Dangerous is a space simulator game by Frontier Developments. The game is a sequel to the 1995 game Frontier: First Encounters, the third sequel to the 1984 game Elite.'
    },
    {
      name: 'Star Citizen',
      imageUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/1122320/header.jpg?t=1618585820',
      info: 'Star Citizen is a multiplayer space trading and combat simulation game that is in development by Cloud Imperium Games. The game is being developed as a crowdfunded project and is one of the most successful crowdfunded projects of all time.'
    }
  ];

  constructor(public dialog: MatDialog) { }

  openGameInfoModal(game: any): void {
    this.dialog.open(GameInfoModalComponent, {
      width: '500px',
      data: game
    });
  }
}
