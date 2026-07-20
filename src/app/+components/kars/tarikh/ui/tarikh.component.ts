import { Component, inject } from '@angular/core';
import { NamayService } from '../../../../+sevices/namay.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-tarikh',
  imports: [RouterLink],
  templateUrl: './tarikh.component.html',
  styleUrl: './tarikh.component.scss'
})
export class TarikhComponent {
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

}
