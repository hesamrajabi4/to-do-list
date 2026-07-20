import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from "@angular/router";
import { NamayService } from '../../../../+sevices/namay.service';
@Component({
  selector: 'app-amor',
  imports: [RouterLink, RouterOutlet, FormsModule, CommonModule,],
  templateUrl: './amor.component.html',
  styleUrl: './amor.component.scss'
})
export class AmorComponent {
  namayServic = inject(NamayService);

  na(del: number) {
    if (this.namayServic.faaliat !== 0) {
      this.namayServic.faaliat--;
      this.namayServic.gha++;
      this.namayServic.karsList.splice(del, 1);
      this.namayServic.ea--;
    }

  }
  com(del: number) {
    if (this.namayServic.faaliat !== 0) {
      this.namayServic.faaliat--;
      this.namayServic.dor++;
      this.namayServic.karsList.splice(del, 1);
      this.namayServic.ea--;
    }
  }

  ghalat(de: number) {

    if (this.namayServic.faaliat > 0) {
      this.namayServic.faaliat--;
      this.namayServic.ea--;
    }
    this.namayServic.karsList.splice(de, 1)
  }

  anjam() {

    if (this.namayServic.inputText.trim() !== '') {
      this.namayServic.karsList.push(this.namayServic.inputText);
      this.namayServic.inputText = '';
      this.namayServic.faaliat++;
      this.namayServic.ea++;
    }
  }
}
